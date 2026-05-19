import { initTRPC } from "@trpc/server";

import { prisma } from "@/server/db";

export type TRPCContext = {
  prisma: typeof prisma;
};

export function createTRPCContext(): TRPCContext {
  return { prisma };
}

const t = initTRPC.context<TRPCContext>().create({
  // Keep defaults for now; add a transformer later if needed.
});

export const createTRPCRouter = t.router;
export const publicProcedure = t.procedure;
