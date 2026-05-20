import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { ListingStatus, type Prisma } from "@prisma/client";

import {
  countListings,
  findListingById,
  findListingCards,
  findSimilarListingCardCandidates,
  searchListingCards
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

const sortBySchema = z.enum([
  "recommended",
  "newest",
  "priceAsc",
  "priceDesc",
  "areaAsc",
  "areaDesc",
  "pricePerSqmAsc",
  "pricePerSqmDesc"
]);

const locationInputSchema = z.object({
  city: z.string().min(1),
  area: z.string().min(1).optional().nullable(),
  neighborhood: z.string().min(1).optional().nullable(),
  street: z.string().min(1).optional().nullable()
});

export const listingsSearchInputSchema = z
  .object({
    transactionType: z.enum(["sale", "rent"]).optional(),
    propertyType: z.enum(["apartment", "house", "office", "land", "garageParking"]).optional(),
    locations: z.array(locationInputSchema).optional(),
    price: z
      .object({
        min: z.number().int().min(0).optional(),
        max: z.number().int().min(0).optional(),
        currency: z.string().min(1).optional()
      })
      .optional(),
    rent: z
      .object({
        min: z.number().int().min(0).optional(),
        max: z.number().int().min(0).optional(),
        period: z.enum(["monthly", "daily"]).optional()
      })
      .optional(),
    area: z
      .object({
        min: z.number().int().min(0).optional(),
        max: z.number().int().min(0).optional()
      })
      .optional(),
    rooms: z.array(z.string().min(1)).optional(),
    registrationStatus: z.enum(["registered", "notRegistered", "inProcess", "unknown"]).optional(),
    furnishing: z.enum(["empty", "semiFurnished", "furnished", "unknown"]).optional(),
    heating: z.array(z.enum(["central", "gas", "electric", "floor", "district", "other", "unknown"])).optional(),
    parking: z
      .object({
        hasParking: z.boolean().optional(),
        hasGarage: z.boolean().optional(),
        includedInPrice: z.boolean().optional(),
        priceMax: z.number().int().min(0).optional()
      })
      .optional(),
    availability: z
      .object({
        status: z.enum(["availableNow", "availableFromDate", "unknown"]).optional(),
        availableFrom: z.coerce.date().optional()
      })
      .optional(),
    advertiserType: z.array(z.enum(["agency", "owner", "investor"])).optional(),
    media: z
      .object({
        hasPhotos: z.boolean().optional(),
        hasVideo: z.boolean().optional(),
        hasVirtualTour: z.boolean().optional(),
        hasFloorPlan: z.boolean().optional()
      })
      .optional(),
    sortBy: sortBySchema.optional(),
    limit: z.number().int().min(1).max(100).optional()
  })
  .transform((value) => ({ ...value, sortBy: value.sortBy ?? "recommended", limit: value.limit ?? 30 }));

function mapRegistrationStatus(value: z.infer<typeof listingsSearchInputSchema>["registrationStatus"]) {
  if (!value) return null;
  if (value === "registered") return "registered";
  if (value === "notRegistered") return "not_registered";
  if (value === "inProcess") return "in_progress";
  return "unknown";
}

function mapRooms(values: string[] | undefined) {
  if (!values?.length) return null;
  const expanded = new Set<string>();

  for (const raw of values) {
    if (raw === "studio") {
      expanded.add("0");
      expanded.add("0.5");
      continue;
    }

    if (raw === "4+") {
      expanded.add("4");
      expanded.add("4.0");
      expanded.add("4.5");
      expanded.add("5");
      expanded.add("5.0");
      continue;
    }

    expanded.add(raw);
  }

  return [...expanded];
}

function buildListingWhere(input: z.infer<typeof listingsSearchInputSchema>): Prisma.ListingWhereInput {
  const and: Prisma.ListingWhereInput[] = [];

  if (input.transactionType) {
    and.push({ transactionType: input.transactionType });
  }

  if (input.propertyType) {
    and.push({ propertyType: input.propertyType });
  }

  if (input.locations?.length) {
    const ors = input.locations.map((loc) => ({
      city: loc.city,
      ...(loc.area ? { municipality: loc.area } : {}),
      ...(loc.neighborhood ? { neighborhood: loc.neighborhood } : {}),
      ...(loc.street ? { street: loc.street } : {})
    }));
    and.push({ OR: ors });
  }

  const salePrice = input.price;
  const rentPrice = input.rent;

  let hasSalePriceFilter = false;
  if (salePrice) {
    hasSalePriceFilter =
      typeof salePrice.min === "number" ||
      typeof salePrice.max === "number" ||
      Boolean(salePrice.currency);
  }

  let hasRentPriceFilter = false;
  if (rentPrice) {
    hasRentPriceFilter =
      typeof rentPrice.min === "number" ||
      typeof rentPrice.max === "number" ||
      Boolean(rentPrice.period);
  }

  if (hasSalePriceFilter && !input.transactionType) and.push({ transactionType: "sale" });
  if (hasRentPriceFilter && !input.transactionType) and.push({ transactionType: "rent" });

  if (input.transactionType !== "rent" && salePrice) {
    if (typeof salePrice.min === "number") and.push({ priceAmount: { gte: salePrice.min } });
    if (typeof salePrice.max === "number") and.push({ priceAmount: { lte: salePrice.max } });
    if (salePrice.currency) and.push({ currency: salePrice.currency });
  }

  if (input.transactionType !== "sale" && rentPrice) {
    if (typeof rentPrice.min === "number") and.push({ priceAmount: { gte: rentPrice.min } });
    if (typeof rentPrice.max === "number") and.push({ priceAmount: { lte: rentPrice.max } });
    if (rentPrice.period) and.push({ pricePeriod: rentPrice.period });
  }

  if (input.area) {
    if (typeof input.area.min === "number") and.push({ area: { gte: input.area.min } });
    if (typeof input.area.max === "number") and.push({ area: { lte: input.area.max } });
  }

  const rooms = mapRooms(input.rooms);
  if (rooms) and.push({ rooms: { in: rooms } });

  const registration = mapRegistrationStatus(input.registrationStatus);
  if (registration) and.push({ registrationStatus: registration });

  if (input.furnishing) and.push({ furnishing: input.furnishing });

  if (input.heating?.length) and.push({ heating: { in: input.heating } });

  if (input.parking) {
    if (typeof input.parking.hasParking === "boolean") and.push({ hasParking: input.parking.hasParking });
    if (typeof input.parking.hasGarage === "boolean") and.push({ hasGarage: input.parking.hasGarage });
    if (typeof input.parking.includedInPrice === "boolean")
      and.push({ parkingIncluded: input.parking.includedInPrice });
    if (typeof input.parking.priceMax === "number") and.push({ parkingPrice: { lte: input.parking.priceMax } });
  }

  if (input.availability) {
    if (input.availability.status) and.push({ availabilityStatus: input.availability.status });
    if (input.availability.availableFrom) and.push({ availabilityDate: { lte: input.availability.availableFrom } });
  }

  if (input.advertiserType?.length) and.push({ advertiserType: { in: input.advertiserType } });

  if (input.media) {
    if (typeof input.media.hasVideo === "boolean") and.push({ hasVideo: input.media.hasVideo });
    if (typeof input.media.hasVirtualTour === "boolean") and.push({ hasVirtualTour: input.media.hasVirtualTour });
    if (typeof input.media.hasFloorPlan === "boolean") and.push({ hasFloorPlan: input.media.hasFloorPlan });
    if (typeof input.media.hasPhotos === "boolean")
      and.push(input.media.hasPhotos ? { photos: { some: {} } } : { photos: { none: {} } });
  }

  return and.length ? { AND: and } : {};
}

function buildListingOrderBy(
  sortBy: z.infer<typeof listingsSearchInputSchema>["sortBy"]
): Prisma.ListingOrderByWithRelationInput[] {
  switch (sortBy) {
    case "newest":
      return [{ createdAt: "desc" as const }];
    case "priceAsc":
      return [{ priceAmount: "asc" as const }];
    case "priceDesc":
      return [{ priceAmount: "desc" as const }];
    case "areaAsc":
      return [{ area: "asc" as const }];
    case "areaDesc":
      return [{ area: "desc" as const }];
    case "pricePerSqmAsc":
      return [{ pricePerSqm: "asc" as const }];
    case "pricePerSqmDesc":
      return [{ pricePerSqm: "desc" as const }];
    case "recommended":
    default:
      return [{ isPromoted: "desc" as const }, { createdAt: "desc" as const }];
  }
}

export async function preCountListings(ctx: TRPCContext, input: z.infer<typeof listingsSearchInputSchema>) {
  const where = buildListingWhere(input);
  return countListings(ctx.prisma, where);
}

export async function searchListings(ctx: TRPCContext, input: z.infer<typeof listingsSearchInputSchema>) {
  const where = buildListingWhere(input);
  const orderBy = buildListingOrderBy(input.sortBy);
  const rows = await searchListingCards(ctx.prisma, { where, orderBy, limit: input.limit });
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
