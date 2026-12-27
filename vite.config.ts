import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { handleApi } from './mock/todos';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'mock-api',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          if (!req.url?.startsWith('/api/')) return next();

          const chunks: Uint8Array[] = [];
          for await (const chunk of req) chunks.push(chunk);
          const body = Buffer.concat(chunks).toString();

          try {
            const result = handleApi(req.url, req.method ?? 'GET', body);
            if (!result) {
              res.statusCode = 404;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ message: 'API not found' }));
              return;
            }
            res.statusCode = result.status;
            res.setHeader('Content-Type', 'application/json');
            if (result.status === 204) {
              res.end();
            } else {
              res.end(JSON.stringify(result.json));
            }
          } catch {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ message: 'Mock server error' }));
          }
        });
      },
    },
  ],
  build: {
    outDir: 'dist',
  },
});