import { FastifyInstance } from 'fastify';
import usersController from './users.controller';

export default async function usersModule(app: FastifyInstance) {
  app.register(usersController);
}
