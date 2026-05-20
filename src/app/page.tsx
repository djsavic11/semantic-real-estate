import { createTRPCContext } from "@/server/api/trpc";
import {
  listingsSearchInputSchema,
  preCountListings,
  searchListings,
  type ListingCardDto
} from "@/server/services/listingsService";
import { StructuredSearch } from "@/components/search/StructuredSearch";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let listings: ListingCardDto[] = [];
  let preCount = 0;
  let dbError: string | null = null;

  try {
    const ctx = createTRPCContext();
    const input = listingsSearchInputSchema.parse({
      transactionType: "sale",
      propertyType: "apartment",
      limit: 30,
      sortBy: "recommended"
    });
    preCount = await preCountListings(ctx, input);
    listings = await searchListings(ctx, input);
  } catch (error) {
    dbError = error instanceof Error ? error.message : String(error);
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      {dbError ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Database not available: {dbError}
        </div>
      ) : (
        <StructuredSearch initialResults={listings} initialPreCount={preCount} />
      )}

    </main>
  );
}
