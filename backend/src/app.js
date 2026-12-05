import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { manejarErrores, rutaNoEncontrada } from './middlewares/errores.js';
import { pedidoRoutes } from './routes/pedidoRoutes.js';

export const app = express();

app.use(cors({ origin: env.corsOrigin }));
app.use(express.json());

app.use('/api/pedidos', pedidoRoutes);

app.use(rutaNoEncontrada);
app.use(manejarErrores);
