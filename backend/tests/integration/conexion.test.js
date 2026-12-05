import { afterAll, beforeAll, expect, jest, test } from '@jest/globals';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';
import app from '../../src/app.js';
import { env } from '../../src/config/env.js';

let mongo;

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  // Nunca usa la base configurada en .env.
  env.mongodbUri = mongo.getUri();
}, 600000);

afterAll(async () => {
  await mongoose.disconnect();
  await mongo?.stop();
});

test('la app exportada conecta sola y reutiliza la conexión, como en Vercel', async () => {
  const connect = jest.spyOn(mongoose, 'connect');
  expect(mongoose.connection.readyState).toBe(0);
  expect((await request(app).get('/api/pedidos')).status).toBe(200);
  expect((await request(app).get('/api/pedidos/pendientes')).status).toBe(200);
  expect(connect).toHaveBeenCalledTimes(1);
});
