import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { ListingStatus } from "@prisma/client";

import {
  findListingById,
  findListingCards,
  findSimilarListingCardCandidates
} from "@/server/repositories/listingsRepository";
import type { TRPCContext } from "@/server/api/trpc";

export const listingsListInputSchema = z
  .object({
    limit: z.number().int().min(1).max(100).optional()
  })
  .transform((value) => ({ limit: value.limit ?? 30 }));

export type ListingCardDto = {
  id: string;
  url: string;
  title: string;
  transactionType: "sale" | "rent";
  propertyType: string;
  propertySubtype: string | null;
  price: {
    amount: number;
    currency: string;
    period: "monthly" | "daily" | null;
    perSqm: number | null;
  };
  area: number | null;
  rooms: string | null;
  heating: string | null;
  location: {
    primary: string;
    secondary: string | null;
  };
  registrationStatus: string | null;
  furnishing: string | null;
  parking: string | null;
  availability: string | null;
  imageUrl: string | null;
  imageAlt: string | null;
  isPromoted: boolean;
  createdAt: Date;
  updatedAt: Date | null;
};

function formatParkingLabel(row: { hasParking: boolean; hasGarage: boolean; parking?: string | null }) {
  if (row.hasGarage && row.hasParking) return "garage + parking";
  if (row.hasGarage) return "garage";
  if (row.hasParking) return "parking";
  return row.parking ?? null;
}

function formatAvailabilityLabel(row: {
  availabilityStatus: string | null;
  availabilityDate: Date | null;
  availability?: string | null;
}) {
  if (!row.availabilityStatus) return row.availability ?? null;
  if (row.availabilityStatus === "availableNow") return "available immediately";
  if (row.availabilityStatus === "availableFromDate") {
    const date = row.availabilityDate ? row.availabilityDate.toISOString().slice(0, 10) : null;
    return date ? `from ${date}` : "available from date";
  }
  return null;
}

function toListingCardDto(row: Awaited<ReturnType<typeof findListingCards>>[number]): ListingCardDto {
  const cover = row.photos[0] ?? null;

  return {
    id: row.id,
    url: `/listings/${row.id}`,
    title: row.title,
    transactionType: row.transactionType,
    propertyType: row.propertyType,
    propertySubtype: row.propertySubtype,
    price: {
      amount: row.priceAmount,
      currency: row.currency,
      period: row.pricePeriod,
      perSqm: row.pricePerSqm
    },
    area: row.area,
    rooms: row.rooms,
    heating: row.heating,
    location: {
      primary: row.locationPrimary,
      secondary: row.locationSecondary
    },
    registrationStatus: row.registrationStatus,
    furnishing: row.furnishing,
    parking: formatParkingLabel(row),
    availability: formatAvailabilityLabel(row),
    imageUrl: cover?.url ?? null,
    imageAlt: cover?.alt ?? null,
    isPromoted: row.isPromoted,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt
  };
}

export async function getListingCards(ctx: TRPCContext, input: z.infer<typeof listingsListInputSchema>) {
  const rows = await findListingCards(ctx.prisma, input.limit);

  return rows.map((row) => toListingCardDto(row));
}

export const listingByIdInputSchema = z.object({
  id: z.string().min(1)
});

export type ListingDetailDto = {
  id: string;
  status: string;
  transactionType: string;
  propertyType: string;
  propertySubtype: string | null;
  title: string;
  description: string | null;
  price: {
    amount: number;
    currency: string;
    pricePerSqm: number | null;
    negotiable: boolean;
    period: "monthly" | "daily" | null;
  };
  location: {
    city: string;
    municipality: string | null;
    neighborhood: string | null;
    street: string | null;
    fullAddress: string | null;
    latitude: number | null;
    longitude: number | null;
    displayPrecision: string;
    primary: string;
    secondary: string | null;
  };
  details: {
    area: number | null;
    rooms: string | null;
    heating: string | null;
    furnishing: string | null;
    parking: string | null;
  };
  legal: {
    registrationStatus: string | null;
  };
  media: {
    coverImageUrl: string | null;
    photos: Array<{ url: string; alt: string | null; order: number }>;
  };
  publishedAt: Date | null;
  updatedAt: Date | null;
};

export async function getListingDetail(ctx: TRPCContext, input: z.infer<typeof listingByIdInputSchema>) {
  const row = await findListingById(ctx.prisma, input.id);
  if (!row) {
    throw new TRPCError({ code: "NOT_FOUND", message: "Listing not found" });
  }

  const cover = row.photos[0] ?? null;

  return {
    id: row.id,
    status: row.status,
    transactionType: row.transactionType,
    propertyType: row.propertyType,
    propertySubtype: row.propertySubtype,
    title: row.title,
    description: row.description,
    price: {
      amount: row.priceAmount,
      currency: row.currency,
      pricePerSqm: row.pricePerSqm,
      negotiable: row.isNegotiable,
      period: row.pricePeriod
    },
    location: {
      city: row.city,
      municipality: row.municipality,
      neighborhood: row.neighborhood,
      street: row.street,
      fullAddress: row.fullAddress,
      latitude: row.latitude,
      longitude: row.longitude,
      displayPrecision: row.displayPrecision,
      primary: row.locationPrimary,
      secondary: row.locationSecondary
    },
    details: {
      area: row.area,
      rooms: row.rooms,
      heating: row.heating,
      furnishing: row.furnishing,
      parking: formatParkingLabel(row)
    },
    legal: {
      registrationStatus: row.registrationStatus
    },
    media: {
      coverImageUrl: cover?.url ?? null,
      photos: row.photos
    },
    publishedAt: row.publishedAt,
    updatedAt: row.updatedAt
  } satisfies ListingDetailDto;
}

export const similarListingsInputSchema = z
  .object({
    id: z.string().min(1),
    limit: z.number().int().min(1).max(12).optional()
  })
  .transform((value) => ({ id: value.id, limit: value.limit ?? 6 }));

function absDiff(a: number, b: number) {
  return Math.abs(a - b);
}

export async function getSimilarListingCards(
  ctx: TRPCContext,
  input: z.infer<typeof similarListingsInputSchema>
): Promise<ListingCardDto[]> {
  const listing = await findListingById(ctx.prisma, input.id);
  if (!listing) {
    throw new TRPCError({ code: "NOT_FOUND", message: "Listing not found" });
  }

  const candidateLimit = Math.max(24, input.limit * 8);
  const primaryStatuses: ListingStatus[] = [ListingStatus.active];
  const fallbackStatuses: ListingStatus[] = [
    ListingStatus.active,
    ListingStatus.reserved,
    ListingStatus.expired,
    ListingStatus.sold,
    ListingStatus.rented
  ];

  const baseCriteria = {
    listingId: listing.id,
    transactionType: listing.transactionType,
    propertyType: listing.propertyType,
    city: listing.city,
    neighborhood: listing.neighborhood,
    locationPrimary: listing.locationPrimary
  };

  const candidates = await findSimilarListingCardCandidates(ctx.prisma, {
    ...baseCriteria,
    statuses: primaryStatuses,
    limit: candidateLimit
  });

  if (candidates.length < input.limit) {
    const fallback = await findSimilarListingCardCandidates(ctx.prisma, {
      ...baseCriteria,
      statuses: fallbackStatuses,
      limit: candidateLimit
    });
    const seen = new Set(candidates.map((row) => row.id));
    for (const row of fallback) {
      if (!seen.has(row.id)) candidates.push(row);
    }
  }

  const targetPrice = listing.priceAmount;
  const targetArea = listing.area;

  candidates.sort((a, b) => {
    const aNeighborhoodMatch = listing.neighborhood && a.neighborhood === listing.neighborhood ? 1 : 0;
    const bNeighborhoodMatch = listing.neighborhood && b.neighborhood === listing.neighborhood ? 1 : 0;
    if (aNeighborhoodMatch !== bNeighborhoodMatch) return bNeighborhoodMatch - aNeighborhoodMatch;

    const aPriceDelta = absDiff(a.priceAmount, targetPrice);
    const bPriceDelta = absDiff(b.priceAmount, targetPrice);
    if (aPriceDelta !== bPriceDelta) return aPriceDelta - bPriceDelta;

    const aAreaDelta =
      typeof targetArea === "number" && typeof a.area === "number" ? absDiff(a.area, targetArea) : Number.POSITIVE_INFINITY;
    const bAreaDelta =
      typeof targetArea === "number" && typeof b.area === "number" ? absDiff(b.area, targetArea) : Number.POSITIVE_INFINITY;
    if (aAreaDelta !== bAreaDelta) return aAreaDelta - bAreaDelta;

    if (a.isPromoted !== b.isPromoted) return a.isPromoted ? -1 : 1;

    if (a.createdAt.getTime() !== b.createdAt.getTime()) return b.createdAt.getTime() - a.createdAt.getTime();
    return a.id.localeCompare(b.id);
  });

  return candidates.slice(0, input.limit).map((row) => toListingCardDto(row));
}
