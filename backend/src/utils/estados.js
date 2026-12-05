// Único origen de verdad de la secuencia de estados.
export const ESTADOS = Object.freeze(['recibido', 'en_preparacion', 'listo', 'entregado']);

export const siguienteEstado = (estado) => ESTADOS[ESTADOS.indexOf(estado) + 1] ?? null;
