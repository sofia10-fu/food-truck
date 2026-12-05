import { ESTADOS } from '../utils/estados.js';
import ListaPedidos from './ListaPedidos.jsx';

export default function Tablero({ pedidos, enviando, onAvanzar }) {
  return (
    <div className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-4">
      {Object.entries(ESTADOS).map(([id, estado]) => {
        const deColumna = pedidos.filter((pedido) => pedido.estado === id);
        return (
          <section key={id} aria-labelledby={`columna-${id}`} className="rounded-2xl bg-stone-200/60 p-3">
            <h2 id={`columna-${id}`} className="mb-3 flex justify-between font-bold">
              {estado.columna}
              <span className={`rounded-full px-2 text-sm ${estado.insignia}`}>{deColumna.length}</span>
            </h2>
            <ListaPedidos pedidos={deColumna} vacio="Sin pedidos" enviando={enviando} onAvanzar={onAvanzar} />
          </section>
        );
      })}
    </div>
  );
}
