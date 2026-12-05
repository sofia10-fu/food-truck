const BASE_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, '');

async function solicitar(ruta, { method = 'GET', body } = {}) {
  if (!BASE_URL) throw new Error('Falta configurar VITE_API_URL.');

  let respuesta;
  try {
    respuesta = await fetch(`${BASE_URL}/api/pedidos${ruta}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new Error('No se pudo conectar con el servidor. Reintentá en unos segundos.');
  }

  const contenido = await respuesta.json().catch(() => null);
  if (!respuesta.ok || !contenido?.success) {
    const error = new Error(contenido?.message ?? 'El servidor devolvió una respuesta inesperada.');
    error.status = respuesta.status;
    throw error;
  }
  return contenido.data;
}

export const listarPedidos = () => solicitar('');
export const listarPendientes = () => solicitar('/pendientes');
export const crearPedido = (pedido) => solicitar('', { method: 'POST', body: pedido });
export const avanzarPedido = (id) => solicitar(`/${id}/avanzar`, { method: 'PATCH' });
