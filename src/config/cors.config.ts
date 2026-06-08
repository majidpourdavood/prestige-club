import { FastifyInstance } from 'fastify';
import fastifyCors from '@fastify/cors';

export async function setupCors(app: FastifyInstance) {
  const allowedOrigins = new Set<string>();

  // Load from ENV
  const port = Number(process.env.PORT || 5000);
 
  // Always allow localhost
  allowedOrigins.add(`http://localhost:${port}`);
  allowedOrigins.add(`http://127.0.0.1:${port}`);

  await app.register(fastifyCors, {
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.has(origin)) {
        cb(null, true);
      } else {
        cb(new Error('Not allowed by CORS'), false);
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    exposedHeaders: ['Authorization'],
  });

  console.log(`🔐 CORS enabled for ${allowedOrigins.size} origins`);
}
