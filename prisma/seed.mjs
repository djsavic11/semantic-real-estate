import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function isoDate(dateString) {
  // Use stable timestamps so demo behavior is repeatable.
  return new Date(`${dateString}T12:00:00.000Z`);
}

function photoSet(listingId, count) {
  const poolSize = 12;

  function hashString(input) {
    let hash = 0;
    for (let i = 0; i < input.length; i += 1) {
      hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
    }
    return hash;
  }

  function pickImageIndex(seed) {
    return (hashString(seed) % poolSize) + 1;
  }

  return Array.from({ length: count }, (_, idx) => {
    const imageIdx = pickImageIndex(`${listingId}:${idx}`);
    const file = String(imageIdx).padStart(2, "0");
	return {
      url: `/seed-real/seed-${file}.png`,
      alt: `Photo ${idx + 1}`,
      order: idx
    };
  });
}

function computePricePerSqm({ transactionType, priceAmount, area, pricePerSqm }) {
  if (transactionType !== "sale") return null;
  if (typeof pricePerSqm === "number") return pricePerSqm;
  if (!area) return null;
  return Math.max(1, Math.round(priceAmount / area));
}

function listing(input) {
  const pricePerSqm = computePricePerSqm(input);

  return {
    id: input.id,
    status: input.status ?? "active",

    transactionType: input.transactionType,
    propertyType: input.propertyType,
    propertySubtype: input.propertySubtype ?? null,

    title: input.title,
    description: input.description ?? null,

    priceAmount: input.priceAmount,
    currency: input.currency ?? "EUR",
    pricePeriod: input.pricePeriod ?? null,
    pricePerSqm,
    isNegotiable: Boolean(input.isNegotiable),

    area: input.area ?? null,
    rooms: input.rooms ?? null,
    heating: input.heating ?? null,
    furnishing: input.furnishing ?? null,
    availabilityStatus: input.availabilityStatus ?? null,
    availabilityDate: input.availabilityDate ? isoDate(input.availabilityDate) : null,

    hasParking: Boolean(input.hasParking),
    hasGarage: Boolean(input.hasGarage),
    parkingIncluded: Boolean(input.parkingIncluded),
    parkingPrice: input.parkingPrice ?? null,

    registrationStatus: input.registrationStatus ?? null,

    advertiserType: input.advertiserType ?? null,
    hasVideo: Boolean(input.hasVideo),
    hasVirtualTour: Boolean(input.hasVirtualTour),
    hasFloorPlan: Boolean(input.hasFloorPlan),

    isPromoted: Boolean(input.isPromoted),

    publishedAt: input.publishedAt ? isoDate(input.publishedAt) : null,
    updatedAt: input.updatedAt ? isoDate(input.updatedAt) : null,

    locationPrimary: input.locationPrimary,
    locationSecondary: input.locationSecondary ?? null,

    city: input.city,
    municipality: input.municipality ?? null,
    neighborhood: input.neighborhood ?? null,
    street: input.street ?? null,
    fullAddress: input.fullAddress ?? null,

    latitude: input.latitude ?? null,
    longitude: input.longitude ?? null,
    displayPrecision: input.displayPrecision ?? "approximate",

    photos: input.photoCount
      ? { create: photoSet(input.id, input.photoCount) }
      : undefined
  };
}

async function main() {
  const listings = [
    // Novi Sad (sale)
    listing({
      id: "property_001",
      transactionType: "sale",
      propertyType: "apartment",
      propertySubtype: "Three-room apartment",
      title: "Bulevar Evrope, three-room apartment",
      description: "Bright, modern, close to parks. Quiet street.",
      priceAmount: 195000,
      area: 70,
      rooms: "3.0",
      heating: "gas",
      furnishing: "semiFurnished",
      registrationStatus: "registered",
      isPromoted: true,
      advertiserType: "agency",
      hasVideo: true,
      hasFloorPlan: true,
      publishedAt: "2026-05-01",
      updatedAt: "2026-05-10",
      locationPrimary: "Bulevar Evrope",
      locationSecondary: "Gradske lokacije, Novi Sad",
      city: "Novi Sad",
      municipality: "Gradske lokacije",
      neighborhood: "Bulevar Evrope",
      street: "Bulevar Evrope",
      latitude: 45.2671,
      longitude: 19.8335,
      displayPrecision: "approximate",
      hasGarage: true,
      parkingIncluded: true,
      photoCount: 4
    }),
    listing({
      id: "property_002",
      transactionType: "sale",
      propertyType: "apartment",
      propertySubtype: "Studio",
      title: "Limanski park area, studio",
      priceAmount: 69000,
      area: 27,
      rooms: "1.0",
      heating: "central",
      furnishing: "furnished",
      registrationStatus: "in_progress",
      advertiserType: "owner",
      publishedAt: "2026-04-11",
      locationPrimary: "Liman",
      locationSecondary: "Novi Sad",
      city: "Novi Sad",
      neighborhood: "Liman",
      hasParking: true,
      photoCount: 2
    }),
    listing({
      id: "property_003",
      transactionType: "sale",
      propertyType: "house",
      propertySubtype: "Family house",
      title: "Veternik, family house with yard",
      priceAmount: 225000,
      area: 160,
      rooms: "5",
      heating: "gas",
      furnishing: "empty",
      hasGarage: true,
      registrationStatus: "registered",
      advertiserType: "owner",
      locationPrimary: "Veternik",
      locationSecondary: "Novi Sad area",
      city: "Novi Sad",
      municipality: "Novi Sad",
      photoCount: 5
    }),
    // Belgrade (rent)
    listing({
      id: "property_004",
      transactionType: "rent",
      propertyType: "apartment",
      propertySubtype: "Two-bedroom apartment",
      title: "Vracar, two-bedroom near Kalemegdan",
      priceAmount: 1200,
      pricePeriod: "monthly",
      area: 58,
      rooms: "2.5",
      heating: "central",
      furnishing: "furnished",
      hasParking: true,
      availabilityStatus: "availableNow",
      locationPrimary: "Vracar",
      locationSecondary: "Belgrade",
      city: "Belgrade",
      neighborhood: "Vracar",
      advertiserType: "agency",
      photoCount: 3
    }),
    listing({
      id: "property_005",
      status: "rented",
      transactionType: "rent",
      propertyType: "apartment",
      title: "Dorcol, compact one-bedroom",
      priceAmount: 750,
      pricePeriod: "monthly",
      rooms: "2.0",
      furnishing: "furnished",
      availabilityStatus: "availableFromDate",
      availabilityDate: "2026-06-01",
      locationPrimary: "Dorcol",
      locationSecondary: "Belgrade",
      city: "Belgrade",
      advertiserType: "agency",
      photoCount: 0 // no images fallback
    }),
    listing({
      id: "property_006",
      status: "reserved",
      transactionType: "sale",
      propertyType: "apartment",
      title: "New building, three-bedroom, Zemun",
      priceAmount: 245000,
      area: 82,
      rooms: "3.5",
      heating: "floor",
      furnishing: "empty",
      registrationStatus: "not_registered",
      advertiserType: "investor",
      hasVirtualTour: true,
      locationPrimary: "Zemun",
      locationSecondary: "Belgrade",
      city: "Belgrade",
      hasGarage: true,
      hasParking: true,
      parkingPrice: 15000,
      photoCount: 4
    }),
    // Mixed property types and statuses
    listing({
      id: "property_007",
      status: "sold",
      transactionType: "sale",
      propertyType: "land",
      title: "Plot near city ring road",
      priceAmount: 88000,
      currency: "EUR",
      locationPrimary: "Outskirts",
      locationSecondary: "Novi Sad",
      city: "Novi Sad",
      advertiserType: "owner",
      photoCount: 1
    }),
    listing({
      id: "property_008",
      status: "expired",
      transactionType: "rent",
      propertyType: "office",
      title: "Office space, city center",
      priceAmount: 2400,
      pricePeriod: "monthly",
      area: 120,
      rooms: "open space",
      heating: null,
      locationPrimary: "City Center",
      locationSecondary: "Belgrade",
      city: "Belgrade",
      advertiserType: "agency",
      hasVideo: true,
      photoCount: 2
    }),
    listing({
      id: "property_009",
      status: "hidden",
      transactionType: "sale",
      propertyType: "house",
      title: "Renovation project, countryside",
      priceAmount: 32000,
      area: 90,
      rooms: "4",
      heating: null,
      registrationStatus: null,
      locationPrimary: "Countryside",
      locationSecondary: "Vojvodina",
      city: "Novi Sad",
      advertiserType: "owner",
      photoCount: 0
    })
  ];

  // Expand to 36 listings with deterministic variants.
  const base = listings.slice();
  const cities = [
    { city: "Novi Sad", secondary: "Novi Sad" },
    { city: "Belgrade", secondary: "Belgrade" }
  ];
  const transactionTypes = ["sale", "rent"];
  const propertyTypes = ["apartment", "house", "office", "land", "garageParking"];

  for (let i = 10; i <= 36; i += 1) {
    const id = `property_${String(i).padStart(3, "0")}`;
    const cityInfo = cities[i % cities.length];
    const transactionType = transactionTypes[i % transactionTypes.length];
    const propertyType = propertyTypes[i % propertyTypes.length];
    const isSale = transactionType === "sale";
    const area = isSale ? 35 + (i % 7) * 10 : 28 + (i % 5) * 8;
    const priceAmount = isSale ? 65000 + i * 7500 : 450 + i * 35;
    const status = i % 13 === 0 ? "expired" : i % 11 === 0 ? "reserved" : "active";

    base.push(
      listing({
        id,
        status,
        transactionType,
        propertyType,
        propertySubtype: propertyType === "apartment" ? "Apartment" : null,
        title: `${cityInfo.city} listing ${i}`,
        description: i % 4 === 0 ? "Near public transport. Good natural light." : null,
        priceAmount,
        pricePeriod: isSale ? null : "monthly",
        area: i % 6 === 0 ? null : area, // some missing area fallback
        rooms: propertyType === "land" ? null : String(1 + (i % 5)),
        heating: i % 5 === 0 ? null : "central",
        furnishing:
          transactionType === "rent" ? (i % 3 === 0 ? "furnished" : "empty") : null,
        hasGarage: i % 4 === 0,
        hasParking: i % 4 === 0 ? true : i % 6 === 0,
        parkingIncluded: i % 12 === 0,
        parkingPrice: i % 14 === 0 ? 12000 + i * 100 : null,
        availabilityStatus:
          transactionType === "rent" ? (i % 7 === 0 ? "availableNow" : null) : null,
        availabilityDate:
          transactionType === "rent" && i % 9 === 0 ? "2026-06-01" : null,
        registrationStatus: isSale ? (i % 3 === 0 ? "registered" : "unknown") : null,
        advertiserType: i % 3 === 0 ? "agency" : i % 3 === 1 ? "owner" : "investor",
        hasVideo: i % 10 === 0,
        hasVirtualTour: i % 11 === 0,
        hasFloorPlan: i % 8 === 0,
        isPromoted: i % 9 === 0,
        publishedAt: "2026-03-15",
        updatedAt: "2026-04-20",
        locationPrimary: i % 2 === 0 ? "City Center" : "Residential area",
        locationSecondary: cityInfo.secondary,
        city: cityInfo.city,
        neighborhood: i % 2 === 0 ? "Center" : null,
        latitude:
          i % 8 === 0 ? null : cityInfo.city === "Belgrade" ? 44.7866 : 45.2671,
        longitude:
          i % 8 === 0 ? null : cityInfo.city === "Belgrade" ? 20.4489 : 19.8335,
        displayPrecision: i % 8 === 0 ? "hidden" : "approximate",
        photoCount: i % 7 === 0 ? 0 : 1 + (i % 4)
      })
    );
  }

  await prisma.listingPhoto.deleteMany();
  await prisma.listing.deleteMany();

  for (const data of base) {
    await prisma.listing.create({ data });
  }

  const listingCount = await prisma.listing.count();
  const photoCount = await prisma.listingPhoto.count();

  console.log(`Seeded ${listingCount} listings and ${photoCount} photos.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
