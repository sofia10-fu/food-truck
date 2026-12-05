const importe = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' });
const fechaHora = new Intl.DateTimeFormat('es-AR', { dateStyle: 'short', timeStyle: 'short' });

export const formatearImporte = (valor) => importe.format(valor);
export const formatearFecha = (iso) => fechaHora.format(new Date(iso));

export const subtotalEnCentavos = ({ cantidad, precioUnitario }) =>
  Math.round(Number(precioUnitario) * 100) * Number(cantidad) || 0;
