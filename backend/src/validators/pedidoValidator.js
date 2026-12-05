import { AppError } from '../utils/AppError.js';
import { aCentavos, tieneHastaDosDecimales } from '../utils/dinero.js';

const esObjeto = (valor) => typeof valor === 'object' && valor !== null && !Array.isArray(valor);
const esTexto = (valor) => typeof valor === 'string' && valor.trim().length > 0;
const invalido = (mensaje) => new AppError(400, mensaje);

function validarItem(item, indice) {
  const posicion = `Ítem ${indice + 1}:`;
  if (!esObjeto(item)) throw invalido(`${posicion} formato inválido.`);

  const { nombre, cantidad, precioUnitario } = item;
  if (!esTexto(nombre)) throw invalido(`${posicion} el nombre es obligatorio.`);
  if (!Number.isSafeInteger(cantidad) || cantidad <= 0) {
    throw invalido(`${posicion} la cantidad debe ser un número entero mayor que cero.`);
  }
  if (!Number.isFinite(precioUnitario) || precioUnitario < 0) {
    throw invalido(`${posicion} el precio unitario debe ser un número mayor o igual a cero.`);
  }
  if (!tieneHastaDosDecimales(precioUnitario)) {
    throw invalido(`${posicion} el precio unitario admite como máximo dos decimales.`);
  }

  return { nombre: nombre.trim(), cantidad, precioUnitario };
}

// Devuelve solo los campos permitidos: total, estado y fecha del cliente se descartan.
export function validarCrearPedido(req, res, next) {
  const { cliente, items } = req.body ?? {};
  if (!esTexto(cliente)) throw invalido('El nombre del cliente es obligatorio.');
  if (!Array.isArray(items) || items.length === 0) {
    throw invalido('El pedido debe contener al menos un ítem.');
  }

  const limpios = items.map(validarItem);
  const centavos = limpios.reduce(
    (suma, item) => suma + item.cantidad * aCentavos(item.precioUnitario),
    0,
  );
  if (!Number.isSafeInteger(centavos)) throw invalido('El importe del pedido es demasiado grande.');

  req.body = { cliente: cliente.trim(), items: limpios };
  next();
}
