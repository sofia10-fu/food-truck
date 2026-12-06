import { afterEach, describe, expect, jest, test } from '@jest/globals';
import mongoose from 'mongoose';
import { conectarDB } from '../../src/config/db.js';

afterEach(() => jest.restoreAllMocks());

describe('conectarDB', () => {
  test('las llamadas simultáneas comparten una sola conexión', async () => {
    const connect = jest.spyOn(mongoose, 'connect').mockResolvedValue(mongoose);
    await Promise.all([conectarDB('uri'), conectarDB('uri')]);
    expect(connect).toHaveBeenCalledTimes(1);
  });

  test('reintenta después de un fallo', async () => {
    const connect = jest
      .spyOn(mongoose, 'connect')
      .mockRejectedValueOnce(new Error('caída'))
      .mockResolvedValue(mongoose);
    await expect(conectarDB('uri')).rejects.toThrow('caída');
    await expect(conectarDB('uri')).resolves.toBeUndefined();
    expect(connect).toHaveBeenCalledTimes(2);
  });

  test('exige la cadena de conexión', async () => {
    await expect(conectarDB()).rejects.toThrow('MONGODB_URI');
  });
});
