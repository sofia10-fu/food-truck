import { useEffect, useRef, useState } from 'react';
import Aviso from '../components/Aviso.jsx';
import Encabezado from '../components/Encabezado.jsx';
import ListaPedidos from '../components/ListaPedidos.jsx';
import PedidoForm from '../components/PedidoForm.jsx';
import Tablero from '../components/Tablero.jsx';
import { usePedidos } from '../hooks/usePedidos.js';
import { avanzarPedido, crearPedido } from '../services/api.js';

export default function TableroPage() {
  const [vista, setVista] = useState('tablero');
  const [formularioAbierto, setFormularioAbierto] = useState(false);
  const [aviso, setAviso] = useState(null);
  const [enviando, setEnviando] = useState(() => new Set());
  const enCurso = useRef(new Set());
  const { pedidos, error, cargando, recargar } = usePedidos(vista);
  // La vista puede cambiar mientras hay una solicitud: se recarga la vigente.
  const recargarActual = useRef(recargar);
  useEffect(() => {
    recargarActual.current = recargar;
  }, [recargar]);

  const pendientes =
    cargando || (error && pedidos.length === 0)
      ? null
      : pedidos.filter((pedido) => pedido.estado !== 'entregado').length;

  async function crear(pedido) {
    await crearPedido(pedido);
    setFormularioAbierto(false);
    setAviso({ tipo: 'exito', texto: 'Pedido creado.' });
    await recargarActual.current();
  }

  async function avanzar({ _id, cliente }) {
    if (enCurso.current.has(_id)) return;
    enCurso.current.add(_id);
    setEnviando(new Set(enCurso.current));
    setAviso(null);
    try {
      await avanzarPedido(_id);
      setAviso({ tipo: 'exito', texto: `Pedido de ${cliente} actualizado.` });
    } catch (fallo) {
      setAviso({ tipo: 'error', texto: fallo.message });
    }
    await recargarActual.current();
    enCurso.current.delete(_id);
    setEnviando(new Set(enCurso.current));
  }

  const comunes = { enviando, onAvanzar: avanzar };

  return (
    <>
      <Encabezado
        pendientes={pendientes}
        vista={vista}
        onCambiarVista={setVista}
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
        {!cargando && (!error || pedidos.length > 0) && vista === 'tablero' && (
          <Tablero pedidos={pedidos} {...comunes} />
        )}
        {!cargando && (!error || pedidos.length > 0) && vista === 'pendientes' && (
          <section aria-labelledby="titulo-cola">
            <h2 id="titulo-cola" className="mb-3 text-lg font-bold">
              Cola de trabajo (del más antiguo al más nuevo)
            </h2>
            <ListaPedidos
              pedidos={pedidos}
              vacio="No hay pedidos pendientes."
              className="mx-auto max-w-xl"
              {...comunes}
            />
          </section>
        )}
      </main>
      {formularioAbierto && <PedidoForm onCrear={crear} onCerrar={() => setFormularioAbierto(false)} />}
    </>
  );
}
