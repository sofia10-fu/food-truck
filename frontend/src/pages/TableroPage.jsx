import Aviso from '../components/Aviso.jsx';
import Encabezado from '../components/Encabezado.jsx';
import Tablero from '../components/Tablero.jsx';
import { usePedidos } from '../hooks/usePedidos.js';

export default function TableroPage() {
  const { pedidos, error, cargando, recargar } = usePedidos('tablero');
  const pendientes =
    cargando || (error && pedidos.length === 0)
      ? null
      : pedidos.filter((pedido) => pedido.estado !== 'entregado').length;

  return (
    <>
      <Encabezado pendientes={pendientes} />
      <main className="mx-auto max-w-7xl p-4">
        {error && (
          <Aviso tipo="error">
            {error}
            <button type="button" onClick={recargar} className="font-semibold underline">
              Reintentar
            </button>
          </Aviso>
        )}
        {cargando && (
          <p role="status" className="py-10 text-center">
            Cargando pedidos…
          </p>
        )}
        {!cargando && (!error || pedidos.length > 0) && <Tablero pedidos={pedidos} />}
      </main>
    </>
  );
}
