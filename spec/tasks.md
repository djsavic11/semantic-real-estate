# Tasks

**Scope**: This file tracks what to work on and records non-obvious decisions. No behavior rules. No implementation details beyond task descriptions.

States: **Todo** | **Doing** | **Blocked** | **Done**

Checkbox markers: **Todo** `[ ]` | **Doing** `[~]` | **Blocked** `[!]` | **Done** `[x]`

---

## Tasks

### T-1 — Scaffold the Next.js app shell

State: Done [x]

Milestone: Milestone 0 — Project Bootstrap

Goal: Create a runnable Next.js App Router application with TypeScript and Tailwind CSS.

Spec references:

- `spec/spec.md` section 11: the application should support repeatable local development and keep normal UI as the primary interaction model.
- `spec/plan.md` sections 3 and 6: use Next.js App Router, React, TypeScript, Tailwind CSS; Milestone 0 requires a local app shell.

In scope:

- Create the initial Next.js App Router project structure in this repository.
- Configure TypeScript and Tailwind CSS.
- Add baseline npm scripts for local development, build, linting, and type checking when supported by the scaffold.
- Add a minimal home page that proves the app shell renders.

Out of scope:

- Listing data, search UI, property cards, detail pages, authentication, maps, AI, and deployment.
- Custom product polish beyond a minimal runnable shell.

Acceptance checks:

- The app starts locally.
- The home page renders without runtime errors.
- TypeScript and Tailwind are configured for the app.

Suggested verification:

- `npm run dev`
- `npm run lint`
- `npm run typecheck`

Implementation notes:

- Keep the scaffold close to standard Next.js conventions so later milestone work can use `/src/app`, `/src/components`, and `/src/features`.

### T-2 — Add local PostgreSQL Docker setup

State: Done [x]

Milestone: Milestone 0 — Project Bootstrap

Goal: Provide a repeatable local PostgreSQL environment for development.

Spec references:

- `spec/spec.md` section 11: the application should support repeatable local development.
- `spec/plan.md` sections 3 and 6: use PostgreSQL and Docker PostgreSQL; Milestone 0 requires database connectivity.

In scope:

- Add Docker Compose configuration for local PostgreSQL.
- Add local environment variable documentation or examples needed by the app and Prisma.
- Ensure the database service can be started independently from the app.

Out of scope:

- Production database setup, AWS/RDS, pgvector enablement, migrations for listing data, and seed data.

Acceptance checks:

- A developer can start PostgreSQL locally from the repository.
- The database connection string needed by the app is documented or available through an example env file.

Suggested verification:

- `docker compose up -d`
- `docker compose ps`

Implementation notes:

- Keep credentials development-only and avoid committing real secrets.

### T-3 — Add Prisma baseline and database connectivity

State: Done [x]

Milestone: Milestone 0 — Project Bootstrap

Goal: Add Prisma wiring that can connect to the local PostgreSQL database.

Spec references:

- `spec/spec.md` section 11: the application should work with seeded listing data in later milestones and support repeatable local development.
- `spec/plan.md` sections 3 and 6: use Prisma with PostgreSQL; Milestone 0 is done when the database connects.

In scope:

- Add Prisma dependencies and configuration.
- Configure Prisma to use the local PostgreSQL connection string.
- Add a minimal Prisma client helper for server-side database access.
- Add the smallest migration/setup needed to verify connectivity, without modeling listing data.

Out of scope:

- Listing schema, seed script, pgvector, embeddings, repositories, and search queries.

Acceptance checks:

- Prisma can reach the local PostgreSQL database.
- The project has a clear place for future Prisma schema additions.

Suggested verification:

- `npx prisma generate`
- `npx prisma migrate dev`

Implementation notes:

- If Prisma supports an empty baseline cleanly, prefer that over inventing placeholder product models.

### T-4 — Add tRPC health check

State: Done [x]

Milestone: Milestone 0 — Project Bootstrap

Goal: Add a basic typed API layer with a health check that proves the app and database wiring work.

Spec references:

- `spec/spec.md` section 11: the normal UI remains primary and the app should provide a useful local development base.
- `spec/plan.md` sections 3, 5, and 6: use tRPC, Zod, service boundaries where useful; Milestone 0 requires a basic tRPC health check.

In scope:

- Install and configure tRPC for the Next.js App Router app.
- Add a basic router and health procedure.
- Validate health output with Zod or equivalent tRPC input/output typing where appropriate.
- Include a database connectivity check in the health path when Prisma wiring is available.
- Add a minimal UI or route-level way to exercise the health check locally.

Out of scope:

- Listing search procedures, service-layer search logic, AI procedures, comparison procedures, and authentication.

Acceptance checks:

- The tRPC health check returns successfully when the app and database are running.
- A database connectivity failure is visible as a health failure instead of being silently ignored.

Suggested verification:

- `npm run dev`
- Open the local health check from the browser or call it from the app UI.

Implementation notes:

- Keep procedure logic small; this is an integration proof, not the final API shape.

### T-5 — Update basic project onboarding

State: Done [x]

Milestone: Milestone 0 — Project Bootstrap

Goal: Make the bootstrap runnable by a human from a fresh checkout.

Spec references:

- `spec/spec.md` sections 11 and 14: support repeatable local development and communicate production-minded architecture.
- `spec/plan.md` sections 6 and 8: Milestone 0 requires a basic README and agent-assisted work should stay scoped.

In scope:

- Update `README.md` with local setup steps for installing dependencies, starting PostgreSQL, configuring environment variables, running Prisma setup, starting the app, and checking health.
- Document the baseline verification commands established by Milestone 0.
- Mention which functionality is intentionally deferred to later milestones.

Out of scope:

- Portfolio screenshots, demo GIFs, architecture diagrams, deployment notes, sample semantic queries, and feature documentation for unbuilt milestones.

Acceptance checks:

- A developer can follow the README to run the local app shell.
- The README does not claim listing/search/AI functionality exists before later milestones build it.

Suggested verification:

- Follow the README commands from a clean local state where practical.

Implementation notes:

- Keep README content practical and short; deeper portfolio documentation belongs to later milestones.

### T-6 — Define listing Prisma data model

State: Todo [ ]

Milestone: Milestone 1 — Listing Data and UI

Goal: Add the database schema needed to store seeded listings for list cards and detail pages.

Spec references:

- `spec/spec.md` sections 5, 7, 8, and 11: listing card and detail behavior use the canonical detailed specs, and the app should work with seeded listing data.
- `spec/listing-card.spec.md`: card data fields, badges, and fallback-relevant listing attributes.
- `spec/property-details-page.spec.md`: minimum details page data model, statuses, media, legal, financial, location, and characteristics fields.
- `spec/plan.md` sections 3, 5, and 6: use PostgreSQL, Prisma, repository boundaries, and Milestone 1 listing data.

In scope:

- Extend `prisma/schema.prisma` with listing-related models/enums needed by Milestone 1.
- Add a Prisma migration for the listing schema.
- Keep the schema compatible with later pgvector/semantic search work without implementing embeddings yet.

Out of scope:

- Seed data, pgvector enablement, embeddings, semantic ranking, structured search filters, AI explanations, and UI implementation.

Acceptance checks:

- Prisma validates the schema.
- The migration can be applied to the local PostgreSQL database.
- The model can represent the minimum card and detail data required by the canonical specs.

Suggested verification:

- `npx prisma validate`
- `npx prisma migrate dev`
- `npm run typecheck`

Implementation notes:

- Prefer explicit enums for stable product states and transaction/property classifications when they are already defined by the specs.

### T-7 — Seed realistic listing records

State: Todo [ ]

Milestone: Milestone 1 — Listing Data and UI

Goal: Populate the local database with enough realistic listings to render list and detail views.

Spec references:

- `spec/spec.md` section 11: the application should work with seeded listing data.
- `spec/listing-card.spec.md`: seed data should cover required and optional card states.
- `spec/property-details-page.spec.md`: seed data should cover detail sections, statuses, media, legal data, and fallback cases.
- `spec/plan.md` sections 3 and 6: Milestone 1 requires a seed script with 30-50 listings.

In scope:

- Add a Prisma seed script with 30-50 listings.
- Include sale and rent listings, multiple property types, active and inactive statuses, complete and intentionally partial records.
- Add package scripts or Prisma configuration needed to run the seed consistently.

Out of scope:

- Real scraping, production data import, AI-generated data at runtime, embeddings, and search indexing.

Acceptance checks:

- A fresh local database can be migrated and seeded.
- Seeded listings cover the visual and fallback cases needed by the listing card and details page tasks.

Suggested verification:

- `npx prisma migrate dev`
- `npx prisma db seed`
- `npm run typecheck`

Implementation notes:

- Keep seed content deterministic so demo behavior is repeatable.

### T-8 — Add listing read services

State: Todo [ ]

Milestone: Milestone 1 — Listing Data and UI

Goal: Provide typed server-side read access for listing lists and listing detail records.

Spec references:

- `spec/spec.md` sections 7 and 8: search results use listing card behavior and users can open listing detail pages.
- `spec/listing-card.spec.md`: list reads must provide the card data model.
- `spec/property-details-page.spec.md`: detail reads must provide the minimum detail page data model.
- `spec/plan.md` sections 5 and 6: use repository/service boundaries and keep tRPC orchestration small.

In scope:

- Add repository/service functions for listing cards and listing details.
- Add tRPC procedures or server-callable API wiring for listing list and detail reads.
- Handle missing listing IDs with a clear not-found path.

Out of scope:

- Structured filtering, sorting, semantic ranking, generated explanations, comparison, and mutation/admin APIs.

Acceptance checks:

- The app can fetch seeded listings through typed server-side code.
- Listing detail access returns the selected listing or a not-found result.
- Procedure logic remains thin and delegates database work to the listing layer.

Suggested verification:

- `npm run lint`
- `npm run typecheck`
- `npm run build`

Implementation notes:

- Shape responses for the UI instead of exposing unnecessary database internals.

### T-9 — Render listing cards from database

State: Todo [ ]

Milestone: Milestone 1 — Listing Data and UI

Goal: Replace the placeholder home page with seeded listing results rendered as spec-aligned cards.

Spec references:

- `spec/spec.md` sections 4 and 7: users see ranked listing results, and listing result card behavior follows the canonical card spec.
- `spec/listing-card.spec.md`: visual rules, badges, card data, and empty/fallback states.
- `spec/plan.md` sections 5 and 6: UI renders data while business/data access stays outside components.

In scope:

- Add a reusable listing card component.
- Render seeded listings from the database on the search/home page.
- Implement card-level formatting, badges, links to detail pages, and fallback states defined for Milestone 1 data.

Out of scope:

- Search form behavior, structured filters, sorting, result pre-counts, semantic explanations, comparison selection, and map UI.

Acceptance checks:

- Seeded listings appear in the UI.
- Each card links to its detail page.
- Cards hide missing optional values without showing misleading placeholders such as zero price-per-square-meter rows.

Suggested verification:

- `npm run lint`
- `npm run typecheck`
- `npm run build`
- Manual browser check of the listing page.

Implementation notes:

- Keep the page usable before search exists; a simple seeded listing grid/list is enough for this milestone.

### T-10 — Add property detail page route

State: Todo [ ]

Milestone: Milestone 1 — Listing Data and UI

Goal: Add a dynamic listing detail route that renders the full selected property from seeded data.

Spec references:

- `spec/spec.md` sections 4 and 8: users open a listing detail page, and detail behavior follows the canonical detail spec.
- `spec/property-details-page.spec.md`: page structure, header, gallery, characteristics, description, financial/legal/location data, statuses, actions, and minimum data model.
- `spec/plan.md` sections 5 and 6: Milestone 1 requires a listing detail page using the property details spec.

In scope:

- Add the dynamic detail page route.
- Render header, media/gallery area, price, characteristics, description, financial/legal/status information, advertiser/contact actions, location information, and safety notes from seeded data.
- Show inactive listing statuses clearly.

Out of scope:

- Real contact submission, map integration, full-screen gallery behavior beyond a local UI affordance, AI pros/cons, semantic match explanations, and comparison.

Acceptance checks:

- Opening a card detail link renders the selected seeded listing.
- Unknown listing IDs return the app's not-found behavior.
- Detail page sections degrade cleanly when optional data is missing.

Suggested verification:

- `npm run lint`
- `npm run typecheck`
- `npm run build`
- Manual browser check of at least one active and one inactive listing.

Implementation notes:

- Use static or approximate map/location presentation only; real maps are out of scope for the first version.

### T-11 — Add similar listings on details

State: Todo [ ]

Milestone: Milestone 1 — Listing Data and UI

Goal: Show basic similar listings on the property detail page using the listing card model.

Spec references:

- `spec/spec.md` section 8: detail page behavior follows the canonical property details spec.
- `spec/property-details-page.spec.md`: similar listings are based on same location, price, area, property type, and transaction type.
- `spec/listing-card.spec.md`: similar listings use the same model as listing cards.
- `spec/plan.md` section 6: Milestone 1 detail page should follow the required structure and data model.

In scope:

- Add a simple deterministic similar-listings query for seeded data.
- Render similar listings on detail pages using the listing card component.
- Ensure inactive listings can offer similar active listings where available.

Out of scope:

- Semantic recommendations, vector similarity, AI explanations, personalized ranking, and comparison behavior.

Acceptance checks:

- Detail pages show a small set of similar listings when seeded matches exist.
- Similar listing cards link to their own detail pages.
- The detail page remains valid when no similar listings are available.

Suggested verification:

- `npm run lint`
- `npm run typecheck`
- `npm run build`
- Manual browser check of detail pages with and without similar listings.

Implementation notes:

- Keep the recommendation logic simple and local to the repository/service layer so Milestone 3 can replace or augment it later.

---

## Decisions

Record non-obvious trade-offs that git commit messages don't capture. Format: `D-N (T-N): chose X over Y because Z`.

| ID  | Task | Decision                     |
| --- | ---- | ---------------------------- |
| D-1 | T-1  | chose `--webpack` scripts over Turbopack because `next build` with Turbopack fails in this environment (`Operation not permitted` during CSS processing) |
| D-2 | T-5  | added `GET /api/health` as a convenience wrapper over the tRPC health procedure so humans can verify health from a browser/curl without knowing the tRPC HTTP URL shape |

<!-- Add new decisions here as work progresses -->
