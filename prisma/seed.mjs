import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const NOVI_SAD_LOCATIONS = [
  {
    city: "Novi Sad",
    municipality: "Gradske lokacije",
    neighborhood: "Bulevar Evrope",
    street: "Bulevar Evrope",
    locationPrimary: "Bulevar Evrope",
    locationSecondary: "Gradske lokacije, Novi Sad",
    latitude: 45.2671,
    longitude: 19.8335
  },
  {
    city: "Novi Sad",
    municipality: "Gradske lokacije",
    neighborhood: "Liman",
    street: "Narodnog fronta",
    locationPrimary: "Liman",
    locationSecondary: "Gradske lokacije, Novi Sad",
    latitude: 45.2448,
    longitude: 19.8424
  },
  {
    city: "Novi Sad",
    municipality: "Gradske lokacije",
    neighborhood: "Grbavica",
    street: "Brace Ribnikar",
    locationPrimary: "Grbavica",
    locationSecondary: "Gradske lokacije, Novi Sad",
    latitude: 45.2517,
    longitude: 19.8314
  },
  {
    city: "Novi Sad",
    municipality: "Gradske lokacije",
    neighborhood: "Telep",
    street: "Heroja Pinkija",
    locationPrimary: "Telep",
    locationSecondary: "Gradske lokacije, Novi Sad",
    latitude: 45.2391,
    longitude: 19.8073
  },
  {
    city: "Novi Sad",
    municipality: "Gradske lokacije",
    neighborhood: "Detelinara",
    street: "Rumenačka",
    locationPrimary: "Detelinara",
    locationSecondary: "Gradske lokacije, Novi Sad",
    latitude: 45.2719,
    longitude: 19.8153
  },
  {
    city: "Novi Sad",
    municipality: "Gradske lokacije",
    neighborhood: "Podbara",
    street: "Kosovska",
    locationPrimary: "Podbara",
    locationSecondary: "Gradske lokacije, Novi Sad",
    latitude: 45.2615,
    longitude: 19.8531
  },
  {
    city: "Novi Sad",
    municipality: "Novi Sad",
    neighborhood: "Sremska Kamenica",
    street: "Kamenicki put",
    locationPrimary: "Sremska Kamenica",
    locationSecondary: "Novi Sad area",
    latitude: 45.2202,
    longitude: 19.8493
  }
];

const BELGRADE_LOCATIONS = [
  {
    city: "Belgrade",
    municipality: "Vracar",
    neighborhood: "Vracar",
    street: "Makenzijeva",
    locationPrimary: "Vracar",
    locationSecondary: "Belgrade",
    latitude: 44.7988,
    longitude: 20.4746
  },
  {
    city: "Belgrade",
    municipality: "Stari Grad",
    neighborhood: "Dorcol",
    street: "Dunavska",
    locationPrimary: "Dorcol",
    locationSecondary: "Belgrade",
    latitude: 44.8271,
    longitude: 20.4655
  },
  {
    city: "Belgrade",
    municipality: "Zemun",
    neighborhood: "Zemun",
    street: "Prvomajska",
    locationPrimary: "Zemun",
    locationSecondary: "Belgrade",
    latitude: 44.8506,
    longitude: 20.4018
  },
  {
    city: "Belgrade",
    municipality: "Novi Beograd",
    neighborhood: "Novi Beograd",
    street: "Bulevar Zorana Djindjica",
    locationPrimary: "Novi Beograd",
    locationSecondary: "Belgrade",
    latitude: 44.8136,
    longitude: 20.4089
  },
  {
    city: "Belgrade",
    municipality: "Cukarica",
    neighborhood: "Banovo Brdo",
    street: "Pozeska",
    locationPrimary: "Banovo Brdo",
    locationSecondary: "Belgrade",
    latitude: 44.7795,
    longitude: 20.4178
  },
  {
    city: "Belgrade",
    municipality: "Vozdovac",
    neighborhood: "Vozdovac",
    street: "Vojvode Stepe",
    locationPrimary: "Vozdovac",
    locationSecondary: "Belgrade",
    latitude: 44.7728,
    longitude: 20.4761
  },
  {
    city: "Belgrade",
    municipality: "Zvezdara",
    neighborhood: "Mirijevo",
    street: "Mite Ruzica",
    locationPrimary: "Mirijevo",
    locationSecondary: "Belgrade",
    latitude: 44.8083,
    longitude: 20.5339
  },
  {
    city: "Belgrade",
    municipality: "Palilula",
    neighborhood: "Karaburma",
    street: "Marijane Gregoran",
    locationPrimary: "Karaburma",
    locationSecondary: "Belgrade",
    latitude: 44.8178,
    longitude: 20.5008
  }
];

const EDGE_LOCATIONS = [
  {
    city: "Novi Sad",
    municipality: "Novi Sad",
    neighborhood: "Ledinci",
    street: "Fruskogorska",
    locationPrimary: "Ledinci",
    locationSecondary: "Novi Sad area",
    latitude: 45.1928,
    longitude: 19.8041
  },
  {
    city: "Belgrade",
    municipality: "Surcin",
    neighborhood: "Surcin",
    street: "Vojvodjanska",
    locationPrimary: "Surcin",
    locationSecondary: "Belgrade outskirts",
    latitude: 44.7932,
    longitude: 20.2803
  },
  {
    city: "Novi Sad",
    municipality: "Novi Sad",
    neighborhood: "Veternik",
    street: "Novosadski put",
    locationPrimary: "Veternik",
    locationSecondary: "Novi Sad area",
    latitude: 45.2547,
    longitude: 19.7596
  },
  {
    city: "Belgrade",
    municipality: "Zemun",
    neighborhood: "Altina",
    street: "Dobanovacki put",
    locationPrimary: "Altina",
    locationSecondary: "Belgrade outskirts",
    latitude: 44.8672,
    longitude: 20.3584
  }
];

const ARCHETYPES = [
  {
    key: "quiet-family-sale-apartment",
    count: 28,
    cityGroup: "mixed",
    transactionType: "sale",
    propertyType: "apartment",
    subtypes: ["Two-bedroom apartment", "Three-room apartment", "Family apartment"],
    titleLabels: [
      "quiet family apartment near a park",
      "three-room apartment for family living",
      "courtyard-facing family apartment"
    ],
    leadPhrases: [
      "Calm micro-location with a family-friendly feel and little night traffic.",
      "Well-balanced apartment for buyers who want a quieter block and a practical family layout.",
      "A comfortable family option for people who care more about peace and daylight than flashy finishes."
    ],
    layoutPhrases: [
      "Living room and dining area are easy to organize, and one bedroom works well as a child's room.",
      "The floor plan gives clear separation between sleeping rooms and the daily living area.",
      "There is enough wall space for storage, a stroller corner, and a proper dining table."
    ],
    amenityPhrases: [
      "Park, playground, and an elementary school are all within a short walk.",
      "Daily errands, kindergarten, and green space are close enough to handle without a car.",
      "The block has nearby schools, grocery stores, and a route that stays pleasant on foot."
    ],
    tradeoffPhrases: [
      "Finishes are tidy but not luxury-grade, which keeps the total budget more realistic.",
      "The building is older than new-build stock, but the apartment feels more settled and livable.",
      "Storage is practical rather than oversized, so the layout matters more than raw square meters."
    ],
    priceBase: 118000,
    priceStep: 3400,
    priceJitter: [0, 1800, 3200],
    areaBase: 58,
    areaStep: 4,
    rooms: ["2.5", "3.0", "3.5"],
    heating: ["central", "gas"],
    furnishing: ["semiFurnished", "furnished"],
    registration: ["registered", "unknown"],
    advertiser: ["agency", "owner"],
    photoCounts: [4, 3, 4, 2, 0]
  },
  {
    key: "park-school-sale-apartment",
    count: 24,
    cityGroup: "mixed",
    transactionType: "sale",
    propertyType: "apartment",
    subtypes: ["Three-room apartment", "Two-bedroom apartment"],
    titleLabels: [
      "park-side apartment close to schools",
      "bright apartment near green space",
      "family apartment near school routes"
    ],
    leadPhrases: [
      "Good fit for buyers who want parks and school routines to be genuinely easy.",
      "Bright apartment that reads well for a family search focused on outdoor space and everyday convenience.",
      "A strong middle-ground choice for people who want a livable family setting without paying full luxury pricing."
    ],
    layoutPhrases: [
      "Two proper bedrooms and a living area make it easier to keep work, school, and downtime separate.",
      "The layout uses square rooms and avoids awkward corners, which helps family use over time.",
      "Bedrooms are practical rather than oversized, but the common area is easy to gather in."
    ],
    amenityPhrases: [
      "Large park, after-school activities, and a school route are all nearby.",
      "Playgrounds, sports fields, and everyday services are reachable without a long detour.",
      "Green space is the main advantage here, with schools and grocery stops close behind."
    ],
    tradeoffPhrases: [
      "Parking can be tight at peak hours, even though the block itself is pleasant.",
      "The building entrance is simple, but the location does most of the work.",
      "Kitchen and bathrooms may want cosmetic updates depending on the buyer's taste."
    ],
    priceBase: 124000,
    priceStep: 3600,
    priceJitter: [0, 2200, 3800],
    areaBase: 61,
    areaStep: 3,
    rooms: ["2.5", "3.0"],
    heating: ["central", "district"],
    furnishing: ["semiFurnished", "empty"],
    registration: ["registered", "unknown"],
    advertiser: ["agency", "owner"],
    photoCounts: [4, 3, 3, 1]
  },
  {
    key: "student-studio-rent-apartment",
    count: 20,
    cityGroup: "mixed",
    transactionType: "rent",
    propertyType: "apartment",
    subtypes: ["Studio", "One-bedroom apartment"],
    titleLabels: [
      "student studio near transport",
      "compact rental near faculty routes",
      "easy-to-maintain studio for students"
    ],
    leadPhrases: [
      "Compact rental aimed at students or first-time renters who want a simple commute.",
      "Practical small apartment for someone prioritizing transport, furnished basics, and low upkeep.",
      "A straightforward student-friendly choice when budget and commute matter more than extra rooms."
    ],
    layoutPhrases: [
      "Furnished with the essentials, including a desk corner and enough storage for day-to-day use.",
      "The sleeping area is compact, but the apartment is easy to maintain and ready for routine use.",
      "Best for one person who wants a predictable, low-friction setup."
    ],
    amenityPhrases: [
      "Bus lines, grocery stores, and common university routes are close by.",
      "Public transport access is strong, so the small footprint feels easier to accept.",
      "Daily essentials are nearby, which reduces the need for a car."
    ],
    tradeoffPhrases: [
      "This is a functional student layout, not a spacious long-term family option.",
      "The bathroom is modest, but the commute and ready-to-use furnishing do most of the value work.",
      "Street noise can be present depending on the exact unit position."
    ],
    priceBase: 340,
    priceStep: 18,
    priceJitter: [0, 25, 40],
    areaBase: 23,
    areaStep: 2,
    rooms: ["1.0", "1.5"],
    heating: ["central", "electric"],
    furnishing: ["furnished", "semiFurnished"],
    advertiser: ["owner", "agency"],
    photoCounts: [3, 2, 0, 2],
    rentAvailability: "mixed"
  },
  {
    key: "pet-friendly-rent-apartment",
    count: 18,
    cityGroup: "mixed",
    transactionType: "rent",
    propertyType: "apartment",
    subtypes: ["One-bedroom apartment", "Two-bedroom apartment"],
    titleLabels: [
      "pet-friendly rental with walking routes",
      "rental that works well for pet owners",
      "apartment with flexible owner policy for pets"
    ],
    leadPhrases: [
      "Owner is open to small pets, which immediately makes the search easier for renters with a dog or cat.",
      "A renter-friendly option where pet ownership is treated as normal rather than an exception.",
      "Useful choice for people balancing commute, pet routines, and a realistic monthly budget."
    ],
    layoutPhrases: [
      "Entry area and daily room are practical for pet gear and regular cleaning.",
      "The apartment is not huge, but the circulation is easy and the furnishing is durable.",
      "Good fit for one person or a couple that wants pet flexibility without moving far from the city."
    ],
    amenityPhrases: [
      "Nearby green routes make quick daily walks easier.",
      "Short outdoor loops and open space nearby help the apartment feel more forgiving for pet owners.",
      "The block supports routine walks better than dense center-only options."
    ],
    tradeoffPhrases: [
      "Some finishes are older, but that is partly why the owner is more flexible than average.",
      "Storage is enough for daily use, though not for very bulky equipment.",
      "Parking is not guaranteed, so the main advantage here is pet policy rather than extras."
    ],
    priceBase: 480,
    priceStep: 24,
    priceJitter: [0, 20, 45],
    areaBase: 36,
    areaStep: 3,
    rooms: ["1.5", "2.0", "2.5"],
    heating: ["central", "gas"],
    furnishing: ["furnished", "semiFurnished"],
    advertiser: ["owner", "agency"],
    photoCounts: [4, 3, 2, 0],
    rentAvailability: "mixed"
  },
  {
    key: "work-from-home-sale-apartment",
    count: 16,
    cityGroup: "mixed",
    transactionType: "sale",
    propertyType: "apartment",
    subtypes: ["Two-bedroom apartment", "Three-room apartment"],
    titleLabels: [
      "apartment with a real work-from-home room",
      "quiet layout for hybrid work",
      "home-office friendly apartment"
    ],
    leadPhrases: [
      "Good semantic match for buyers who care about a dedicated work-from-home corner.",
      "Balanced apartment for hybrid workers who want daylight, focus, and a proper living room.",
      "The value here is not just square meters but the way the layout separates work from rest."
    ],
    layoutPhrases: [
      "One room works naturally as an office or study without compromising the main bedroom.",
      "The plan supports video calls and daily work better than open-plan apartments of similar size.",
      "Kitchen and living space stay usable even when one room becomes a full-time office."
    ],
    amenityPhrases: [
      "Coffee shops, errands, and transport are close, so the apartment works for both home days and commute days.",
      "This location supports a hybrid rhythm without needing a long detour for daily basics.",
      "The block feels practical for people moving between quiet work hours and city errands."
    ],
    tradeoffPhrases: [
      "The office room is compact, but it is a true separate room rather than a hallway niche.",
      "Balcony size varies by unit, so the strength is layout logic rather than outdoor space.",
      "Decor is calm and clean rather than luxury-designed."
    ],
    priceBase: 134000,
    priceStep: 3900,
    priceJitter: [0, 2500, 4200],
    areaBase: 64,
    areaStep: 3,
    rooms: ["2.5", "3.0", "3.5"],
    heating: ["central", "gas"],
    furnishing: ["semiFurnished", "empty"],
    registration: ["registered", "unknown"],
    advertiser: ["agency", "owner"],
    photoCounts: [4, 3, 2, 0]
  },
  {
    key: "luxury-new-build-sale-apartment",
    count: 14,
    cityGroup: "mixed",
    transactionType: "sale",
    propertyType: "apartment",
    subtypes: ["Three-room apartment", "Penthouse apartment"],
    titleLabels: [
      "luxury new-build with garage",
      "high-spec apartment in a new building",
      "new-build apartment with premium finish"
    ],
    leadPhrases: [
      "Premium new-build stock for buyers who prioritize finish quality, garage, and a polished building standard.",
      "A luxury-leaning option where the building package matters almost as much as the apartment itself.",
      "Strong fit for queries around new-build, garage, elevator, and move-in-ready premium finish."
    ],
    layoutPhrases: [
      "Open living zone, modern bathrooms, and a cleaner separation between social and private rooms.",
      "The plan is generous and polished, with less compromise than value-focused stock.",
      "Storage, terrace use, and bedroom proportions feel more considered than average."
    ],
    amenityPhrases: [
      "Garage space, elevator access, and a newer building envelope add everyday comfort.",
      "New-build standards reduce immediate renovation needs and keep the move-in path straightforward.",
      "The building package is the main strength here, especially for buyers who want fewer post-purchase fixes."
    ],
    tradeoffPhrases: [
      "The premium is visible in the price, so this is more about comfort than bargain hunting.",
      "It is better suited to buyers seeking convenience and finish than maximum square meters per euro.",
      "Neighborhood life may feel more polished than lively depending on the micro-location."
    ],
    priceBase: 212000,
    priceStep: 6200,
    priceJitter: [0, 4000, 7800],
    areaBase: 78,
    areaStep: 4,
    rooms: ["3.0", "3.5", "4.0"],
    heating: ["floor", "central"],
    furnishing: ["empty", "semiFurnished"],
    registration: ["registered", "not_registered"],
    advertiser: ["agency", "investor"],
    photoCounts: [5, 4, 4, 3]
  },
  {
    key: "value-sale-apartment",
    count: 18,
    cityGroup: "mixed",
    transactionType: "sale",
    propertyType: "apartment",
    subtypes: ["One-bedroom apartment", "Two-bedroom apartment"],
    titleLabels: [
      "good-value apartment for the budget",
      "older apartment with strong price ratio",
      "practical buy with fair square-meter value"
    ],
    leadPhrases: [
      "Best for buyers who care about value and usable space more than glossy finishes.",
      "A sensible budget-oriented choice with room to improve over time.",
      "Good semantic match for searches around affordability, fair pricing, and everyday practicality."
    ],
    layoutPhrases: [
      "The rooms are easy to furnish, even if the building itself is older.",
      "Square layout and decent storage help it punch above its finish level.",
      "It feels more useful than impressive, which is exactly why the pricing can work."
    ],
    amenityPhrases: [
      "Daily services and transport are close enough to keep running costs reasonable.",
      "Location is practical and proven rather than fashionable, which helps the budget case.",
      "The block works well for errands and routine life without pushing the price into premium territory."
    ],
    tradeoffPhrases: [
      "Bathroom or kitchen refresh may be the next owner's first project.",
      "Common areas are plain, but the price-per-square-meter story is stronger than the cosmetics.",
      "This is a budget/value search result, not a turnkey luxury listing."
    ],
    priceBase: 69000,
    priceStep: 3100,
    priceJitter: [0, 1200, 2600],
    areaBase: 39,
    areaStep: 3,
    rooms: ["1.5", "2.0", "2.5"],
    heating: ["central", "gas", "district"],
    furnishing: ["empty", "semiFurnished", "furnished"],
    registration: ["registered", "unknown", "in_progress"],
    advertiser: ["owner", "agency"],
    photoCounts: [3, 2, 1, 0]
  },
  {
    key: "transport-rent-apartment",
    count: 14,
    cityGroup: "mixed",
    transactionType: "rent",
    propertyType: "apartment",
    subtypes: ["One-bedroom apartment", "Two-bedroom apartment"],
    titleLabels: [
      "rental with fast public transport access",
      "commuter-friendly apartment",
      "rental near major bus and tram lines"
    ],
    leadPhrases: [
      "Useful choice for renters who want short, predictable commutes.",
      "Transport convenience is the main selling point, which makes this a good fit for city-first routines.",
      "Strong semantic match for searches around commute, quick access, and daily practicality."
    ],
    layoutPhrases: [
      "The apartment is simple and livable, with enough room for regular work and sleep routines.",
      "The floor plan is straightforward and easy to use, even if it is not especially distinctive.",
      "Rooms are practical rather than oversized, which keeps rent under better control."
    ],
    amenityPhrases: [
      "Main bus or tram lines are close, along with grocery stops and late-hour essentials.",
      "Transport links reduce friction, especially for renters without a car.",
      "Daily movement is easier here than in quieter but less connected micro-locations."
    ],
    tradeoffPhrases: [
      "Street activity can be stronger here, so this is better for commute-focused renters than for people chasing total quiet.",
      "The advantage is speed and access, not a peaceful tucked-away block.",
      "Parking is secondary here; the main value is public transport convenience."
    ],
    priceBase: 510,
    priceStep: 26,
    priceJitter: [0, 20, 45],
    areaBase: 34,
    areaStep: 4,
    rooms: ["1.5", "2.0", "2.5"],
    heating: ["central", "district"],
    furnishing: ["furnished", "semiFurnished"],
    advertiser: ["agency", "owner"],
    photoCounts: [3, 2, 2, 0],
    rentAvailability: "mixed"
  },
  {
    key: "move-in-ready-rent-apartment",
    count: 9,
    cityGroup: "mixed",
    transactionType: "rent",
    propertyType: "apartment",
    subtypes: ["One-bedroom apartment", "Two-bedroom apartment"],
    titleLabels: [
      "move-in-ready furnished rental",
      "fresh rental ready for immediate move-in",
      "clean and ready apartment with no setup friction"
    ],
    leadPhrases: [
      "A smooth option for renters who want something ready right away.",
      "Useful when timing matters and the renter does not want to manage setup work.",
      "This listing is built around immediate usability rather than special architecture."
    ],
    layoutPhrases: [
      "Furniture, lighting, and storage basics are already in place, which reduces move-in stress.",
      "The apartment feels finished enough to use from day one.",
      "Everything is set up for a fast handover and a simple start."
    ],
    amenityPhrases: [
      "Good fit for relocation or a quick city move thanks to furnished, ready-to-use basics.",
      "The main advantage is speed of move-in, with practical services nearby.",
      "This one works well when the priority is to settle fast and keep decisions simple."
    ],
    tradeoffPhrases: [
      "There is less room to personalize immediately because the apartment is already arranged.",
      "The style is broadly appealing rather than highly distinctive.",
      "Storage is solid but not abundant, so it works best for moderate household volume."
    ],
    priceBase: 620,
    priceStep: 28,
    priceJitter: [0, 35, 50],
    areaBase: 40,
    areaStep: 3,
    rooms: ["1.5", "2.0", "2.5"],
    heating: ["central", "gas"],
    furnishing: ["furnished"],
    advertiser: ["agency", "owner"],
    photoCounts: [4, 3, 2],
    rentAvailability: "ready"
  },
  {
    key: "busy-boulevard-near-match-sale-apartment",
    count: 8,
    cityGroup: "mixed",
    transactionType: "sale",
    propertyType: "apartment",
    subtypes: ["Two-bedroom apartment", "Three-room apartment"],
    titleLabels: [
      "large apartment on a busy boulevard",
      "practical apartment with tradeoffs in noise",
      "central apartment that misses on quiet"
    ],
    leadPhrases: [
      "Useful near-match for family-style searches that want size and convenience but may reject street noise.",
      "The apartment solves layout and location basics, but not every buyer will accept the traffic profile.",
      "This listing is intentionally strong on function and weaker on calm surroundings."
    ],
    layoutPhrases: [
      "Room count and circulation are solid, so the mismatch is more about atmosphere than utility.",
      "Families could use the space, but the sound profile may matter more than the square meters.",
      "The apartment covers basics well, yet it is clearly not a tucked-away quiet option."
    ],
    amenityPhrases: [
      "Shops, transport, and schools are nearby, which keeps it in the conversation for practical searches.",
      "The micro-location is efficient, even if it is not peaceful.",
      "Everything needed for daily routines is nearby, but the block feels active."
    ],
    tradeoffPhrases: [
      "Noise and limited parking are the main reasons this becomes a near-match instead of an obvious match.",
      "It is better for convenience-first buyers than for people who prioritize calm surroundings.",
      "The compromise here is explicit: access is strong, quiet is not."
    ],
    priceBase: 98000,
    priceStep: 3500,
    priceJitter: [0, 1800, 2600],
    areaBase: 57,
    areaStep: 4,
    rooms: ["2.5", "3.0"],
    heating: ["central", "district"],
    furnishing: ["empty", "semiFurnished"],
    registration: ["registered", "unknown"],
    advertiser: ["agency", "owner"],
    photoCounts: [3, 2, 1, 0]
  },
  {
    key: "investor-renovation-sale-apartment",
    count: 8,
    cityGroup: "mixed",
    transactionType: "sale",
    propertyType: "apartment",
    subtypes: ["One-bedroom apartment", "Two-bedroom apartment"],
    titleLabels: [
      "renovation project with investor upside",
      "apartment for buyers comfortable with work",
      "discounted apartment with renovation potential"
    ],
    leadPhrases: [
      "Targeted at buyers who think in terms of upside after renovation rather than immediate comfort.",
      "Clear investor-style listing where price leaves space for construction work and repositioning.",
      "A strong semantic match for searches around renovation, upside, and project potential."
    ],
    layoutPhrases: [
      "The base layout is workable enough to justify renovation if the buyer accepts the effort.",
      "Room proportions give the next owner more options than the current condition suggests.",
      "The space needs work, but not necessarily a full structural rethink."
    ],
    amenityPhrases: [
      "Location keeps resale or future rental logic interesting after upgrades.",
      "Even with cosmetic wear, the micro-location supports the renovation case.",
      "The neighborhood helps the numbers make more sense than a weaker location would."
    ],
    tradeoffPhrases: [
      "Immediate move-in comfort is low, and the next step is clearly renovation planning.",
      "Paperwork or finishes may need extra attention, which is why the entry price stays lower.",
      "This listing is attractive mainly if the buyer is comfortable with project risk."
    ],
    priceBase: 54000,
    priceStep: 2700,
    priceJitter: [0, 900, 1500],
    areaBase: 36,
    areaStep: 4,
    rooms: ["1.5", "2.0", "2.5"],
    heating: ["central", "gas", null],
    furnishing: ["empty"],
    registration: ["in_progress", "unknown", null],
    advertiser: ["owner", "investor", "agency"],
    photoCounts: [2, 1, 0]
  },
  {
    key: "family-house-sale",
    count: 6,
    cityGroup: "edge",
    transactionType: "sale",
    propertyType: "house",
    subtypes: ["Family house"],
    titleLabels: [
      "family house with yard",
      "move-in house with garden",
      "house for family living outside the dense center"
    ],
    leadPhrases: [
      "Good fit for buyers who want more space, a yard, and calmer daily life.",
      "House listing oriented around family routines, outdoor space, and private parking.",
      "A practical family-house option when apartment living starts to feel too constrained."
    ],
    layoutPhrases: [
      "Multiple bedrooms and a usable yard support longer-term family use.",
      "Garage or driveway access makes everyday logistics simpler than many apartment alternatives.",
      "Interior layout is straightforward and family-first rather than design-led."
    ],
    amenityPhrases: [
      "The trade is more private space and parking in exchange for a less central address.",
      "Good for buyers who prefer home space and outdoor routines over center-city density.",
      "The setting feels calmer and more private than the core apartment districts."
    ],
    tradeoffPhrases: [
      "Commute times can be longer, so this works best when yard and space matter more than a central address.",
      "Finishes vary, but the main value is family scale and outdoor use.",
      "This is about living volume and privacy more than urban convenience."
    ],
    priceBase: 168000,
    priceStep: 7800,
    priceJitter: [0, 4200, 7000],
    areaBase: 132,
    areaStep: 12,
    rooms: ["4", "5", "6"],
    heating: ["gas", "floor", "central"],
    furnishing: ["empty", "semiFurnished"],
    registration: ["registered", "unknown"],
    advertiser: ["owner", "agency"],
    photoCounts: [5, 4, 3, 0]
  },
  {
    key: "small-office-rent",
    count: 4,
    cityGroup: "mixed",
    transactionType: "rent",
    propertyType: "office",
    subtypes: [null],
    titleLabels: [
      "small office for a compact team",
      "office space with practical commute",
      "flexible office for an agency or studio"
    ],
    leadPhrases: [
      "Small office listing suited to a compact team that values access and predictable costs.",
      "Useful commercial option for a studio, consultancy, or agency team that does not need a flagship address.",
      "Practical office space where daily function matters more than prestige."
    ],
    layoutPhrases: [
      "Open main area plus one quieter corner work well for a small team rhythm.",
      "The space is simple to organize for desks, calls, and client touchpoints.",
      "Best suited to a lean setup rather than a large staff."
    ],
    amenityPhrases: [
      "Transport and nearby services support a working day without extra overhead.",
      "The micro-location keeps commute and lunch breaks practical for teams.",
      "Access is the strength here, especially for a team working regular office hours."
    ],
    tradeoffPhrases: [
      "This is practical office stock, not a prestige headquarters.",
      "Fit-out may want a light refresh depending on brand expectations.",
      "The value story is stronger than the visual wow factor."
    ],
    priceBase: 980,
    priceStep: 140,
    priceJitter: [0, 60, 120],
    areaBase: 58,
    areaStep: 12,
    rooms: ["open space", "2 offices"],
    heating: ["central", null],
    furnishing: ["empty", "semiFurnished"],
    advertiser: ["agency"],
    photoCounts: [3, 2, 1]
  },
  {
    key: "weekend-land-sale",
    count: 2,
    cityGroup: "edge",
    transactionType: "sale",
    propertyType: "land",
    subtypes: [null],
    titleLabels: [
      "weekend-house land plot",
      "plot for a smaller getaway build",
      "land parcel outside the dense city"
    ],
    leadPhrases: [
      "Land listing aimed at buyers thinking about a weekend house or a modest future build.",
      "A niche edge-case listing that supports getaway or long-horizon buyer intent.",
      "Useful for semantic searches around land, retreat, and future-building potential."
    ],
    layoutPhrases: [
      "Value comes from the plot and setting rather than existing structures.",
      "The parcel is more about future use and flexibility than immediate move-in utility.",
      "Best suited to buyers already comfortable evaluating land tradeoffs."
    ],
    amenityPhrases: [
      "Calmer surroundings are the main draw, especially for weekend use.",
      "This is not city-center stock; the appeal is space and distance from dense urban blocks.",
      "The setting is quieter and more open than apartment-heavy districts."
    ],
    tradeoffPhrases: [
      "Infrastructure and build planning are the real next steps, which narrows the buyer pool.",
      "The upside is flexibility; the downside is that it solves no immediate housing need.",
      "Land works for a very different buyer than the apartment majority in this dataset."
    ],
    priceBase: 26000,
    priceStep: 9000,
    priceJitter: [0, 2500],
    areaBase: 620,
    areaStep: 180,
    advertiser: ["owner", "agency"],
    photoCounts: [1, 0]
  },
  {
    key: "garage-parking-sale",
    count: 2,
    cityGroup: "mixed",
    transactionType: "sale",
    propertyType: "garageParking",
    subtypes: [null],
    titleLabels: [
      "garage spot near dense housing blocks",
      "parking space in a high-demand area",
      "covered garage place for local residents"
    ],
    leadPhrases: [
      "Niche listing for buyers who already own nearby property and value easier parking.",
      "A deliberate minority listing kept in the dataset so edge-case property types still exist.",
      "Useful for parking-specific searches, but intentionally rare compared with apartments."
    ],
    layoutPhrases: [
      "This listing solves a practical parking problem rather than a housing need.",
      "Best fit for someone already anchored in the neighborhood.",
      "Simple utility listing with a narrow but real use case."
    ],
    amenityPhrases: [
      "Demand comes from dense nearby housing and limited street parking.",
      "The value is neighborhood convenience, especially where curb parking is frustrating.",
      "It becomes relevant mainly in zones where parking is consistently hard."
    ],
    tradeoffPhrases: [
      "This is an edge-case search result by design, not part of the main semantic demo path.",
      "Parking listings are practical but intentionally scarce in the corpus.",
      "The utility is obvious if needed, and irrelevant otherwise."
    ],
    priceBase: 12000,
    priceStep: 2500,
    priceJitter: [0, 800],
    areaBase: 14,
    areaStep: 1,
    advertiser: ["owner", "agency"],
    photoCounts: [1, 0]
  }
];

function hashString(input) {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function isoDate(dateString) {
  // Use stable timestamps so demo behavior is repeatable.
  return new Date(`${dateString}T12:00:00.000Z`);
}

function photoSet(listingId, count) {
  const poolSize = 18;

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

function pick(values, seed) {
  return values[hashString(seed) % values.length];
}

function dateString(month, day) {
  return `2026-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function generatedDate(serial, offset = 0) {
  const month = 2 + ((serial + offset) % 4);
  const day = ((serial * 3 + offset * 5) % 28) + 1;
  return dateString(month, day);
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

function locationsForGroup(group) {
  if (group === "ns") return NOVI_SAD_LOCATIONS;
  if (group === "bg") return BELGRADE_LOCATIONS;
  if (group === "edge") return EDGE_LOCATIONS;
  return [...NOVI_SAD_LOCATIONS, ...BELGRADE_LOCATIONS];
}

function selectLocation(group, seed) {
  return pick(locationsForGroup(group), `${group}:${seed}`);
}

function buildStatus(archetype, serial) {
  if (archetype.key === "garage-parking-sale") return serial % 2 === 0 ? "active" : "sold";
  if (archetype.key === "weekend-land-sale") return serial % 2 === 0 ? "active" : "expired";
  if (serial % 31 === 0) return "hidden";
  if (serial % 23 === 0) return archetype.transactionType === "rent" ? "rented" : "sold";
  if (serial % 17 === 0) return "reserved";
  if (serial % 13 === 0) return "expired";
  return "active";
}

function buildDisplayPrecision(serial, archetype) {
  if (archetype.key === "luxury-new-build-sale-apartment" && serial % 5 === 0) return "exact";
  if (serial % 10 === 0) return "hidden";
  if (serial % 7 === 0) return "exact";
  return "approximate";
}

function buildAvailability(archetype, serial) {
  if (archetype.transactionType !== "rent") {
    return { availabilityStatus: null, availabilityDate: null };
  }

  if (archetype.rentAvailability === "ready") {
    return {
      availabilityStatus: "availableNow",
      availabilityDate: null
    };
  }

  if (serial % 6 === 0) {
    return {
      availabilityStatus: "availableFromDate",
      availabilityDate: generatedDate(serial, 2)
    };
  }

  if (serial % 2 === 0) {
    return {
      availabilityStatus: "availableNow",
      availabilityDate: null
    };
  }

  return { availabilityStatus: null, availabilityDate: null };
}

function buildDescription(archetype, location, listingId) {
  return [
    pick(archetype.leadPhrases, `${listingId}:lead`),
    pick(archetype.layoutPhrases, `${listingId}:layout`),
    pick(archetype.amenityPhrases, `${listingId}:amenity`),
    pick(archetype.tradeoffPhrases, `${listingId}:tradeoff`),
    location.neighborhood
      ? `Micro-location is around ${location.neighborhood}, ${location.city}.`
      : null
  ]
    .filter(Boolean)
    .join(" ");
}

function buildTitle(archetype, location, listingId) {
  return `${location.neighborhood}, ${pick(archetype.titleLabels, `${listingId}:title`)}`;
}

function buildListingFromArchetype(archetype, sequence, serial) {
  const id = `property_${String(serial).padStart(3, "0")}`;
  const location = selectLocation(archetype.cityGroup, `${archetype.key}:${sequence}`);
  const availability = buildAvailability(archetype, serial);
  const displayPrecision = buildDisplayPrecision(serial, archetype);
  const locationVisible = displayPrecision !== "hidden" || serial % 2 === 1;
  const area =
    archetype.propertyType === "land"
      ? archetype.areaBase + sequence * archetype.areaStep
      : serial % 12 === 0
        ? null
        : archetype.areaBase + (sequence % 5) * archetype.areaStep;
  const hasGarage =
    archetype.key === "luxury-new-build-sale-apartment" ||
    archetype.key === "garage-parking-sale" ||
    archetype.key === "family-house-sale"
      ? serial % 4 !== 1
      : serial % 9 === 0;
  const hasParking =
    archetype.key === "pet-friendly-rent-apartment" ||
    archetype.key === "transport-rent-apartment" ||
    archetype.key === "family-house-sale"
      ? serial % 3 !== 1
      : hasGarage || serial % 4 === 0;
  const photoCount = pick(archetype.photoCounts, `${id}:photos`);
  const registrationStatus =
    archetype.transactionType === "sale"
      ? pick(archetype.registration ?? ["unknown"], `${id}:registration`)
      : null;

  return listing({
    id,
    status: buildStatus(archetype, serial),
    transactionType: archetype.transactionType,
    propertyType: archetype.propertyType,
    propertySubtype: pick(archetype.subtypes, `${id}:subtype`),
    title: buildTitle(archetype, location, id),
    description: buildDescription(archetype, location, id),
    priceAmount:
      archetype.priceBase +
      sequence * archetype.priceStep +
      pick(archetype.priceJitter ?? [0], `${id}:price`),
    pricePeriod: archetype.transactionType === "rent" ? "monthly" : null,
    isNegotiable:
      archetype.key === "value-sale-apartment" ||
      archetype.key === "investor-renovation-sale-apartment" ||
      archetype.key === "weekend-land-sale",
    area,
    rooms:
      archetype.propertyType === "land" || archetype.propertyType === "garageParking"
        ? null
        : pick(archetype.rooms ?? [null], `${id}:rooms`),
    heating: pick(archetype.heating ?? [null], `${id}:heating`),
    furnishing: pick(archetype.furnishing ?? [null], `${id}:furnishing`),
    availabilityStatus: availability.availabilityStatus,
    availabilityDate: availability.availabilityDate,
    hasParking,
    hasGarage,
    parkingIncluded: hasGarage && serial % 2 === 0,
    parkingPrice:
      hasGarage && serial % 2 === 1 && archetype.key !== "garage-parking-sale"
        ? 11000 + sequence * 350
        : null,
    registrationStatus,
    advertiserType: pick(archetype.advertiser ?? ["agency"], `${id}:advertiser`),
    isPromoted:
      archetype.key === "luxury-new-build-sale-apartment" ||
      archetype.key === "quiet-family-sale-apartment"
        ? serial % 3 === 0
        : serial % 11 === 0,
    publishedAt: generatedDate(serial),
    updatedAt: generatedDate(serial, 1),
    locationPrimary: location.locationPrimary,
    locationSecondary: location.locationSecondary,
    city: location.city,
    municipality: location.municipality,
    neighborhood: location.neighborhood,
    street: location.street,
    fullAddress: serial % 6 === 0 ? `${location.street}, ${location.neighborhood}` : null,
    latitude: locationVisible ? location.latitude : null,
    longitude: locationVisible ? location.longitude : null,
    displayPrecision,
    photoCount
  });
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
      photoCount: 0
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

  const generatedListings = [];
  let nextSerial = 10;

  for (const archetype of ARCHETYPES) {
    for (let sequence = 0; sequence < archetype.count; sequence += 1) {
      generatedListings.push(buildListingFromArchetype(archetype, sequence, nextSerial));
      nextSerial += 1;
    }
  }

  const base = [...listings, ...generatedListings];

  if (base.length !== 200) {
    throw new Error(`Expected 200 seeded listings, received ${base.length}.`);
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
