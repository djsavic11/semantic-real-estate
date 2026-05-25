# AI Real Estate Semantic Search — Specification

last-verified: not yet verified

## 1. Product Goal

Build a demo-able AI-native real estate search application that helps users find and compare property listings using natural-language search, structured filters, semantic retrieval, and AI-generated explanations.

The application should feel like a focused product experience, not a generic chatbot or technology demo.

## 2. Core Product Concept

Users describe what they are looking for in natural language.

Example:

> “Find a quiet family apartment near schools and parks, with parking, under 120k.”

The system retrieves relevant listings, ranks them, explains why they match, and allows users to compare selected listings.

## 3. Target User

The target user is a person searching for real estate who does not want to rely only on rigid filters.

They may express preferences such as:

- quiet neighborhood
- good for family
- near school or park
- suitable for pets
- good value for price
- close to cycling routes
- move-in ready

## 4. Core User Flow

### Semantic Search Flow

1. User opens the search page.
2. User enters a natural-language query.
3. User optionally applies structured filters.
4. System returns ranked listings.
5. Each result includes:
   - listing summary
   - key attributes
   - semantic match explanation
   - possible tradeoffs

6. User opens a listing detail page.
7. User selects 2–3 listings for comparison.
8. System generates a comparison summary.

## 5. Canonical Detailed Specs

Detailed product behavior for listing cards, property search/filtering, and property details is defined in separate canonical specs:

- `spec/listing-card.spec.md` defines the search result listing card data model, visual rules, badges, and fallback states.
- `spec/search-filtering.spec.md` defines transaction type selection, property types, locations, filters, sorting, result pre-count behavior, active filter chips, and reset behavior.
- `spec/property-details-page.spec.md` defines the property details page structure, gallery, characteristics, financial/legal/location data, status handling, actions, and minimum detail data model.

For those domains, the detailed spec files are the source of truth. This file keeps the product-wide behavior, AI constraints, comparison behavior, runtime constraints, non-goals, and success criteria.

If a detailed spec describes functionality that is deferred by `spec/plan.md`, the behavior remains valid product scope but must follow the sequencing and build constraints in the plan.

## 6. Structured Search and Filtering

Structured search and filtering behavior is defined by `spec/search-filtering.spec.md`.

The product should support buying and renting flows, structured filters, sorting, result pre-counts, active filter chips, individual filter removal, and resetting all filters as defined there.

Structured filters should narrow results but should not replace semantic search.

Semantic search should work alongside structured filters: filters constrain the candidate result set, while semantic retrieval and ranking help identify listings that match the user's natural-language intent.

## 7. Listing Result Behavior

Listing result card behavior is defined by `spec/listing-card.spec.md`.

Search results should use the listing card data model, visual emphasis, badges, and fallback states defined there.

AI-assisted search results may additionally display a short match explanation and relevance indicator when a natural-language query is present.

The match explanation should answer:

> “Why is this listing relevant to my query?”

## 8. Listing Detail Behavior

Listing detail page behavior is defined by `spec/property-details-page.spec.md`.

The details page should use the page structure, data model, status handling, fallback expectations, and user actions defined there.

AI-assisted detail content may additionally include generated pros and cons and a match explanation when enough listing data and user query context are available.

## 9. Comparison Behavior

Users should be able to compare 2–3 listings.

The comparison output should include:

- short recommendation
- pros and cons per listing
- important tradeoffs
- best fit based on the user query

The system should avoid pretending certainty when the data is incomplete.

## 10. AI Behavior Constraints

AI output should be:

- short
- practical
- grounded in listing data
- clearly framed as an interpretation
- not overly confident

AI should not invent unavailable facts.

If a listing does not contain information about schools, safety, transport, or neighborhood quality, the system should not claim those things as facts.

## 11. Runtime/Product Constraints

The application should:

- work with seeded listing data
- support repeatable local development
- remain deployable as a Next.js SSR application where tRPC procedures run server-side
- access PostgreSQL through server-side Prisma code only; browser/client code must not connect directly to the database
- keep normal UI as the primary interaction model
- use AI as assistance, not as the entire interface
- provide useful results even before advanced agentic features exist
- support intermediate demos that use structured search before semantic search is implemented

## 12. Non-Goals

The first version should not include:

- authentication
- payments
- real scraping
- map integration
- mobile app
- multi-tenant SaaS features
- autonomous agents
- CopilotKit / AG-UI as a core dependency
- production marketplace behavior

## 13. Success Criteria

The project is successful when it can be demoed in 3–5 minutes:

1. User enters a natural-language search.
2. App returns relevant listings.
3. App explains why results match.
4. User opens a listing detail page.
5. User compares selected listings.
6. The demo clearly shows semantic search plus AI-assisted decision support.

## 14. Portfolio Positioning

The project should communicate:

> “This is a modern full-stack AI-native application that combines product UX, semantic search, AI explanations, and production-minded architecture.”
