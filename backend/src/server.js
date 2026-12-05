import { app } from './app.js';
import { conectarDB } from './config/db.js';
import { env } from './config/env.js';

try {
  await conectarDB(env.mongodbUri);
  console.log('Conectado a MongoDB.');
  app.listen(env.port, (error) => {
    if (error) throw error;
    console.log(`API escuchando en el puerto ${env.port}.`);
  });
} catch (error) {
  console.error(`No se pudo iniciar el servidor: ${error.message}`);
  process.exit(1);
}
