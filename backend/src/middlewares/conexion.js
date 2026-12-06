import { conectarDB } from '../config/db.js';
import { env } from '../config/env.js';

// En Vercel no se ejecuta server.js: la conexión se abre al llegar una solicitud.
export async function asegurarConexion(req, res, next) {
  await conectarDB(env.mongodbUri);
  next();
}
