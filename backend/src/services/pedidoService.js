import { Pedido } from '../models/Pedido.js';
import { AppError } from '../utils/AppError.js';
import { aCentavos, desdeCentavos } from '../utils/dinero.js';
import { ESTADOS_PENDIENTES, siguienteEstado } from '../utils/estados.js';

const ORDEN_CRONOLOGICO = { fecha: 1, _id: 1 };

export function calcularTotal(items) {
  const centavos = items.reduce(
    (suma, item) => suma + item.cantidad * aCentavos(item.precioUnitario),
    0,
  );
  return desdeCentavos(centavos);
}

export function crearPedido({ cliente, items }) {
  return Pedido.create({ cliente, items, total: calcularTotal(items) });
}

export async function avanzarPedido(id) {
  const pedido = await Pedido.findById(id);
  if (!pedido) throw new AppError(404, 'Pedido no encontrado.');

  const siguiente = siguienteEstado(pedido.estado);
  if (!siguiente) throw new AppError(409, 'El pedido ya fue entregado y no puede avanzar.');

  // La condición sobre el estado actual hace atómica la transición.
  const actualizado = await Pedido.findOneAndUpdate(
    { _id: id, estado: pedido.estado },
    { $set: { estado: siguiente } },
    { returnDocument: 'after' },
  );
  if (!actualizado) {
    throw new AppError(409, 'El pedido cambió mientras se procesaba. Volvé a intentarlo.');
  }
  return actualizado;
}

export function listarPendientes() {
  return Pedido.find({ estado: { $in: ESTADOS_PENDIENTES } }).sort(ORDEN_CRONOLOGICO);
}

export function listarPedidos() {
  return Pedido.find().sort(ORDEN_CRONOLOGICO);
}
