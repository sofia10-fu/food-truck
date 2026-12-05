import { afterEach, describe, expect, jest, test } from '@jest/globals';
import { Pedido } from '../../src/models/Pedido.js';
import { avanzarPedido, calcularTotal, crearPedido } from '../../src/services/pedidoService.js';

afterEach(() => jest.restoreAllMocks());

const item = (cantidad, precioUnitario) => ({ nombre: 'x', cantidad, precioUnitario });

describe('calcularTotal', () => {
  test.each([
    [[item(2, 5000), item(1, 2500)], 12500],
    [[item(1, 0.1), item(1, 0.2)], 0.3],
    [[item(3, 1.1)], 3.3],
    [[item(5, 0)], 0],
  ])('suma sin errores de precisión (%#)', (items, total) => {
    expect(calcularTotal(items)).toBe(total);
  });
});

describe('crearPedido', () => {
  test('calcula el total e ignora estado, total y fecha recibidos', async () => {
    const create = jest.spyOn(Pedido, 'create').mockResolvedValue({});
    const items = [item(2, 10)];
    await crearPedido({ cliente: 'Ana', items, total: 1, estado: 'entregado', fecha: 'ayer' });
    expect(create).toHaveBeenCalledWith({ cliente: 'Ana', items, total: 20 });
  });
});

describe('avanzarPedido', () => {
  const conEstado = (estado) => jest.spyOn(Pedido, 'findById').mockResolvedValue({ estado });

  test.each([
    ['recibido', 'en_preparacion'],
    ['en_preparacion', 'listo'],
    ['listo', 'entregado'],
  ])('de %s pasa a %s condicionado al estado actual', async (actual, siguiente) => {
    conEstado(actual);
    const update = jest.spyOn(Pedido, 'findOneAndUpdate').mockResolvedValue({ estado: siguiente });
    await expect(avanzarPedido('id')).resolves.toEqual({ estado: siguiente });
    expect(update).toHaveBeenCalledWith(
      { _id: 'id', estado: actual },
      { $set: { estado: siguiente } },
      { returnDocument: 'after' },
    );
  });

  test('rechaza un pedido entregado sin escribir', async () => {
    conEstado('entregado');
    const update = jest.spyOn(Pedido, 'findOneAndUpdate');
    await expect(avanzarPedido('id')).rejects.toMatchObject({ status: 409 });
    expect(update).not.toHaveBeenCalled();
  });

  test('responde 404 si no existe', async () => {
    jest.spyOn(Pedido, 'findById').mockResolvedValue(null);
    await expect(avanzarPedido('id')).rejects.toMatchObject({ status: 404 });
  });

  test('responde 409 si otro avance ganó la carrera', async () => {
    conEstado('recibido');
    jest.spyOn(Pedido, 'findOneAndUpdate').mockResolvedValue(null);
    await expect(avanzarPedido('id')).rejects.toMatchObject({ status: 409 });
  });
});
