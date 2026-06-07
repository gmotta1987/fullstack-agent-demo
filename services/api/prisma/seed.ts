import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const count = await prisma.note.count();
  if (count > 0) {
    console.log(`Seed skipped: ${count} note(s) already present.`);
    return;
  }

  await prisma.note.createMany({
    data: [
      { title: "Welcome", body: "This note was created by the seed script." },
      { title: "Getting started", body: "Run `make e2e` to exercise the full stack." },
    ],
  });
  console.log("Seeded 2 notes.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
