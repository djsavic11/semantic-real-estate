# Property Search & Filtering

## Goal

Users can find relevant listings for buying or renting properties using basic and advanced filters. The system shows the number of available results before the search is executed and allows sorting/filtering of results after the search.

## Basic search mode

The user first selects the transaction type:

| Field             | Type | Values         |
| ----------------- | ---: | -------------- |
| `transactionType` | enum | `sale`, `rent` |

Labels:

- `For sale`
- `For rent`

Changing this field can affect the available filters; for example, for rentals we show filters such as rental period, move-in availability, furnishing.

---

## Property type

| Field          | Type | Values                                                  |
| -------------- | ---: | ------------------------------------------------------- |
| `propertyType` | enum | `apartment`, `house`, `office`, `land`, `garageParking` |

Labels:

- Apartments
- Houses
- Commercial
- Land
- Garages / parking

Default value: `apartment`.

---

## Location

| Field                   | Type   | Description                                     |
| ----------------------- | -----: | ----------------------------------------------- |
| `locations`             | array  | List of selected locations                      |
| `location.city`         | string | City, e.g. Belgrade, Novi Sad, Niš              |
| `location.area`         | string | Municipality / city zone                        |
| `location.neighborhood` | string | Neighborhood / micro-location                   |
| `location.street`       | string | Street, if supported                            |
| `location.radius`       | number | Search within a radius, optional                |

The user can select one or more locations.

Location examples:

- Belgrade
- Novi Sad
- Vračar, Belgrade
- Grbavica, Novi Sad
- Novo Naselje, Novi Sad
- Bagljaš, Zrenjanin

---

## Distance search

| Field                              | Type    | Description                                      |
| ---------------------------------- | ------: | ------------------------------------------------ |
| `distanceSearch.enabled`           | boolean | Whether distance search is enabled               |
| `distanceSearch.origin`            | object  | Origin / reference point                         |
| `distanceSearch.travelTimeMinutes` | number  | Maximum travel time                              |
| `distanceSearch.transportMode`     | enum    | `walking`, `driving`, `publicTransport`, `cycling` |

Behavior example:

The user can search for properties that are within 30 minutes of a university, workplace, or any other point of interest.

---

## Price

For sale:

| Field            | Type   | Description                 |
| ---------------- | -----: | --------------------------- |
| `price.min`      | number | Minimum price               |
| `price.max`      | number | Maximum price               |
| `price.currency` | enum   | `EUR`, optionally `RSD`     |

For rent:

| Field         | Type   | Description                 |
| ------------- | -----: | --------------------------- |
| `rent.min`    | number | Minimum monthly rent        |
| `rent.max`    | number | Maximum monthly rent        |
| `rent.period` | enum   | `monthly`, `daily`          |

Labels:

- Up to €
- From €
- Monthly
- Daily rental

---

## Area

| Field      | Type   | Description        |
| ---------- | -----: | ------------------ |
| `area.min` | number | Minimum area       |
| `area.max` | number | Maximum area       |

Labels:

- m² from
- m² to

---

## Number of rooms

| Field   | Type  | Values                                                   |
| ------- | ----: | -------------------------------------------------------- |
| `rooms` | array | `studio`, `1`, `1.5`, `2`, `2.5`, `3`, `3.5`, `4`, `4+`  |

Example labels:

- Studio
- 1 room
- 1.5 rooms
- 2 rooms
- 2.5 rooms
- 3 rooms
- 3.5 rooms
- 4 rooms
- 5+ rooms

---

## New construction

| Field                 | Type    | Description                     |
| --------------------- | ------: | ------------------------------- |
| `newConstructionOnly` | boolean | Show only new construction      |

Label:

- New construction only

---

## Registration status

| Field                | Type | Values                                                 |
| -------------------- | ---: | ------------------------------------------------------ |
| `registrationStatus` | enum | `registered`, `notRegistered`, `inProcess`, `unknown`  |

Labels:

- Registered
- Not registered
- Registration in progress

---

## Furnishing

Mostly relevant for rentals, but it can exist for sales as well.

| Field        | Type | Values                                            |
| ------------ | ---: | ------------------------------------------------- |
| `furnishing` | enum | `empty`, `semiFurnished`, `furnished`, `unknown`  |

Labels:

- Empty
- Semi-furnished
- Furnished

---

## Heating

| Field     | Type  | Values                                                                  |
| --------- | ----: | ----------------------------------------------------------------------- |
| `heating` | array | `central`, `gas`, `electric`, `floor`, `district`, `other`, `unknown`   |

Example UI labels:

- Central
- Gas
- Electric
- Underfloor
- Individual / building heating

---

## Parking / garage

| Field                     | Type    | Description                     |
| ------------------------- | ------: | ------------------------------- |
| `parking.hasParking`      | boolean | Has parking                     |
| `parking.hasGarage`       | boolean | Has garage                      |
| `parking.includedInPrice` | boolean | Included in price               |
| `parking.price`           | number  | Additional parking/garage price |

Labels:

- Parking
- Garage
- Garage and parking

---

## Move-in availability

| Field                        | Type | Description                                       |
| ---------------------------- | ---: | ------------------------------------------------- |
| `availability.status`        | enum | `availableNow`, `availableFromDate`, `unknown`    |
| `availability.availableFrom` | date | Move-in date                                      |

Labels:

- Available
- Available from May 31, 2026

---

## Pets allowed

| Field         | Type    | Description                     |
| ------------- | ------: | ------------------------------- |
| `petsAllowed` | boolean | Whether pets are allowed        |

Relevant for rentals.

---

## Smoking allowed

| Field            | Type    | Description                     |
| ---------------- | ------: | ------------------------------- |
| `smokingAllowed` | boolean | Whether smoking is allowed      |

Relevant for rentals.

---

## Advertiser

| Field            | Type  | Values                         |
| ---------------- | ----: | ------------------------------ |
| `advertiserType` | array | `agency`, `owner`, `investor`  |

Labels:

- Agency
- Owner
- Investor

---

## Media filters

| Field            | Type    | Description               |
| ---------------- | ------: | ------------------------- |
| `hasPhotos`      | boolean | Listing has photos        |
| `hasVideo`       | boolean | Listing has video         |
| `hasVirtualTour` | boolean | Listing has a virtual tour |
| `hasFloorPlan`   | boolean | Listing has a floor plan  |

---

## Results sorting

| Field    | Type | Values                                                                                                      |
| -------- | ---: | ---------------------------------------------------------------------------------------------------------- |
| `sortBy` | enum | `recommended`, `newest`, `priceAsc`, `priceDesc`, `areaAsc`, `areaDesc`, `pricePerSqmAsc`, `pricePerSqmDesc` |

Default:

- `recommended`

---

## Search results pre-count

The system shows the number of results before the search is executed.

Example:

- `Show 34,608 listings`

## Behavior

When the user changes a filter:

- the system refreshes the number of available listings
- it does not have to update the results list until the user clicks the search button
- active filters should be visible as filter chips
- the user can remove a filter individually
- the user can reset all filters

---
