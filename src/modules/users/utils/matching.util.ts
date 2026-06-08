import { UserEntity } from '../entities/user.entity';

export class MatchingUtil {
  static calculateMatchScore(a: UserEntity, b: UserEntity): number {
    let score = 0;

    // 1) Age difference (closer age → higher score)
    const ageDiff = Math.abs(a.age - b.age);
    if (ageDiff <= 2) score += 30;
    else if (ageDiff <= 5) score += 20;
    else if (ageDiff <= 10) score += 10;

    // 2) Same city
    if (a.city === b.city) score += 20;

    // 3) Same education level
    if (a.educationLevel === b.educationLevel) score += 20;

    // 4) Shared goals (each shared goal = +10 points)
    const sharedGoals = a.goals.filter((g) => b.goals.includes(g)).length;
    score += sharedGoals * 10;

    // 5) Self-growth score proximity (closer values → higher score)
    const growthDiff = Math.abs(a.score_selfGrowth - b.score_selfGrowth);
    if (growthDiff <= 5) score += 20;
    else if (growthDiff <= 10) score += 10;

    return Math.min(score, 100);
  }
}
