import * as pedidoService from '../services/pedidoService.js';

const responder = (res, data, status = 200) => res.status(status).json({ success: true, data });

export async function crear(req, res) {
  responder(res, await pedidoService.crearPedido(req.body), 201);
}

export async function avanzar(req, res) {
  responder(res, await pedidoService.avanzarPedido(req.params.id));
}

export async function pendientes(req, res) {
  responder(res, await pedidoService.listarPendientes());
}

export async function listar(req, res) {
  responder(res, await pedidoService.listarPedidos());
}
