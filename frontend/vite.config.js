import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ command, mode }) => {
  if (command === 'build' && process.env.VERCEL && !loadEnv(mode, process.cwd()).VITE_API_URL) {
    throw new Error('Falta VITE_API_URL en las variables de entorno del proyecto de Vercel.');
  }

  return {
    plugins: [react(), tailwindcss()],
    server: { port: 5173, strictPort: true },
    test: {
      environment: 'jsdom',
      setupFiles: ['./tests/setup.js'],
    },
  };
});
