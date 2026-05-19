import Link from "next/link";
import { notFound } from "next/navigation";
import { TRPCError } from "@trpc/server";

import { ListingGallery } from "@/components/listings/ListingGallery";
import { ListingCard } from "@/components/listings/ListingCard";
import { createTRPCContext } from "@/server/api/trpc";
import {
  getListingDetail,
  getSimilarListingCards,
  listingByIdInputSchema,
  similarListingsInputSchema,
  type ListingCardDto,
  type ListingDetailDto
} from "@/server/services/listingsService";

export const dynamic = "force-dynamic";

function formatMoney(amount: number, currency: string) {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 0
    }).format(amount);
  } catch {
    return `${amount.toLocaleString("en-US")} ${currency}`;
  }
}

function formatDate(value: Date) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(value);
}

function formatPeriod(period: ListingDetailDto["price"]["period"]) {
  if (!period) return null;
  if (period === "monthly") return "/mo";
  if (period === "daily") return "/day";
  return null;
}

function joinNonEmpty(parts: Array<string | null | undefined>, separator: string) {
  return parts.filter(Boolean).join(separator);
}

function statusLabel(status: string) {
  const known: Record<string, string> = {
    active: "Active",
    reserved: "Reserved",
    sold: "Sold",
    rented: "Rented",
    expired: "Expired",
    hidden: "Hidden"
  };
  return known[status] ?? status;
}

function locationHeadline(listing: ListingDetailDto) {
  if (listing.location.displayPrecision === "hidden") {
    return listing.location.city;
  }

  if (listing.location.displayPrecision === "approximate") {
    return joinNonEmpty([listing.location.neighborhood, listing.location.municipality, listing.location.city], ", ");
  }

  return joinNonEmpty(
    [listing.location.fullAddress ?? joinNonEmpty([listing.location.street, listing.location.neighborhood], ", "), listing.location.city],
    ", "
  );
}

export default async function ListingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  let listing: ListingDetailDto;
  let similarListings: ListingCardDto[] = [];
  try {
    const ctx = createTRPCContext();
    const input = listingByIdInputSchema.parse({ id });
    listing = await getListingDetail(ctx, input);

    const similarInput = similarListingsInputSchema.parse({ id, limit: 6 });
    similarListings = await getSimilarListingCards(ctx, similarInput);
  } catch (error) {
    if (error instanceof TRPCError && error.code === "NOT_FOUND") {
      notFound();
    }
    throw error;
  }

  const period = formatPeriod(listing.price.period);
  const showPricePerSqm =
    listing.transactionType === "sale" && typeof listing.price.pricePerSqm === "number";

  const overview = [
    listing.details.area ? `${listing.details.area}m²` : null,
    listing.details.rooms ? `${listing.details.rooms} rooms` : null,
    listing.details.heating ? `${listing.details.heating} heating` : null,
    listing.details.furnishing ? listing.details.furnishing : null,
    listing.details.parking ? listing.details.parking : null
  ].filter(Boolean);

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <header className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="text-sm text-slate-600 underline-offset-2 hover:text-slate-900 hover:underline"
          >
            ← Back to listings
          </Link>
          <div className="text-xs text-slate-500">
            {listing.publishedAt ? `Published ${formatDate(listing.publishedAt)}` : null}
            {listing.publishedAt && listing.updatedAt ? " · " : null}
            {listing.updatedAt ? `Updated ${formatDate(listing.updatedAt)}` : null}
          </div>
        </div>

        {listing.status !== "active" ? (
          <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            This listing is <span className="font-semibold">{statusLabel(listing.status)}</span>.
          </div>
        ) : null}

        <div>
          <h1 className="text-balance text-2xl font-semibold tracking-tight">{listing.title}</h1>
          <p className="mt-1 text-sm text-slate-600">{locationHeadline(listing)}</p>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4 rounded-lg border border-slate-200 bg-white p-4">
          <div>
            <div className="text-2xl font-semibold tracking-tight">
              {formatMoney(listing.price.amount, listing.price.currency)}
              {period ? <span className="ml-1 text-base text-slate-600">{period}</span> : null}
            </div>
            {showPricePerSqm ? (
              <div className="mt-1 text-sm text-slate-600">
                {listing.price.pricePerSqm?.toLocaleString("en-US")} {listing.price.currency}/m²
              </div>
            ) : null}
            {listing.price.negotiable ? (
              <div className="mt-1 text-sm text-slate-600">Negotiable</div>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <div className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
              {String(listing.transactionType).toUpperCase()}
            </div>
            <div className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
              {String(listing.propertyType).toUpperCase()}
            </div>
          </div>
        </div>
      </header>

      <section className="mt-6 grid grid-cols-1 gap-6">
        <ListingGallery coverImageUrl={listing.media.coverImageUrl} photos={listing.media.photos} />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="rounded-lg border border-slate-200 bg-white p-4">
            <h2 className="text-sm font-semibold text-slate-900">Overview</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {overview.length ? (
                overview.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-700"
                  >
                    {item}
                  </span>
                ))
              ) : (
                <div className="text-sm text-slate-600">No characteristics available.</div>
              )}
            </div>

            <dl className="mt-4 space-y-2 text-sm">
              {listing.propertySubtype ? (
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-slate-600">Subtype</dt>
                  <dd className="text-right text-slate-900">{listing.propertySubtype}</dd>
                </div>
              ) : null}

              {listing.legal.registrationStatus ? (
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-slate-600">Registration</dt>
                  <dd className="text-right text-slate-900">{listing.legal.registrationStatus}</dd>
                </div>
              ) : null}
            </dl>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-4">
            <h2 className="text-sm font-semibold text-slate-900">Contact</h2>
            <p className="mt-2 text-sm text-slate-600">
              Contact submission is not implemented yet. Use these placeholder actions for the demo.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
              >
                Call advertiser
              </button>
              <button
                type="button"
                className="rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50"
              >
                Send message
              </button>
              <button
                type="button"
                className="rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50"
              >
                Save listing
              </button>
            </div>
          </section>
        </div>

        <section className="rounded-lg border border-slate-200 bg-white p-4">
          <h2 className="text-sm font-semibold text-slate-900">Description</h2>
          {listing.description ? (
            <div className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-800">
              {listing.description}
            </div>
          ) : (
            <div className="mt-3 text-sm text-slate-600">No description provided.</div>
          )}
        </section>

        <section className="rounded-lg border border-slate-200 bg-white p-4">
          <h2 className="text-sm font-semibold text-slate-900">Location</h2>
          <p className="mt-2 text-sm text-slate-600">{locationHeadline(listing)}</p>

          <div className="mt-4 rounded-md border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-700">
            <div className="font-medium text-slate-900">Map</div>
            <div className="mt-1">
              {listing.location.displayPrecision === "exact"
                ? "Exact location (seeded demo data)."
                : listing.location.displayPrecision === "hidden"
                  ? "Location hidden by advertiser."
                  : "Approximate area shown; exact address may be hidden."}
            </div>
            {typeof listing.location.latitude === "number" && typeof listing.location.longitude === "number" ? (
              <div className="mt-2 text-xs text-slate-600">
                Coordinates: {listing.location.latitude.toFixed(4)}, {listing.location.longitude.toFixed(4)}
              </div>
            ) : null}
          </div>
        </section>

        <section className="rounded-lg border border-slate-200 bg-white p-4">
          <h2 className="text-sm font-semibold text-slate-900">Similar listings</h2>
          {similarListings.length ? (
            <div className="mt-4 grid grid-cols-1 gap-4">
              {similarListings.map((row) => (
                <ListingCard key={row.id} listing={row} />
              ))}
            </div>
          ) : (
            <div className="mt-3 text-sm text-slate-600">No similar listings available.</div>
          )}
        </section>

        <section className="rounded-lg border border-slate-200 bg-white p-4">
          <h2 className="text-sm font-semibold text-slate-900">Safety notes</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
            <li>Always verify legal and financial details with the advertiser and documents.</li>
            <li>
              Location details may be approximate or hidden depending on advertiser settings ({listing.location.displayPrecision}).
            </li>
            <li>This app is using seeded demo data (Milestone 1).</li>
          </ul>
        </section>
      </section>
    </main>
  );
}
