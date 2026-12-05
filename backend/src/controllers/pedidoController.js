import * as pedidoService from '../services/pedidoService.js';

const responder = (res, data, status = 200) => res.status(status).json({ success: true, data });

export async function crear(req, res) {
  responder(res, await pedidoService.crearPedido(req.body), 201);
}
