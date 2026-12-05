import { useState } from 'react';
import Aviso from '../components/Aviso.jsx';
import Encabezado from '../components/Encabezado.jsx';
import PedidoForm from '../components/PedidoForm.jsx';
import Tablero from '../components/Tablero.jsx';
import { usePedidos } from '../hooks/usePedidos.js';
import { crearPedido } from '../services/api.js';

export default function TableroPage() {
  const [formularioAbierto, setFormularioAbierto] = useState(false);
  const [aviso, setAviso] = useState(null);
  const { pedidos, error, cargando, recargar } = usePedidos('tablero');
  const pendientes =
    cargando || (error && pedidos.length === 0)
      ? null
      : pedidos.filter((pedido) => pedido.estado !== 'entregado').length;

  async function crear(pedido) {
    await crearPedido(pedido);
    setFormularioAbierto(false);
    setAviso({ tipo: 'exito', texto: 'Pedido creado.' });
    await recargar();
  }

  return (
    <>
      <Encabezado
        pendientes={pendientes}
        onNuevo={() => {
          setAviso(null);
          setFormularioAbierto(true);
        }}
      />
      <main className="mx-auto max-w-7xl p-4">
        {aviso && <Aviso tipo={aviso.tipo}>{aviso.texto}</Aviso>}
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
      {formularioAbierto && <PedidoForm onCrear={crear} onCerrar={() => setFormularioAbierto(false)} />}
    </>
  );
}
