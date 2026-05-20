-- CreateEnum
CREATE TYPE "FurnishingType" AS ENUM ('empty', 'semiFurnished', 'furnished', 'unknown');

-- CreateEnum
CREATE TYPE "AvailabilityStatus" AS ENUM ('availableNow', 'availableFromDate', 'unknown');

-- CreateEnum
CREATE TYPE "AdvertiserType" AS ENUM ('agency', 'owner', 'investor');

-- CreateEnum
CREATE TYPE "HeatingType" AS ENUM ('central', 'gas', 'electric', 'floor', 'district', 'other', 'unknown');

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "PropertyType" ADD VALUE 'office';
ALTER TYPE "PropertyType" ADD VALUE 'garageParking';

-- AlterEnum
ALTER TYPE "RegistrationStatus" ADD VALUE 'unknown';

-- AlterTable
ALTER TABLE "Listing" ADD COLUMN     "advertiserType" "AdvertiserType",
ADD COLUMN     "availabilityDate" TIMESTAMP(3),
ADD COLUMN     "availabilityStatus" "AvailabilityStatus",
ADD COLUMN     "hasFloorPlan" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "hasGarage" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "hasParking" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "hasVideo" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "hasVirtualTour" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "parkingIncluded" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "parkingPrice" INTEGER;
