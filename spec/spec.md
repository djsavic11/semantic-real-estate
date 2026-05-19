# spec.md

# AI Real Estate Semantic Search — Specification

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

## 5. Structured Filters

The product should support these filters:

- city
- neighborhood
- max price
- minimum area
- number of rooms
- parking
- pet-friendly
- balcony
- elevator

Structured filters should narrow results but should not replace semantic search.

## 6. Listing Result Behavior

Each listing result should display:

- title
- price
- location
- area
- rooms
- main features
- short description
- match explanation
- relevance score or relevance indicator

The match explanation should answer:

> “Why is this listing relevant to my query?”

## 7. Listing Detail Behavior

The listing detail page should display:

- full description
- property attributes
- generated pros and cons
- match explanation
- option to add to comparison

## 8. Comparison Behavior

Users should be able to compare 2–3 listings.

The comparison output should include:

- short recommendation
- pros and cons per listing
- important tradeoffs
- best fit based on the user query

The system should avoid pretending certainty when the data is incomplete.

## 9. AI Behavior Constraints

AI output should be:

- short
- practical
- grounded in listing data
- clearly framed as an interpretation
- not overly confident

AI should not invent unavailable facts.

If a listing does not contain information about schools, safety, transport, or neighborhood quality, the system should not claim those things as facts.

## 10. Runtime/Product Constraints

The application should:

- work with seeded listing data
- support repeatable local development
- keep normal UI as the primary interaction model
- use AI as assistance, not as the entire interface
- provide useful results even before advanced agentic features exist

## 11. Non-Goals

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

## 12. Success Criteria

The project is successful when it can be demoed in 3–5 minutes:

1. User enters a natural-language search.
2. App returns relevant listings.
3. App explains why results match.
4. User opens a listing detail page.
5. User compares selected listings.
6. The demo clearly shows semantic search plus AI-assisted decision support.

## 13. Portfolio Positioning

The project should communicate:

> “This is a modern full-stack AI-native application that combines product UX, semantic search, AI explanations, and production-minded architecture.”
