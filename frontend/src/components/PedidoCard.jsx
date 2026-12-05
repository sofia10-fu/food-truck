import { ESTADOS } from '../utils/estados.js';
import { formatearFecha, formatearImporte } from '../utils/formato.js';

export default function PedidoCard({ pedido, enviando, onAvanzar }) {
  const estado = ESTADOS[pedido.estado];

  return (
    <article className={`rounded-xl border-l-4 bg-white p-4 shadow-sm ${estado.color}`}>
      <div className="flex items-start justify-between gap-2">
        <h3 className="min-w-0 font-semibold wrap-break-word">{pedido.cliente}</h3>
        <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${estado.insignia}`}>
          {estado.etiqueta}
        </span>
      </div>
      <p className="text-xs break-all text-stone-500">ID: {pedido._id}</p>
      <p className="text-xs text-stone-500">
        <time dateTime={pedido.fecha}>{formatearFecha(pedido.fecha)}</time>
      </p>
      <ul className="my-3 space-y-1 border-y border-stone-100 py-2 text-sm">
        {pedido.items.map((item, indice) => (
          <li key={indice} className="flex justify-between gap-2">
            <span className="min-w-0 wrap-break-word">
              {item.cantidad} × {item.nombre}
            </span>
            <span className="shrink-0 text-stone-600">{formatearImporte(item.precioUnitario)} c/u</span>
          </li>
        ))}
      </ul>
      <p className="flex justify-between font-semibold">
        <span>Total</span>
        <span>{formatearImporte(pedido.total)}</span>
      </p>
      {estado.accion && (
        <button
          type="button"
          disabled={enviando}
          onClick={() => onAvanzar(pedido)}
          aria-label={`${estado.accion}: pedido de ${pedido.cliente}`}
          className="mt-3 w-full rounded-lg bg-stone-800 px-3 py-2 font-medium text-white hover:bg-stone-700 disabled:cursor-wait disabled:opacity-50"
        >
          {enviando ? 'Actualizando…' : estado.accion}
        </button>
      )}
    </article>
  );
}
