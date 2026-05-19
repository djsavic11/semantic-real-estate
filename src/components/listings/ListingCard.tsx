import Link from "next/link";
import Image from "next/image";

import type { ListingCardDto } from "@/server/services/listingsService";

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

function formatPeriod(period: ListingCardDto["price"]["period"]) {
  if (!period) return null;
  if (period === "monthly") return "/mo";
  if (period === "daily") return "/day";
  return null;
}

function joinNonEmpty(parts: Array<string | null | undefined>, separator: string) {
  return parts.filter(Boolean).join(separator);
}

export function ListingCard({ listing }: { listing: ListingCardDto }) {
  const period = formatPeriod(listing.price.period);
  const showPricePerSqm =
    listing.transactionType === "sale" && typeof listing.price.perSqm === "number";

  const characteristics = joinNonEmpty(
    [
      listing.area ? `${listing.area}m²` : null,
      listing.rooms ? `${listing.rooms} rooms` : null,
      listing.heating ? `${listing.heating} heating` : null
    ],
    " · "
  );

  const statusLine = joinNonEmpty(
    [
      listing.registrationStatus ? `Reg: ${listing.registrationStatus}` : null,
      listing.furnishing ? listing.furnishing : null,
      listing.parking ? listing.parking : null,
      listing.availability ? listing.availability : null
    ],
    " · "
  );

  return (
    <Link
      href={listing.url}
      className="group grid grid-cols-[128px_1fr] gap-4 rounded-lg border border-slate-200 bg-white p-3 shadow-sm transition hover:border-slate-300 hover:shadow"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-slate-100">
        {listing.imageUrl ? (
          <Image
            src={listing.imageUrl}
            alt={listing.imageAlt ?? "Listing photo"}
            fill
            className="object-cover transition group-hover:scale-[1.02]"
            sizes="128px"
            priority={false}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-slate-500">
            No photo
          </div>
        )}

        {listing.isPromoted ? (
          <div className="absolute left-2 top-2 rounded bg-black/70 px-2 py-0.5 text-xs font-medium text-white">
            Premium
          </div>
        ) : null}
      </div>

      <div className="min-w-0">
        <div className="flex items-baseline justify-between gap-3">
          <div className="min-w-0">
            <div className="truncate text-lg font-semibold tracking-tight">
              {formatMoney(listing.price.amount, listing.price.currency)}
              {period ? <span className="ml-1 text-sm text-slate-600">{period}</span> : null}
            </div>
            {showPricePerSqm ? (
              <div className="text-sm text-slate-600">
                {listing.price.perSqm?.toLocaleString("en-US")} {listing.price.currency}/m²
              </div>
            ) : null}
          </div>

          <div className="shrink-0 rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
            {listing.transactionType.toUpperCase()}
          </div>
        </div>

        <div className="mt-2 min-w-0">
          <div className="truncate font-medium text-slate-900">{listing.location.primary}</div>
          {listing.location.secondary ? (
            <div className="truncate text-sm text-slate-600">{listing.location.secondary}</div>
          ) : null}
        </div>

        {characteristics ? (
          <div className="mt-2 truncate text-sm text-slate-700">{characteristics}</div>
        ) : null}

        {statusLine ? (
          <div className="mt-1 truncate text-sm text-slate-600">{statusLine}</div>
        ) : null}
      </div>
    </Link>
  );
}
