import { appRouter } from "@/server/api/root";
import { createTRPCContext } from "@/server/api/trpc";

// Convenience route to exercise the tRPC health check from a browser/curl.
export async function GET() {
  const caller = appRouter.createCaller(createTRPCContext());
  const result = await caller.health.health();

  return Response.json(result);
}

