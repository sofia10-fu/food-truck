import { formatearImporte, subtotalEnCentavos } from '../utils/formato.js';
import Campo from './Campo.jsx';

export default function ItemFields({ item, numero, puedeQuitar, onCambiar, onQuitar }) {
  const cambiar = (campo) => (evento) => onCambiar({ ...item, [campo]: evento.target.value });

  return (
    <fieldset className="grid grid-cols-2 gap-2 rounded-xl border border-stone-200 p-3 sm:grid-cols-4">
      <legend className="px-1 text-sm font-semibold">Ítem {numero}</legend>
      <Campo
        etiqueta="Nombre"
        className="col-span-2"
        value={item.nombre}
        onChange={cambiar('nombre')}
        pattern=".*\S.*"
        title="Ingresá el nombre del producto"
      />
      <Campo
        etiqueta="Cantidad"
        type="number"
        min="1"
        step="1"
        value={item.cantidad}
        onChange={cambiar('cantidad')}
      />
      <Campo
        etiqueta="Precio unitario"
        type="number"
        min="0"
        step="0.01"
        value={item.precioUnitario}
        onChange={cambiar('precioUnitario')}
      />
      <p className="col-span-2 self-center text-sm sm:col-span-3">
        Subtotal: <strong>{formatearImporte(subtotalEnCentavos(item) / 100)}</strong>
      </p>
      {puedeQuitar && (
        <button
          type="button"
          onClick={onQuitar}
          aria-label={`Quitar ítem ${numero}`}
          className="col-span-2 rounded-lg px-3 py-1 text-sm font-medium text-red-700 hover:bg-red-50 sm:col-span-1"
        >
          Quitar
        </button>
      )}
    </fieldset>
  );
}
