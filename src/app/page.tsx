import { ListingCard } from "@/components/listings/ListingCard";
import { createTRPCContext } from "@/server/api/trpc";
import {
  getListingCards,
  listingsListInputSchema,
  type ListingCardDto
} from "@/server/services/listingsService";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let listings: ListingCardDto[] = [];
  let dbError: string | null = null;

  try {
    const ctx = createTRPCContext();
    const input = listingsListInputSchema.parse({ limit: 30 });
    listings = await getListingCards(ctx, input);
  } catch (error) {
    dbError = error instanceof Error ? error.message : String(error);
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <header className="flex items-end justify-between gap-6">
        <div>
          <h1 className="text-balance text-2xl font-semibold tracking-tight">
            AI Real Estate Semantic Search
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Seeded listings (Milestone 1). Search and filters arrive next.
          </p>
        </div>
        <div className="text-sm text-slate-600">{listings.length} results</div>
      </header>

      {dbError ? (
        <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Database not available: {dbError}
        </div>
      ) : null}

      <section className="mt-6 grid grid-cols-1 gap-4">
        {listings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </section>
    </main>
  );
}
