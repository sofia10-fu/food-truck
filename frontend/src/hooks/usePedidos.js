import { useCallback, useEffect, useRef, useState } from 'react';
import { listarPedidos, listarPendientes } from '../services/api.js';

export function usePedidos(vista) {
  const [resultado, setResultado] = useState({ vista: null, pedidos: [], error: null });
  const ultima = useRef(0);

  const recargar = useCallback(() => {
    const numero = ++ultima.current;
    const consultar = vista === 'pendientes' ? listarPendientes : listarPedidos;
    // Solo se aplica la respuesta de la solicitud más reciente.
    return consultar().then(
      (pedidos) => {
        if (numero === ultima.current) setResultado({ vista, pedidos, error: null });
      },
      (error) => {
        if (numero !== ultima.current) return;
        setResultado((previo) => ({
          vista,
          pedidos: previo.vista === vista ? previo.pedidos : [],
          error: error.message,
        }));
      },
    );
  }, [vista]);

  useEffect(() => {
    recargar();
  }, [recargar]);

  const cargando = resultado.vista !== vista;
  return {
    pedidos: cargando ? [] : resultado.pedidos,
    error: cargando ? null : resultado.error,
    cargando,
    recargar,
  };
}
