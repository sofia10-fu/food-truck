// Pedidos de ejemplo para las pruebas, con la forma que devuelve la API.
export function crearPedido(datos = {}) {
  return {
    _id: '6b1460b619aab4242a09ac3a',
    cliente: 'Juan Pérez',
    items: [
      { nombre: 'Hamburguesa', cantidad: 2, precioUnitario: 5000 },
      { nombre: 'Papas fritas', cantidad: 1, precioUnitario: 2500 },
    ],
    total: 12500,
    estado: 'recibido',
    fecha: '2026-12-05T19:06:30.786Z',
    ...datos,
  };
}
