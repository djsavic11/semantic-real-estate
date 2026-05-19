-- CreateEnum
CREATE TYPE "ListingStatus" AS ENUM ('active', 'reserved', 'sold', 'rented', 'expired', 'hidden');

-- CreateEnum
CREATE TYPE "TransactionType" AS ENUM ('sale', 'rent');

-- CreateEnum
CREATE TYPE "PricePeriod" AS ENUM ('monthly', 'daily');

-- CreateEnum
CREATE TYPE "LocationPrecision" AS ENUM ('exact', 'approximate', 'hidden');

-- CreateEnum
CREATE TYPE "RegistrationStatus" AS ENUM ('registered', 'not_registered', 'in_progress');

-- CreateEnum
CREATE TYPE "PropertyType" AS ENUM ('apartment', 'house', 'commercial', 'land', 'other');

-- CreateTable
CREATE TABLE "Listing" (
    "id" TEXT NOT NULL,
    "status" "ListingStatus" NOT NULL DEFAULT 'active',
    "transactionType" "TransactionType" NOT NULL,
    "propertyType" "PropertyType" NOT NULL,
    "propertySubtype" TEXT,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "priceAmount" INTEGER NOT NULL,
    "currency" TEXT NOT NULL,
    "pricePeriod" "PricePeriod",
    "pricePerSqm" INTEGER,
    "isNegotiable" BOOLEAN NOT NULL DEFAULT false,
    "area" INTEGER,
    "rooms" TEXT,
    "heating" TEXT,
    "furnishing" TEXT,
    "parking" TEXT,
    "availability" TEXT,
    "registrationStatus" "RegistrationStatus",
    "isPromoted" BOOLEAN NOT NULL DEFAULT false,
    "publishedAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3),
    "locationPrimary" TEXT NOT NULL,
    "locationSecondary" TEXT,
    "city" TEXT NOT NULL,
    "municipality" TEXT,
    "neighborhood" TEXT,
    "street" TEXT,
    "fullAddress" TEXT,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "displayPrecision" "LocationPrecision" NOT NULL DEFAULT 'approximate',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "rowUpdatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Listing_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ListingPhoto" (
    "id" TEXT NOT NULL,
    "listingId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "alt" TEXT,
    "order" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ListingPhoto_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ListingPhoto_listingId_idx" ON "ListingPhoto"("listingId");

-- CreateIndex
CREATE UNIQUE INDEX "ListingPhoto_listingId_order_key" ON "ListingPhoto"("listingId", "order");

-- AddForeignKey
ALTER TABLE "ListingPhoto" ADD CONSTRAINT "ListingPhoto_listingId_fkey" FOREIGN KEY ("listingId") REFERENCES "Listing"("id") ON DELETE CASCADE ON UPDATE CASCADE;
