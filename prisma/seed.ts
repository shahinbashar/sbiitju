import { PrismaClient } from "../src/generated/prisma";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL?.toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD env vars before seeding.");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.user.upsert({
    where: { email },
    update: { passwordHash },
    create: { email, passwordHash, name: "Admin" },
  });

  await prisma.profile.upsert({
    where: { id: "singleton" },
    update: {},
    create: {
      id: "singleton",
      name: "Md. Shahin Bashar",
      role: "Senior Software Engineer I",
      company: "Brain Station 23 PLC",
      email,
      location: "Bangladesh",
      bio: "Passionate Mobile App Developer with expertise in Flutter and Native Android.",
      github: "https://github.com/sbiitju",
      skills: [
        { name: "Flutter", level: 9 },
        { name: "Dart", level: 9 },
        { name: "Android", level: 9 },
        { name: "Kotlin", level: 8 },
        { name: "Java", level: 8 },
      ],
      experience: [],
      achievements: [],
      education: { degree: "B.Sc in CSE", school: "Jahangirnagar University", year: "2022" },
    },
  });

  console.log("Seed complete for", email);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
