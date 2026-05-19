import type { PrismaClient } from "@prisma/client";

export type ListingCardDbRow = {
  id: string;
  title: string;
  transactionType: "sale" | "rent";
  propertyType: string;
  propertySubtype: string | null;
  priceAmount: number;
  currency: string;
  pricePeriod: "monthly" | "daily" | null;
  pricePerSqm: number | null;
  area: number | null;
  rooms: string | null;
  heating: string | null;
  locationPrimary: string;
  locationSecondary: string | null;
  registrationStatus: string | null;
  furnishing: string | null;
  parking: string | null;
  availability: string | null;
  isPromoted: boolean;
  createdAt: Date;
  updatedAt: Date | null;
  photos: Array<{ url: string; alt: string | null }>;
};

export async function findListingCards(prisma: PrismaClient, limit: number) {
  return prisma.listing.findMany({
    take: limit,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      transactionType: true,
      propertyType: true,
      propertySubtype: true,
      priceAmount: true,
      currency: true,
      pricePeriod: true,
      pricePerSqm: true,
      area: true,
      rooms: true,
      heating: true,
      locationPrimary: true,
      locationSecondary: true,
      registrationStatus: true,
      furnishing: true,
      parking: true,
      availability: true,
      isPromoted: true,
      createdAt: true,
      updatedAt: true,
      photos: {
        orderBy: { order: "asc" },
        take: 1,
        select: { url: true, alt: true }
      }
    }
  });
}

export async function findListingById(prisma: PrismaClient, id: string) {
  return prisma.listing.findUnique({
    where: { id },
    include: {
      photos: {
        orderBy: { order: "asc" },
        select: { url: true, alt: true, order: true }
      }
    }
  });
}

