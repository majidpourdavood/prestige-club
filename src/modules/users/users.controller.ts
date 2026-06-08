import { FastifyInstance } from 'fastify';
import { UsersService } from './users.service';
import { apiValidationPipe } from '../../common/pipes/api-validation.pipe';
import { CreateUserDto } from './dto/create-user.dto';

export default async function usersController(app: FastifyInstance) {
  const service = new UsersService();

  // 🧾 Create a new user
  app.post(
    '/',
    { preHandler: apiValidationPipe(CreateUserDto) },
    async (req, reply) => {
      const user = await service.createUser(req.body as CreateUserDto);
      return reply.send(user);
    }
  );

  // 🧾 Get all users
  app.get('/', async (_req, reply) => {
    const users = await service.getAllUsers();
    return reply.send(users);
  });

  // 🧾 Get user by ID
  app.get('/:id', async (req, reply) => {
    const { id } = req.params as any;
    const user = await service.getUserById(id);
    return reply.send(user);
  });

  // 🧾 Get matches for a specific user
  app.get('/:id/matches', async (req, reply) => {
    const { id } = req.params as any;
    const result = await service.getMatchesForUser(id);
    return reply.send(result);
  });
}
