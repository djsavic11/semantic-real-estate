import { createTRPCRouter } from "@/server/api/trpc";
import { healthRouter } from "@/server/api/routers/health";
import { listingsRouter } from "@/server/api/routers/listings";

export const appRouter = createTRPCRouter({
  health: healthRouter,
  listings: listingsRouter
});

export type AppRouter = typeof appRouter;
