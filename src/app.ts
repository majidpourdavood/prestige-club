import { FastifyInstance } from 'fastify';

// Middleware
import { requestLogger } from './common/middleware/request-logger.middleware';
import { responseInterceptor } from './common/interceptors/response.interceptor';

// Modules
import usersModule from './modules/users/users.module';

// Database auto actions
import { runMigrationsIfNeeded } from './database/run-migrations';
import { runSeedIfNeeded } from './database/seed';

// Config
import { setupCors } from './config/cors.config';
import { setupSwagger } from './config/swagger.config';

export async function buildApp(app: FastifyInstance) {
  // 1️⃣ Run migrations if enabled in .env
  await runMigrationsIfNeeded();

  // 2️⃣ Run seed if enabled in .env
  await runSeedIfNeeded();

  // 3️⃣ CORS
  await setupCors(app);


  // 5️⃣ Middleware
  app.addHook('onRequest', requestLogger);
  app.addHook('preSerialization', responseInterceptor);

  // 6️⃣ Modules
  app.register(usersModule, { prefix: '/users' });

  return app;
}
