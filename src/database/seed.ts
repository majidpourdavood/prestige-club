import { PrismaService } from './prisma.service';

export async function runSeedIfNeeded() {
  const shouldSeed = process.env.RUN_SEED === 'true';

  if (!shouldSeed) {
    console.log('⏭️  Seed skipped (RUN_SEED=false)');
    return;
  }

  const prisma = new PrismaService();

  const usersCount = await prisma.user.count();
  if (usersCount > 0) {
    console.log('🌱 Seed skipped — database already has data.');
    return;
  }

  console.log('🌱 Running initial seed...');

  await prisma.user.createMany({
    data: [
      {
        name: 'Ali',
        age: 28,
        city: 'Tehran',
        educationLevel: 'MASTER',
        goals: ['fitness', 'career'],
        score_selfGrowth: 80
      },    {
        name: 'Majid',
        age: 25,
        city: 'Tehran',
        educationLevel: 'MASTER',
        goals: ['fitness', 'career'],
        score_selfGrowth: 80
      },   
       {
        name: 'Sara',
        age: 34,
        city: 'Shiraz',
        educationLevel: 'MASTER',
        goals: ['fitness', 'career'],
        score_selfGrowth: 80
      }
    ]
  });

  console.log('🌱 Seed completed.');
}
