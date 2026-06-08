import Fastify from 'fastify';
import { buildApp } from './app';

async function bootstrap() {
  const app = Fastify({ logger: true });

  await buildApp(app);
 const port = process.env.PORT || 5000;
  await app.listen({ port: port, host: '0.0.0.0' });
  console.log('🚀 Server running at http://localhost:3000');
}  
 
bootstrap();
