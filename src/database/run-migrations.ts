import { execSync } from 'child_process';

export async function runMigrationsIfNeeded() {
  const shouldRun = process.env.DB_MIGRATIONS_RUN === 'true';

  if (!shouldRun) {
    console.log('⏭️  Migrations skipped (DB_MIGRATIONS_RUN=false)');
    return;
  }

  try {
    console.log('📦 Running Prisma migrations...');
    execSync('npx prisma migrate deploy', { stdio: 'inherit' });
    console.log('✅ Migrations completed.');
  } catch (err) {
    console.error('❌ Migration failed:', err);
  }
}
