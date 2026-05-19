import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { findListingById, findListingCards } from "@/server/repositories/listingsRepository";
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

export async function getListingCards(ctx: TRPCContext, input: z.infer<typeof listingsListInputSchema>) {
  const rows = await findListingCards(ctx.prisma, input.limit);

  return rows.map((row) => {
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
      parking: row.parking,
      availability: row.availability,
      imageUrl: cover?.url ?? null,
      imageAlt: cover?.alt ?? null,
      isPromoted: row.isPromoted,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt
    } satisfies ListingCardDto;
  });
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
      parking: row.parking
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
