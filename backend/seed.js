const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('password', 10);

  const users = [
    {
      name: 'Avery Donovan',
      email: 'admin@school.edu',
      password,
      role: 'Admin',
      initials: 'AD',
      organization: 'Greenwood College'
    },
    {
      name: 'Dr. Anika Rao',
      email: 'faculty@school.edu',
      password,
      role: 'Faculty',
      initials: 'AR',
      organization: 'Greenwood College'
    },
    {
      name: 'Rhea Kapoor',
      email: 'student@school.edu',
      password,
      role: 'Student',
      initials: 'RK',
      organization: 'Greenwood College'
    }
  ];

  for (const u of users) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: { password: u.password, name: u.name, role: u.role },
      create: u
    });
  }
  console.log('Database seeded successfully.');
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());
