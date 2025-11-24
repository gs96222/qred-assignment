import { execSync } from 'child_process';
import prisma from '../src/db/prisma';

beforeAll(async () => {
  process.env.DATABASE_URL = 'postgresql://qred_user:qred_password@localhost:5433/qred_test_db?schema=public';
  process.env.NODE_ENV = 'test';

  execSync('DATABASE_URL="postgresql://qred_user:qred_password@localhost:5433/qred_test_db?schema=public" npx prisma migrate deploy', { stdio: 'inherit' });
});

afterAll(async () => {
  await prisma.$disconnect();
});

beforeEach(async () => {
  const tablenames = await prisma.$queryRaw<
    Array<{ tablename: string }>
  >`SELECT tablename FROM pg_tables WHERE schemaname='public'`;

  const tables = tablenames
    .map(({ tablename }) => tablename)
    .filter((name) => name !== '_prisma_migrations')
    .map((name) => `"public"."${name}"`)
    .join(', ');

  try {
    await prisma.$executeRawUnsafe(`TRUNCATE TABLE ${tables} CASCADE;`);
  } catch (error) {
    console.log({ error });
  }
});
