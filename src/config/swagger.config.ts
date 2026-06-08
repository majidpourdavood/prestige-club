import { FastifyInstance } from 'fastify';
import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUI from '@fastify/swagger-ui';

export async function setupSwagger(app: FastifyInstance) {
  await app.register(fastifySwagger, {
    mode: 'dynamic',
    openapi: {
      openapi: '3.1.0',
      info: { title: 'Prestige Club API', version: '1.0.0' },
      servers: [{ url: process.env.BACKEND_URL || 'http://localhost:3000' }],
      components: {
        securitySchemes: {
          bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
        },
      },
    },
  });

  await app.register(fastifySwaggerUI, {
    routePrefix: '/swagger',
    uiConfig: { docExpansion: 'list', deepLinking: true },
  });

  console.log('📘 Swagger available at /swagger');
}