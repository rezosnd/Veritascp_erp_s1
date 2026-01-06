import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
  const email = 'admin@schoolsystem.local';
  const password = 'admin_dev_password';

  const passwordHash = await argon2.hash(password);

  // Ensure ADMIN role exists
  await prisma.role.upsert({
    where: { name: 'ADMIN' },
    update: {},
    create: { name: 'ADMIN', description: 'ADMIN role', isSystemRole: false },
  });

  await prisma.user.upsert({
    where: { email },
    update: {
      passwordHash,
      fullName: 'Local Admin',
      isActive: true,
    },
    create: {
      email,
      fullName: 'Local Admin',
      passwordHash,
      isActive: true,
      roles: {
        create: {
          role: { connect: { name: 'ADMIN' } },
        },
      },
    },
  });

  console.log(`Upserted admin user: ${email}`);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
