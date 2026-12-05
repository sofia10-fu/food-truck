import mongoose from 'mongoose';

export async function conectarDB(uri) {
  if (!uri) {
    throw new Error('Falta la variable de entorno MONGODB_URI (ver .env.example).');
  }
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
}
