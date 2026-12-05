import 'dotenv/config';

export function leerOrigen(valor, enProduccion) {
  const origen = valor?.trim().replace(/\/+$/, '');
  if (origen) return origen;
  if (enProduccion) {
    console.error('Falta CORS_ORIGIN: no se permitirá el acceso desde ningún otro origen.');
    return false;
  }
  return 'http://localhost:5173';
}

const enProduccion = Boolean(process.env.VERCEL) || process.env.NODE_ENV === 'production';

export const env = {
  port: Number(process.env.PORT) || 4000,
  mongodbUri: process.env.MONGODB_URI,
  corsOrigin: leerOrigen(process.env.CORS_ORIGIN, enProduccion),
};
