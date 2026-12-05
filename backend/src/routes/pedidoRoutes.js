import { Router } from 'express';
import * as controller from '../controllers/pedidoController.js';
import { validarAvance, validarCrearPedido, validarId } from '../validators/pedidoValidator.js';

export const pedidoRoutes = Router();

pedidoRoutes.post('/', validarCrearPedido, controller.crear);
pedidoRoutes.patch('/:id/avanzar', validarId, validarAvance, controller.avanzar);
