import { PrismaService } from '../../database/prisma.service';
import { UserMapper } from './mappers/user.mapper';
import { UserEntity } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';

export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateUserDto): Promise<UserEntity> {
    const user = await this.prisma.user.create({ data });
    return UserMapper.toEntity(user);
  }

  async findAll(): Promise<UserEntity[]> {
    const users = await this.prisma.user.findMany();
    return users.map(UserMapper.toEntity);
  }

  async findById(id: string): Promise<UserEntity | null> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    return user ? UserMapper.toEntity(user) : null;
  }
}
