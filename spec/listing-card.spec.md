# Property Listing Card in Search Results

## Goal

The card should quickly show the most important property information so the user can decide whether they want to open the listing details.

## Basic Card Structure

The card contains:

1. photo
2. price
3. price per square meter, for sale listings
4. location or street name
5. broader location
6. basic characteristics
7. status / additional information

---

## Card Data

| Field                |          Type | Required | Description                               |
| -------------------- | ------------: | -------: | ----------------------------------------- |
| `id`                 |        string |      yes | Listing ID                                |
| `url`                |        string |      yes | Link to the detail page                   |
| `title`              |        string |      yes | Title or main location                    |
| `transactionType`    |          enum |      yes | `sale` or `rent`                          |
| `propertyType`       |          enum |      yes | Apartment, house, commercial space, etc.  |
| `propertySubtype`    |        string |       no | Three-bedroom apartment, studio, etc.     |
| `price`              |        number |      yes | Price                                     |
| `currency`           |        string |      yes | Usually EUR                               |
| `pricePeriod`        |          enum |       no | `monthly`, `daily`, only for rentals      |
| `pricePerSqm`        |        number |       no | Price per m²                              |
| `area`               |        number |       no | Area in m²                                |
| `rooms`              | string/number |       no | Number of rooms                           |
| `heating`            |        string |       no | Heating                                   |
| `location.primary`   |        string |      yes | Main location or street                   |
| `location.secondary` |        string |       no | Neighborhood, municipality, city          |
| `registrationStatus` |        string |       no | Registered, etc.                          |
| `furnishing`         |        string |       no | Furnished, empty, etc.                    |
| `parking`            |        string |       no | Parking, garage                           |
| `availability`       |        string |       no | Available immediately, available by date  |
| `imageUrl`           |        string |      yes | Main photo                                |
| `imageAlt`           |        string |       no | Image description                         |
| `isPromoted`         |       boolean |       no | Whether this is a premium listing         |
| `createdAt`          |          date |       no | Publication date                          |
| `updatedAt`          |          date |       no | Date of last update                       |

---

## Example Sale Card

```json
{
  "id": "property_123",
  "transactionType": "sale",
  "propertyType": "apartment",
  "propertySubtype": "Three-bedroom apartment",
  "price": 195000,
  "currency": "EUR",
  "pricePerSqm": 2786,
  "area": 70,
  "rooms": 3,
  "heating": "gas",
  "location": {
    "primary": "Bulevar Evrope",
    "secondary": "City locations, Novi Sad"
  },
  "registrationStatus": "registered",
  "imageUrl": "/property-image.webp",
  "isPromoted": true
}
```

---

## Example Rental Card

```json
{
  "id": "property_456",
  "transactionType": "rent",
  "propertyType": "apartment",
  "propertySubtype": "Four-bedroom apartment",
  "price": 1500,
  "currency": "EUR",
  "pricePeriod": "monthly",
  "location": {
    "primary": "Grbavica",
    "secondary": "City locations, Novi Sad"
  },
  "furnishing": "furnished",
  "heating": "gas",
  "features": ["Garage and parking", "Gas", "Available immediately"],
  "imageUrl": "/property-image.webp",
  "isPromoted": true
}
```

---

## Visual Rules

The card should emphasize:

- price as the most important element
- price per square meter for sale listings
- payment period for rentals
- main location as the title
- secondary location as helper text
- basic characteristics in one line
- additional statuses in a second line

Display example:

**195,000 €**
2,786 €/m²
**Bulevar Evrope**
City locations, Novi Sad
70m² · gas heating
Agency · Registered

---

## Badges

| Badge           | When it is shown                                      |
| --------------- | ----------------------------------------------------- |
| `Good location` | When the listing has promotional or algorithmic status |
| `Premium`       | When the listing is sponsored                         |
| `Video`         | When the listing has a video                          |
| `New`           | When it was recently published                        |
| `Registered`    | When the legal status is confirmed                    |

---

## Empty / Fallback States

If there is no image:

- show a placeholder
- do not break the card layout

If there is no price per square meter:

- hide that row
- do not show `0 €/m²`

If there is no heating:

- hide heating from the basic characteristics line

---

# 3. Specification: Property Detail Page

## Goal

The detail page should let the user understand the full offer, check basic, financial, technical, and legal information, view photos, and contact the advertiser.

---
