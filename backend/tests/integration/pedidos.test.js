import { afterAll, afterEach, beforeAll, describe, expect, jest, test } from '@jest/globals';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';
import { app } from '../../src/app.js';
import { Pedido } from '../../src/models/Pedido.js';

let mongo;

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
}, 600000);

afterEach(async () => {
  jest.restoreAllMocks();
  await Pedido.deleteMany({});
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongo?.stop();
});

const item = { nombre: 'Hamburguesa', cantidad: 2, precioUnitario: 5000 };
const valido = { cliente: 'Juan', items: [item] };
const crear = (cuerpo = valido) => request(app).post('/api/pedidos').send(cuerpo);
const avanzar = (id) => request(app).patch(`/api/pedidos/${id}/avanzar`);
const sembrar = (cliente, estado, fecha, _id) =>
  Pedido.create({ _id, cliente, estado, fecha: new Date(fecha), items: [item], total: 10000 });

describe('POST /api/pedidos', () => {
  test('crea con un ítem, en recibido, con fecha y persistido', async () => {
    const antes = Date.now();
    const res = await crear();
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ success: true, data: { estado: 'recibido', total: 10000 } });
    expect(Date.parse(res.body.data.fecha)).toBeGreaterThanOrEqual(antes);
    expect(await Pedido.countDocuments()).toBe(1);
  });

  test('crea con varios ítems y calcula el total', async () => {
    const res = await crear({
      cliente: 'Juan',
      items: [item, { nombre: 'Papas', cantidad: 1, precioUnitario: 2500 }],
    });
    expect(res.body.data.total).toBe(12500);
  });

  test('ignora total, estado, fecha e _id del cliente', async () => {
    const _id = '000000000000000000000001';
    const res = await crear({ ...valido, _id, total: 1, estado: 'entregado', fecha: '2000-01-01' });
    expect(res.status).toBe(201);
    expect(res.body.data).toMatchObject({ total: 10000, estado: 'recibido' });
    expect(res.body.data._id).not.toBe(_id);
    expect(res.body.data.fecha.startsWith('2000')).toBe(false);
  });

  test('acepta precio cero y mantiene la precisión monetaria', async () => {
    const res = await crear({
      cliente: 'Ana',
      items: [
        { nombre: 'a', cantidad: 1, precioUnitario: 0.1 },
        { nombre: 'b', cantidad: 1, precioUnitario: 0.2 },
        { nombre: 'c', cantidad: 1, precioUnitario: 0 },
      ],
    });
    expect(res.status).toBe(201);
    expect(res.body.data.total).toBe(0.3);
  });

  const conItem = (cambios) => ({ cliente: 'Juan', items: [{ ...item, ...cambios }] });

  test.each([
    ['sin ítems', { cliente: 'Juan' }],
    ['ítems vacíos', { cliente: 'Juan', items: [] }],
    ['ítem nulo', { cliente: 'Juan', items: [null] }],
    ['sin cliente', { items: [item] }],
    ['cliente vacío', { ...valido, cliente: '   ' }],
    ['cliente no textual', { ...valido, cliente: 5 }],
    ['ítem sin nombre', conItem({ nombre: ' ' })],
    ['cantidad cero', conItem({ cantidad: 0 })],
    ['cantidad negativa', conItem({ cantidad: -1 })],
    ['cantidad decimal', conItem({ cantidad: 1.5 })],
    ['cantidad texto', conItem({ cantidad: '2' })],
    ['cantidad booleana', conItem({ cantidad: true })],
    ['precio negativo', conItem({ precioUnitario: -1 })],
    ['precio texto', conItem({ precioUnitario: '10' })],
    ['precio nulo', conItem({ precioUnitario: null })],
    ['precio con tres decimales', conItem({ precioUnitario: 1.005 })],
    ['importe desmesurado', conItem({ precioUnitario: 1e15 })],
  ])('rechaza %s', async (_caso, cuerpo) => {
    const res = await crear(cuerpo);
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ success: false, message: expect.any(String) });
    expect(await Pedido.countDocuments()).toBe(0);
  });

  test('rechaza JSON mal formado', async () => {
    const res = await request(app).post('/api/pedidos').type('json').send('{mal');
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });
});

describe('PATCH /api/pedidos/:id/avanzar', () => {
  test('recorre todo el flujo sin tocar otros datos y rechaza avanzar entregado', async () => {
    const original = (await crear()).body.data;
    for (const estado of ['en_preparacion', 'listo', 'entregado']) {
      const res = await avanzar(original._id);
      expect(res.status).toBe(200);
      expect(res.body.data).toEqual({ ...original, estado });
    }
    expect((await avanzar(original._id)).status).toBe(409);
    expect((await Pedido.findById(original._id)).estado).toBe('entregado');
  });

  test.each([
    ['saltear', { estado: 'listo' }],
    ['retroceder', { estado: 'recibido' }],
    ['enviar estado nulo', { estado: null }],
    ['enviar estado en un array', [{ estado: 'listo' }]],
  ])('rechaza %s', async (_caso, cuerpo) => {
    const { _id } = (await crear()).body.data;
    expect((await avanzar(_id).send(cuerpo)).status).toBe(400);
    expect((await Pedido.findById(_id)).estado).toBe('recibido');
  });

  test('rechaza estado enviado como formulario', async () => {
    const { _id } = (await crear()).body.data;
    expect((await avanzar(_id).type('form').send('estado=listo')).status).toBe(400);
    expect((await Pedido.findById(_id)).estado).toBe('recibido');
  });

  test('responde 400 a un id inválido y 404 a uno inexistente', async () => {
    expect((await avanzar('123')).status).toBe(400);
    expect((await avanzar(new mongoose.Types.ObjectId())).status).toBe(404);
  });

  test('dos avances que leyeron el mismo estado: uno gana y otro recibe 409', async () => {
    const { _id } = (await crear()).body.data;
    // Retiene las lecturas hasta que ambas solicitudes hayan leído "recibido".
    const original = Pedido.findById.bind(Pedido);
    let leidas = 0;
    let liberar;
    const ambas = new Promise((resolve) => (liberar = resolve));
    jest.spyOn(Pedido, 'findById').mockImplementation(async (id) => {
      const pedido = await original(id);
      if (++leidas === 2) liberar();
      await ambas;
      return pedido;
    });

    const respuestas = await Promise.all([avanzar(_id), avanzar(_id)]);
    expect(respuestas.map((r) => r.status).sort()).toEqual([200, 409]);
    jest.restoreAllMocks();
    expect((await Pedido.findById(_id)).estado).toBe('en_preparacion');
  });
});

describe('listados', () => {
  const nombres = (res) => res.body.data.map((p) => p.cliente);

  test.each(['/api/pedidos', '/api/pedidos/pendientes'])('%s devuelve [] sin datos', async (ruta) => {
    const res = await request(app).get(ruta);
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ success: true, data: [] });
  });

  test('filtran y ordenan por fecha y luego por id', async () => {
    await sembrar('d', 'listo', '2026-01-03');
    await sembrar('c', 'en_preparacion', '2026-01-02', '000000000000000000000002');
    await sembrar('b', 'recibido', '2026-01-02', '000000000000000000000001');
    await sembrar('a', 'entregado', '2026-01-01');

    expect(nombres(await request(app).get('/api/pedidos/pendientes'))).toEqual(['b', 'c', 'd']);
    expect(nombres(await request(app).get('/api/pedidos'))).toEqual(['a', 'b', 'c', 'd']);
  });

  test('un error inesperado responde 500 sin detalles internos', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    jest.spyOn(Pedido, 'find').mockImplementation(() => {
      throw new Error('detalle secreto');
    });
    const res = await request(app).get('/api/pedidos');
    expect(res.status).toBe(500);
    expect(res.body).toEqual({ success: false, message: 'Error interno del servidor.' });
  });
});
