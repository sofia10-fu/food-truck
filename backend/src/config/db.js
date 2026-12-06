import mongoose from 'mongoose';

// Promesa compartida: las solicitudes simultáneas esperan una sola conexión.
// El estado vive en el módulo, así que se reutiliza mientras la instancia siga activa.
let conexionEnCurso = null;

export async function conectarDB(uri) {
  if (mongoose.connection.readyState === 1) return;
  if (!uri) {
    throw new Error('Falta la variable de entorno MONGODB_URI (ver .env.example).');
  }
  // Se libera al terminar, para poder reintentar si falló.
  conexionEnCurso ??= mongoose
    .connect(uri, { serverSelectionTimeoutMS: 10000 })
    .finally(() => {
      conexionEnCurso = null;
    });
  await conexionEnCurso;
}
