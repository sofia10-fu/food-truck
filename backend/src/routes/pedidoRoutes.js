import { Router } from 'express';
import * as controller from '../controllers/pedidoController.js';
import { validarCrearPedido } from '../validators/pedidoValidator.js';

export const pedidoRoutes = Router();

pedidoRoutes.post('/', validarCrearPedido, controller.crear);
