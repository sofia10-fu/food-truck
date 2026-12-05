import { Pedido } from '../models/Pedido.js';
import { aCentavos, desdeCentavos } from '../utils/dinero.js';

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
