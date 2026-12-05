import { AppError } from '../utils/AppError.js';

export function rutaNoEncontrada(req, res, next) {
  next(new AppError(404, 'Ruta no encontrada.'));
}

// Express reconoce el manejador de errores por sus cuatro parámetros.
// eslint-disable-next-line no-unused-vars
export function manejarErrores(error, req, res, next) {
  let status = 500;
  let message = 'Error interno del servidor.';

  if (error instanceof AppError) {
    ({ status, message } = error);
  } else if (error.type === 'entity.parse.failed') {
    status = 400;
    message = 'El cuerpo de la solicitud no es un JSON válido.';
  } else if (error.type === 'entity.too.large') {
    status = 413;
    message = 'El cuerpo de la solicitud es demasiado grande.';
  } else if (error.type && error.status >= 400 && error.status < 500) {
    status = error.status;
    message = 'No se pudo leer el cuerpo de la solicitud.';
  } else if (error.name === 'ValidationError') {
    status = 400;
    message = Object.values(error.errors)[0].message;
  } else {
    console.error(error);
  }

  res.status(status).json({ success: false, message });
}
