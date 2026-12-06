import { afterEach, expect, jest, test } from '@jest/globals';
import { leerOrigen } from '../../src/config/env.js';

afterEach(() => jest.restoreAllMocks());

test('usa el origen configurado sin la barra final', () => {
  expect(leerOrigen('https://ejemplo.vercel.app/', true)).toBe('https://ejemplo.vercel.app');
});

test('en desarrollo usa el frontend local por defecto', () => {
  expect(leerOrigen(undefined, false)).toBe('http://localhost:5173');
});

test('en producción sin variable no permite ningún origen y lo informa', () => {
  const error = jest.spyOn(console, 'error').mockImplementation(() => {});
  expect(leerOrigen('  ', true)).toBe(false);
  expect(error).toHaveBeenCalled();
});
