# Property Details Page

## Goal

The property details page should allow the user to understand the full listing, verify basic, financial, technical, and legal information, browse photos, and contact the advertiser.

---

## Basic Page Structure

The details page contains:

1. photo gallery
2. listing title
3. location
4. price
5. price per square meter
6. basic characteristics
7. description
8. detailed characteristics
9. legal/status information
10. advertiser information
11. contact form or contact buttons
12. map
13. similar listings
14. safety / informational notes

---

## Details Page Header

| Field                   |    Type | Required | Description                         |
| ----------------------- | ------: | -------: | ----------------------------------- |
| `title`                 |  string |      yes | Listing title                       |
| `location.fullAddress`  |  string |       no | Full address, if available          |
| `location.neighborhood` |  string |       no | Neighborhood                        |
| `location.city`         |  string |      yes | City                                |
| `location.municipality` |  string |       no | Municipality                        |
| `price`                 |  number |      yes | Price                               |
| `currency`              |  string |      yes | Currency                            |
| `pricePerSqm`           |  number |       no | Price per m2                        |
| `transactionType`       |    enum |      yes | Sale or rental                      |
| `publishedAt`           |    date |       no | Publication date                    |
| `updatedAt`             |    date |       no | Last updated date                   |

Example:

**Bulevar Evrope, three-room apartment, Novi Sad**
Gradske lokacije, Novi Sad
195,000 EUR
2,786 EUR/m2

---

## Gallery

| Field                 |   Type | Description       |
| --------------------- | -----: | ----------------- |
| `media.photos`        |  array | List of photos    |
| `media.coverImageUrl` | string | Main photo        |

Behavior:

- the first image is the cover
- the user can open a full-screen gallery
- images have an order

---

## Basic Characteristics

| Field               |          Type | Example              |
| ------------------- | ------------: | -------------------- |
| `area`              |        number | 70 m2                |
| `rooms`             | number/string | 3.0                  |
| `floor`             |        string | 2nd floor            |
| `totalFloors`       |        number | 5                    |
| `heating`           |        string | Central              |
| `furnishing`        |        string | Furnished            |
| `parking`           |        string | Garage               |
| `propertyCondition` |        string | Renovated            |
| `constructionYear`  |        number | 2018                 |
| `buildingType`      |        string | Residential building |
| `elevator`          |       boolean | Has elevator         |
| `terrace`           |       boolean | Has terrace          |

---

## Financial Information

For sale:

| Field         |   Type | Description            |
| ------------- | -----: | ---------------------- |
| `price`       | number | Total price            |
| `pricePerSqm` | number | Price per square meter |

For rental:

| Field                  |    Type | Description                     |
| ---------------------- | ------: | ------------------------------- |
| `monthlyRent`          |  number | Monthly rent                    |
| `deposit`              |  number | Deposit                         |
| `utilitiesIncluded`    | boolean | Whether utilities are included  |
| `minimumLeaseDuration` |  string | Minimum lease duration          |
| `availableFrom`        |    date | Available from                  |
| `rentPeriod`           |    enum | Monthly / daily                 |

---

## Listing Description

| Field         |                    Type | Description                   |
| ------------- | ----------------------: | ----------------------------- |
| `description` | rich text / plain text  | Detailed property description |

The description should support:

- paragraphs
- lists
- basic formatting
- building information
- neighborhood information
- additional conditions

---

## Detailed Characteristics

### Structure

Characteristics should be grouped by category.

#### Property

- area
- number of rooms
- floor
- total floors
- apartment / house type
- condition
- furnishing
- orientation
- terrace
- balcony
- basement
- storage room

#### Building

- construction year
- elevator
- intercom
- video surveillance
- security
- accessibility for people with disabilities
- energy certificate

#### Heating and Infrastructure

- central
- gas
- electricity
- underfloor
- air conditioning
- internet
- cable TV
- telephone

#### Parking

- parking space
- garage
- public parking
- additional parking price

#### Rental Conditions

- available immediately
- available from date
- pets allowed
- smoking allowed
- minimum lease
- deposit

---

## Legal Status

| Field                      |    Type | Description                                |
| -------------------------- | ------: | ------------------------------------------ |
| `legal.registrationStatus` |    enum | Registered, not registered, in progress    |
| `legal.ownershipType`      |  string | Private ownership, possession, etc.        |
| `legal.hasMortgage`        | boolean | Whether there is an encumbrance            |

This section is especially important for sale listings.

---

## Location and Map

| Field                              |   Type | Description                                  |
| ---------------------------------- | -----: | -------------------------------------------- |
| `location.latitude`                | number | Latitude                                     |
| `location.longitude`               | number | Longitude                                    |
| `location.displayPrecision`        |   enum | `exact`, `approximate`, `hidden`             |
| `location.neighborhoodDescription` | string | Neighborhood description                     |
| `nearbyPlaces`                     |  array | Schools, kindergartens, transit, shops, etc. |

Behavior:

- if the exact location is not available, show an approximate area
- the map must not reveal the exact address unless the advertiser allows it
- show relevant nearby amenities when available

## Similar Listings

The details page should show recommendations based on:

- same location
- similar price
- similar area
- same property type
- same transaction type

| Field             |  Type |
| ----------------- | ----: |
| `similarListings` | array |

Each similar listing uses the same model as the listing card.

---

## Listing Statuses

| Status     | Description                     |
| ---------- | ------------------------------- |
| `active`   | The listing is active           |
| `reserved` | The property is reserved        |
| `sold`     | Sold                            |
| `rented`   | Rented                          |
| `expired`  | The listing is no longer active |
| `hidden`   | Hidden                          |

If the listing is not active, the status should be clearly shown to the user and similar listings should be offered.

---

## User Actions

The user can:

- open the gallery
- view the map
- save the listing

---

## Minimum Data Model for the Details Page

```json
{
  "id": "property_123",
  "status": "active",
  "transactionType": "sale",
  "propertyType": "apartment",
  "propertySubtype": "Three-room apartment",
  "title": "Bulevar Evrope, three-room apartment",
  "description": "Detailed property description...",
  "price": {
    "amount": 195000,
    "currency": "EUR",
    "pricePerSqm": 2786,
    "negotiable": false
  },
  "location": {
    "city": "Novi Sad",
    "municipality": "Gradske lokacije",
    "neighborhood": "Bulevar Evrope",
    "street": "Bulevar Evrope",
    "latitude": 45.2671,
    "longitude": 19.8335,
    "displayPrecision": "approximate"
  },
  "details": {
    "area": 70,
    "rooms": 3,
    "heating": "gas",
    "floor": null,
    "totalFloors": null,
    "furnishing": null,
    "parking": null,
    "constructionYear": null,
    "elevator": null,
    "terrace": null
  },
  "legal": {
    "registrationStatus": "registered",
    "availableForLoan": null,
    "hasMortgage": null
  },
  "media": {
    "coverImageUrl": "/cover.webp",
    "photos": []
  }
}
```

---
