import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

try {
  const count = await prisma.listing.count();
  // Keep output simple so it can be used in docs and CI later.
  console.log(String(count));
} finally {
  await prisma.$disconnect();
}

