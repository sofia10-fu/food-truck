// Presentación de cada estado. Las transiciones las decide el backend.
export const ESTADOS = {
  recibido: {
    columna: 'Recibidos',
    etiqueta: 'Recibido',
    accion: 'Iniciar preparación',
    color: 'border-sky-500',
    insignia: 'bg-sky-100 text-sky-800',
  },
  en_preparacion: {
    columna: 'En preparación',
    etiqueta: 'En preparación',
    accion: 'Marcar como listo',
    color: 'border-amber-500',
    insignia: 'bg-amber-100 text-amber-800',
  },
  listo: {
    columna: 'Listos',
    etiqueta: 'Listo',
    accion: 'Marcar como entregado',
    color: 'border-emerald-500',
    insignia: 'bg-emerald-100 text-emerald-800',
  },
  entregado: {
    columna: 'Entregados',
    etiqueta: 'Entregado',
    accion: null,
    color: 'border-stone-400',
    insignia: 'bg-stone-200 text-stone-700',
  },
};
