import { User } from '@prisma/client';
import { UserEntity } from '../entities/user.entity';

export class UserMapper {
  static toEntity(user: User): UserEntity {
    return {
      id: user.id,
      name: user.name,
      age: user.age,
      city: user.city,
      educationLevel: user.educationLevel,
      goals: user.goals,
      score_selfGrowth: user.score_selfGrowth
    };
  }
}
