import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { asegurarConexion } from './middlewares/conexion.js';
import { manejarErrores, rutaNoEncontrada } from './middlewares/errores.js';
import { pedidoRoutes } from './routes/pedidoRoutes.js';

export const app = express();

app.use(cors({ origin: env.corsOrigin }));
app.use(express.json());

app.use('/api/pedidos', asegurarConexion, pedidoRoutes);

app.use(rutaNoEncontrada);
app.use(manejarErrores);

// Vercel usa la exportación por defecto como punto de entrada.
export default app;
