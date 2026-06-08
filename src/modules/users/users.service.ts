import { UsersRepository } from './users.repository';
import { PrismaService } from '../../database/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UserEntity } from './entities/user.entity';
import { MatchingUtil } from './utils/matching.util';

export class UsersService {
  private readonly repo: UsersRepository;

  constructor() {
    const prisma = new PrismaService();
    this.repo = new UsersRepository(prisma);
  }

  async createUser(data: CreateUserDto): Promise<UserEntity> {
    return this.repo.create(data);
  }

  async getAllUsers(): Promise<UserEntity[]> {
    return this.repo.findAll();
  }

  async getUserById(id: string): Promise<UserEntity | null> {
    return this.repo.findById(id);
  }

  async getMatchesForUser(id: string) {
    const target = await this.repo.findById(id);
    if (!target) return null;

    const allUsers = await this.repo.findAll();
    const others = allUsers.filter((u) => u.id !== id);

    const matches = others
      .map((u) => ({
        user: u,
        score: MatchingUtil.calculateMatchScore(target, u)
      }))
      .sort((a, b) => b.score - a.score);

    return {
      targetUser: target,
      matches
    };
  }
}
