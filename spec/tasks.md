# Tasks

**Scope**: This file tracks what to work on and records non-obvious decisions. No behavior rules. No implementation details beyond task descriptions.

States: **Todo** | **Doing** | **Blocked** | **Done**

Checkbox markers: **Todo** `[ ]` | **Doing** `[~]` | **Blocked** `[!]` | **Done** `[x]`

---

## Tasks

## Completed

Detailed completed task bodies are archived in `spec/tasks.archive.md`.

| Task | Summary | Archived |
| ---- | ------- | -------- |
| T-1 | Scaffold the Next.js app shell | `spec/tasks.archive.md` |
| T-2 | Add local PostgreSQL Docker setup | `spec/tasks.archive.md` |
| T-3 | Add Prisma baseline and database connectivity | `spec/tasks.archive.md` |
| T-4 | Add tRPC health check | `spec/tasks.archive.md` |
| T-5 | Update basic project onboarding | `spec/tasks.archive.md` |

## Active Queue

### T-6 — Define listing Prisma data model

State: Done [x]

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

State: Done [x]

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

State: Done [x]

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

State: Done [x]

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

State: Done [x]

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

State: Done [x]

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

- Keep the recommendation logic simple and local to the repository/service layer so the semantic search milestone can replace or augment it later.

### T-12 — Provide seeded listing photos

State: Done [x]

Milestone: Milestone 1 — Listing Data and UI

Goal: Ensure seeded listings render with non-broken photo URLs for both listing cards and the details gallery.

Spec references:

- `spec/spec.md` section 11: the application should work with seeded listing data.
- `spec/listing-card.spec.md`: cards can render a cover image when available; should not show broken images.
- `spec/property-details-page.spec.md`: gallery uses ordered images and the first image is the cover; missing images should degrade cleanly.
- `spec/plan.md` Milestone 1: seeded listings should be demoable.

In scope:

- Add a lightweight, deterministic way to serve sample images for seeded `ListingPhoto.url` values.
- Update the seed script photo URLs if needed so they match the served sample images.

Out of scope:

- Real photos, external image hosting, AI-generated images at runtime, and full-screen gallery UX.

Acceptance checks:

- Listing cards render a non-broken cover image when `photoCount > 0`.
- Listing detail gallery renders thumbnails and the selected photo when photos exist.

Suggested verification:

- `npm run lint`
- `npm run typecheck`
- `npm run build`
- Manual browser check of a listing with photos.

### T-13 — Add AI-generated seed image pool

State: Done [x]

Milestone: Milestone 1 — Listing Data and UI

Goal: Replace placeholder seed images with a small pool of realistic, AI-generated photos to improve the demo feel.

Spec references:

- `spec/spec.md` section 11: seeded listing data should be demoable and repeatable locally.
- `spec/listing-card.spec.md`: cards can show a cover photo when available; should not show broken images.
- `spec/property-details-page.spec.md`: gallery photos are ordered and should feel like real listing media.

In scope:

- Add a small set of realistic sample listing photos to the repo under a deterministic path.
- Wire the seed script so listings pick images deterministically from that pool.

Out of scope:

- Generating unique photos per listing, external hosting/CDN, and real photos.

Acceptance checks:

- Seeded listings with photos render real images on cards and in the details gallery.
- The pool size is small enough to keep the repo reasonable.

Suggested verification:

- `npx prisma db seed`
- Manual browser check of at least 2 listings with photos.

Notes:

- `npx prisma db seed` fails if PostgreSQL isn't running locally (`localhost:5432`).

### T-14 — Align listing schema with structured filters

State: Done [x]

Milestone: Milestone 2 — Structured Search

Goal: Extend the listing data model and seed data so Milestone 2 filters can be represented and queried.

Spec references:

- `spec/spec.md` section 6: structured filters narrow results alongside semantic search.
- `spec/search-filtering.spec.md`: filter fields and supported values.
- `spec/plan.md` Milestone 2: implement filters and database queries before semantic search.

In scope:

- Update `prisma/schema.prisma` to support Milestone 2 filter fields (sale/rent price ranges, rooms, furnishing, heating, registration, basic media flags, advertiser type, basic parking booleans/pricing, etc.).
- Align enum taxonomies where needed to match `spec/search-filtering.spec.md` (e.g. property types and registration status naming), while keeping Milestone 1 UI functioning.
- Update `prisma/seed.mjs` so seeded listings populate the new fields deterministically.
- Add and apply a Prisma migration for the schema changes.

Out of scope:

- Semantic search fields (pgvector/embeddings), AI explanations, comparison, authentication, scraping, and map/travel-time distance search.

Acceptance checks:

- Prisma schema validates and migrations apply cleanly.
- Seed runs deterministically and produces non-empty values for the new filter fields.

Suggested verification:

- `npx prisma validate`
- `npx prisma migrate dev`
- `npx prisma db seed`
- `npm run typecheck`

Implementation notes:

- Keep distance-search (`distanceSearch.*`) out of the database for Milestone 2; it requires external routing data and is deferred.

### T-15 — Add structured search + pre-count API

State: Done [x]

Milestone: Milestone 2 — Structured Search

Goal: Provide typed server-side querying for filtered listing results and a fast pre-count for the “Show N listings” button.

Spec references:

- `spec/spec.md` sections 6 and 11: filters constrain candidates and must work on seeded data.
- `spec/search-filtering.spec.md` section “Search results pre-count”: count updates on filter changes, results update on search click.
- `spec/search-filtering.spec.md` section “Results sorting”: supported sort keys.
- `spec/plan.md` sections 5 and 6: keep tRPC thin and use service/repository layers.

In scope:

- Define a Zod input schema for Milestone 2 filters + sorting (transaction type, property type, location basics, price/rent, area, rooms, and other supported fields that exist in the schema).
- Add repository functions for:
  - `count` given filters (pre-count)
  - `search` given filters + sorting + pagination limit
- Add service functions that shape results into the existing listing-card DTO model.
- Add tRPC procedures (e.g. `listings.search` and `listings.preCount`) that orchestrate validation and call the service layer.

Out of scope:

- Natural-language search, vector similarity, AI ranking, “recommended” semantic scoring, and distance search routing.

Acceptance checks:

- Pre-count returns a number consistent with the filtered search results.
- Sorting keys from the spec are accepted and deterministically applied.
- Unknown listing IDs / invalid inputs return validated errors, not server crashes.

Suggested verification:

- `npm run lint`
- `npm run typecheck`
- `npm run build`

Implementation notes:

- For Milestone 2, treat `sortBy: recommended` as a deterministic non-semantic fallback (e.g. promoted-first + newest) until Milestone 4 replaces it with semantic ranking.

### T-16 — Build the structured search UI shell

State: Done [x]

Milestone: Milestone 2 — Structured Search

Goal: Add a search form that updates the pre-count on filter changes and executes a search only when the user clicks the search button.

Spec references:

- `spec/search-filtering.spec.md` section “Search results pre-count”: count refresh behavior and search button label.
- `spec/search-filtering.spec.md`: transaction type, property type, and basic filters.
- `spec/spec.md` section 4: search page primary flow.

In scope:

- Add UI for transaction type selection and property type selection.
- Add a minimal location selector compatible with seeded data (start with city + optional neighborhood).
- Add price/rent, area, and rooms filters.
- Show the live pre-count label (e.g. “Show N listings”) and keep the results list unchanged until search is executed.
- Render search results using the existing listing card component.

Out of scope:

- Persisting filter state to the URL, map UI, distance search, and AI explanations.

Acceptance checks:

- Changing any filter updates the pre-count without re-querying the full results list.
- Clicking the search button updates the results list to match the current filters.

Suggested verification:

- `npm run lint`
- `npm run typecheck`
- `npm run build`
- Manual browser check: change filters, observe pre-count, click search, observe results change.

### T-17 — Add advanced filters + chips + reset

State: Done [x]

Milestone: Milestone 2 — Structured Search

Goal: Implement the remaining Milestone 2 filters and the UX affordances for active filters and removing/resetting them.

Spec references:

- `spec/search-filtering.spec.md` “Behavior”: active filter chips, individual removal, reset all.
- `spec/search-filtering.spec.md`: furnishing, heating, parking/garage, availability, advertiser, media flags, registration status, and other listed filters.

In scope:

- Add UI controls for the remaining filter fields supported by the schema.
- Show active filters as chips.
- Allow removing a filter via its chip.
- Add “Reset all” behavior.
- Ensure chips reflect the form state both before and after search execution.

Out of scope:

- Distance search routing/travel time and semantic “recommended” ranking.

Acceptance checks:

- Chips accurately summarize active filters.
- Removing a chip clears the underlying filter and updates the pre-count.
- Reset all clears filters to defaults and updates pre-count.

Suggested verification:

- `npm run lint`
- `npm run typecheck`
- `npm run build`
- Manual browser check: apply multiple filters, remove one, reset all.

### T-18 — Add sorting controls and behavior

State: Done [x]

Milestone: Milestone 2 — Structured Search

Goal: Allow the user to change result ordering using the sort keys defined in the filtering spec.

Spec references:

- `spec/search-filtering.spec.md` section “Results sorting”: sort key list and default.

In scope:

- Add a sort selector (default `recommended`).
- Apply sorting to the displayed results via the search API.
- Ensure sorting changes update the result ordering without breaking the pre-count behavior.

Out of scope:

- Semantic “recommended” ranking, vector similarity, and AI explanations.

Acceptance checks:

- Changing sort order changes result ordering deterministically.
- All spec-defined sort keys are accepted by the UI and API.

Suggested verification:

- `npm run lint`
- `npm run typecheck`
- `npm run build`
- Manual browser check: change sort and observe ordering changes.

### T-19 — Add basic/advanced toggle and remove video/tour/floor-plan filters

State: Done [x]

Milestone: Milestone 2 — Structured Search

Goal: Keep the search UI scannable by showing basic filters by default, and remove video / virtual tour / floor plan filtering from both UI and data model.

Spec references:

- `spec/search-filtering.spec.md` “Behavior”: filters update pre-count; results update on search click.
- `spec/search-filtering.spec.md` “Media filters”: keep only `hasPhotos` for now.
- `spec/listing-card.spec.md` “Badges”: remove the video badge while video metadata is out of scope.

In scope:

- Add a basic/advanced UI toggle; advanced section hidden by default.
- Remove `hasVideo`, `hasVirtualTour`, and `hasFloorPlan` from Prisma schema, seed data, and structured search input handling.
- Keep `hasPhotos` media filtering.

Out of scope:

- Distance search, semantic ranking, and AI explanations.

Acceptance checks:

- Advanced filters are hidden by default and can be toggled open/closed.
- Video/virtual tour/floor plan do not appear in UI, seed data, or database schema.

Suggested verification:

- `npm run lint`
- `npm run typecheck`
- `npm run build`
- `npx prisma migrate dev`
- `npx prisma db seed`

Notes:

- `prisma migrate dev` cannot run non-interactively when data-loss prompts are required; this task uses `prisma migrate deploy` to apply the drop-column migration after generating it locally.

---

### T-20 — Add “All” property type option

State: Done [x]

Milestone: Milestone 2 — Structured Search

Goal: Allow selecting an “All” option for property type so results can include all property types.

Spec references:

- `spec/search-filtering.spec.md` “Property type”: adds `all` option and defines behavior.

In scope:

- Add an “All” option to the property type selector in the structured search UI.
- Ensure selecting “All” does not send a `propertyType` filter to the search/pre-count APIs.
- Keep default `propertyType = apartment` unchanged.

Out of scope:

- Changing the default property type.
- Changing the database schema or backfilling listing property types.

Acceptance checks:

- Selecting “All” yields mixed property types (when the dataset contains multiple types).
- Pre-count and search results behave consistently with “All” selected.

Suggested verification:

- `npm run lint`
- `npm run typecheck`
- `npm run build`
- Manual browser check: select “All”, observe mixed types.

### T-21 — Expand seed data to 100–200 listings + extend seed image pool (budget-safe)

State: Done [x]

Milestone: Milestone 1/2 support — Demo data quality

Goal: Improve demo richness by increasing the number and variety of seeded listings, and extend the photo pool without incurring AI image generation cost.

Spec references:

- `spec/spec.md` section 11: the app should work with seeded listing data.
- `spec/listing-card.spec.md`: seed data should cover required and fallback states.

In scope:

- Expand the deterministic listing variant generator to seed ~100–200 listings.
- Generate a small set of additional “seed-real” image variants locally from existing images (no new AI generation), and update the deterministic mapping pool size accordingly.
- Keep seed output deterministic and repeatable.

Out of scope:

- New listing fields or schema changes.
- Semantic embeddings or search indexing.

Acceptance checks:

- `npm run db:seed` seeds ~100–200 listings successfully.
- Listing cards render with a wider variety of property types, statuses, and photo/no-photo cases.

Suggested verification:

- `npm run db:seed`
- `npm run typecheck`
- Manual browser check: load home and scroll results.

### T-22 — Add AWS CDK app skeleton for eu-central-1

State: Done [x]

Milestone: Milestone 3 — AWS Demo Deployment

Goal: Add the infrastructure-as-code foundation for the AWS demo deployment; implements spec change from 2026-05-26.

Spec references:

- `spec/spec.md` section 11: the app must remain deployable as Next.js SSR with server-side tRPC/Prisma database access.
- `spec/plan.md` Milestone 3: AWS demo deployment targets `eu-central-1` and uses CDK.

In scope:

- Add an AWS CDK app under the planned infrastructure directory.
- Configure the stack region as `eu-central-1`.
- Add package scripts or documented commands needed to synthesize and deploy the CDK stack manually.
- Keep the structure ready for later Amplify GitHub integration without adding it now.

Out of scope:

- GitHub-backed Amplify CI/CD, semantic search infrastructure, production private networking hardening, and application feature changes.

Acceptance checks:

- CDK can synthesize the stack locally.
- The CDK app has a clear stack boundary for Amplify and RDS resources.

Suggested verification:

- CDK synth command documented by the task implementation.
- `npm run typecheck`

### T-23 — Define demo RDS PostgreSQL stack

State: Done [x]

Milestone: Milestone 3 — AWS Demo Deployment

Goal: Provision the RDS PostgreSQL database needed by the deployed demo app; implements spec change from 2026-05-26.

Spec references:

- `spec/spec.md` section 11: PostgreSQL access goes through server-side Prisma only.
- `spec/plan.md` Milestone 3 and build constraints: use Amazon RDS PostgreSQL with a public endpoint for the demo deployment.

In scope:

- Add CDK resources for a demo Amazon RDS PostgreSQL instance.
- Configure public accessibility for the demo database.
- Define minimal security group/database settings appropriate for a demo.
- Output or document the connection values needed to assemble the production `DATABASE_URL`.

Out of scope:

- Private RDS networking, NAT/VPC endpoint production hardening, pgvector enablement, semantic embeddings, and automated backups beyond simple demo-safe defaults unless required by AWS.

Acceptance checks:

- CDK synth includes an RDS PostgreSQL instance.
- The database configuration is clearly marked as demo-oriented public RDS.
- The generated outputs/documentation are enough to run Prisma migrations manually.

Suggested verification:

- CDK synth command documented by the task implementation.

### T-24 — Configure Prisma production database workflow

State: Done [x]

Milestone: Milestone 3 — AWS Demo Deployment

Goal: Define the manual Prisma migration workflow for the RDS-backed demo deployment; implements spec change from 2026-05-26.

Spec references:

- `spec/spec.md` section 11: server-side Prisma is the only database access path.
- `spec/plan.md` Milestone 3: Prisma migrations against RDS are manual for this milestone.

In scope:

- Add or document production-safe Prisma commands for applying existing migrations to RDS.
- Document required environment variables for running migrations locally against the RDS database.
- Confirm the current Prisma schema remains compatible with the AWS demo deployment.

Out of scope:

- Automated migration jobs, GitHub Actions, Amplify build-time migrations, semantic search migrations, and schema changes unrelated to deployment.

Acceptance checks:

- A human can follow the documented workflow to run existing Prisma migrations against RDS.
- Migration commands avoid accidental local/prod confusion as much as practical for a manual demo workflow.

Suggested verification:

- `npx prisma validate`
- Documentation review of the migration steps.

### T-25 — Define Amplify Hosting stack for Next.js SSR

State: Done [x]

Milestone: Milestone 3 — AWS Demo Deployment

Goal: Configure AWS Amplify Hosting for the current Next.js SSR app and tRPC API routes; implements spec change from 2026-05-26.

Spec references:

- `spec/spec.md` section 11: the app deploys as Next.js SSR with tRPC procedures running server-side.
- `spec/plan.md` Milestone 3: Amplify hosts the Next.js SSR app with default HTTPS, API routes, CDN, and autoscaling.

In scope:

- Add CDK resources/configuration for an Amplify-hosted Next.js app where practical.
- Define the build settings needed for the current Next.js application.
- Configure minimal environment variables needed by the deployed app, including database connectivity placeholders.
- Preserve a path for later GitHub-backed Amplify CI/CD without adding GitHub integration now.

Out of scope:

- Custom domain, multiple environments, GitHub connection, GitHub Actions, authentication, and semantic search deployment.

Acceptance checks:

- Amplify hosting configuration is represented in CDK or clearly documented where a one-time manual AWS step is unavoidable.
- The build settings match the current Next.js app.
- Required runtime environment variables are documented.

Suggested verification:

- CDK synth command documented by the task implementation.
- `npm run build`

### T-26 — Add manual data migration path to RDS

State: Done [x]

Milestone: Milestone 3 — AWS Demo Deployment

Goal: Provide a repeatable way to get existing demo listing data into the RDS database; implements spec change from 2026-05-26.

Spec references:

- `spec/spec.md` section 11: the app works with seeded listing data and supports intermediate structured-search demos.
- `spec/plan.md` Milestone 3: existing demo data must be available in RDS.

In scope:

- Document or script the approved manual process for populating RDS with the current deterministic seed/demo data.
- Ensure the process is compatible with existing Prisma seed behavior or explicitly documents any RDS-specific differences.
- Include verification steps for confirming the deployed database has listing records.

Out of scope:

- Real scraping, production data import pipelines, ongoing sync, and semantic embedding generation.

Acceptance checks:

- A fresh RDS database can be populated with demo listing data after migrations.
- The verification path confirms non-empty listing data before app verification.

Suggested verification:

- `npm run db:seed` against a configured RDS `DATABASE_URL`
- A documented Prisma/query check for listing count.

### T-27 — Document and verify AWS demo deployment

State: Blocked [!]

Blocker: CDK deploy/diff requires AWS credentials and an AWS account context; this agent environment cannot resolve an AWS account.

Milestone: Milestone 3 — AWS Demo Deployment

Goal: Complete the AWS demo deployment by documenting and verifying the deployed app end-to-end; implements spec change from 2026-05-26.

Spec references:

- `spec/spec.md` section 11: intermediate demos may use structured search before semantic search.
- `spec/plan.md` Milestone 3 done criteria: deployed Amplify app reaches RDS through Prisma and supports current structured search.

In scope:

- Add deployment documentation covering CDK deploy, Amplify hosting, environment variables, manual Prisma migration, data migration, and verification.
- Verify the deployed Amplify default HTTPS URL loads the app.
- Verify the deployed tRPC/Next.js server-side runtime can query RDS through Prisma.
- Verify the current structured search flow works against RDS data.
- Note the deferred GitHub/Amplify CI/CD path and production hardening follow-ups.

Out of scope:

- Custom domains, multiple environments, automated CI/CD, private RDS migration, semantic search, and AI explanations/comparison.

Acceptance checks:

- Documentation is sufficient to reproduce the demo deployment manually.
- The deployed app can be demoed from the Amplify default domain.
- Current structured search returns RDS-backed results.

Suggested verification:

- Manual browser check of the Amplify URL.
- Health/API check if available in the deployed app.
- Structured search check against known seeded data.

### T-28 — Retarget AWS CDK demo deployment to eu-west-1

State: Done [x]

Milestone: Milestone 3 — AWS Demo Deployment

Goal: Align the AWS demo deployment region with the updated plan target `eu-west-1`; implements spec change from 2026-05-26.

Spec references:

- `spec/spec.md` section 11: the app remains deployable as a Next.js SSR application with server-side Prisma database access.
- `spec/plan.md` Milestone 3: AWS demo deployment now targets `eu-west-1`.
- `spec/plan.md` section 7: AWS infrastructure remains in CDK and targets the planned region.

In scope:

- Update the CDK app environment region from `eu-central-1` to `eu-west-1`.
- Refresh or remove stale CDK context tied to `eu-central-1` if it affects synthesis or deployment.
- Update AWS demo documentation that instructs humans to bootstrap, deploy, or verify in `eu-central-1`.
- Keep the existing Amplify, CodeCommit, RDS, Prisma migration, and data migration approach unchanged.

Out of scope:

- Deploying the stack, changing AWS account, changing database topology, adding private networking, adding GitHub-backed Amplify CI/CD, or implementing semantic search.

Acceptance checks:

- CDK app and docs consistently target `eu-west-1` for the AWS demo deployment.
- CDK synthesis succeeds after the region change.
- Existing application build behavior is unchanged.

Suggested verification:

- `npm run typecheck`
- `npm run synth`
- `npm run diff` if AWS credentials and bootstrap context are available for `eu-west-1`.

### T-29 — Enrich seed corpus for semantic search PoC

State: Done [x]

Milestone: Pre-Milestone 4 — Semantic Search corpus preparation

Goal: Improve the deterministic seed data so natural-language semantic search has a richer, more realistic corpus to rank before embeddings are generated.

Spec references:

- `spec/spec.md` sections 2, 3, and 13: semantic search should understand natural-language preferences such as quiet neighborhoods, family fit, parks/schools, pets, value, and move-in readiness.
- `spec/spec.md` section 10: AI behavior must stay grounded in listing data and avoid inventing missing facts.
- `spec/spec.md` section 11: the app should work with seeded listing data and support repeatable local development.
- `spec/plan.md` Milestone 4: semantic search will generate embeddings for seeded listings and return plausible results for queries like “quiet family apartment near parks”.

In scope:

- Update `prisma/seed.mjs` so it seeds up to about 200 deterministic listings.
- Enrich listing titles/descriptions with semantic intent signals for PoC queries, including quiet family apartments near parks/schools, student studios near transport or universities, pet-friendly rentals, move-in-ready homes, work-from-home layouts, good-value listings, luxury new-builds, renovation/investor opportunities, small office spaces, and weekend-house land plots.
- Add near-match and poor-match records so semantic ranking can demonstrate meaningful differences instead of only obvious matches.
- Keep apartments for sale and rent as the clear majority of seeded records.
- Keep scarce property types, especially garage/parking and land, intentionally rare so they remain edge cases instead of dominating search results.
- Preserve deterministic output and existing photo/no-photo fallback coverage.

Out of scope:

- Adding embedding columns, pgvector migrations, vector indexes, query embeddings, semantic ranking, or AI explanations.
- Adding new listing schema fields unless a separate spec/plan change is approved.
- Importing real scraped listings or using external data sources.
- Increasing the seed image pool with new AI-generated images.

Acceptance checks:

- `npm run db:seed` creates no more than about 200 listings successfully.
- Seeded data contains enough semantically rich descriptions to support demo queries for family, student, pet-friendly, parking, investor, renovation, work-from-home, luxury, budget, and transport-oriented intents.
- Apartments for sale/rent make up the dominant share of records, while garage/parking and land records remain a small minority.
- Existing structured search/filter demos continue to have varied statuses, prices, locations, photos, and fallback cases.

Suggested verification:

- `npm run db:seed`
- `npm run typecheck`
- Manual spot-check of seeded records for expected semantic scenarios and property-type distribution.

Implementation notes:

- Prefer deterministic archetype/template generation over ad hoc random text so the semantic PoC remains repeatable locally and on RDS.
- This task should be completed before Milestone 4 embedding generation so the initial embedding corpus represents the final PoC demo scenarios.

## Decisions

Record non-obvious trade-offs that git commit messages don't capture. Format: `D-N (T-N): chose X over Y because Z`.

| ID  | Task | Decision                     |
| --- | ---- | ---------------------------- |
| D-1 | T-1  | chose `--webpack` scripts over Turbopack because `next build` with Turbopack fails in this environment (`Operation not permitted` during CSS processing) |
| D-2 | T-5  | added `GET /api/health` as a convenience wrapper over the tRPC health procedure so humans can verify health from a browser/curl without knowing the tRPC HTTP URL shape |
| D-3 | T-7  | chose an ESM seed script (`prisma/seed.mjs`) wired via `package.json` so seeding runs with plain Node and passes the repo's ESLint rules without adding ts-node/tsx |
| D-4 | T-8  | chose to disable `tsc` incremental mode in `npm run typecheck` because the incremental cache could reference missing `.next/types/*` files and break typechecking |
| D-5 | T-9  | chose to force the home page dynamic (`dynamic = "force-dynamic"`) so it can read from the database at request time without failing during `next build` prerendering |
| D-6 | T-10 | kept Next.js route `params` typed as `Promise<{ id: string }>` (and awaited it) because `next typegen` in Next 16.2.6 expects async params for App Router page props in this repo |
| D-7 | T-12 | served seeded listing photos via a deterministic `/seed/[listingId]/[index]` route (SVG placeholder) instead of committing many binary image files, keeping the repo small and the seed repeatable |
| D-8 | T-13 | committed a small pool (12) of AI-generated photos under `public/seed-real/` and mapped seeded listings to them deterministically, trading per-listing uniqueness for repo size and repeatability |
| D-9 | T-11 | implemented similar-listings ranking in the service layer (deterministic sort by neighborhood match, then price/area deltas) to keep Prisma queries simple and easy to replace with vector similarity later |
| D-10 | T-14 | kept legacy `parking`, `availability`, `heating`, and `furnishing` columns (adding new structured columns alongside) to avoid destructive migrations while still enabling Milestone 2 filter querying |
| D-11 | T-21 | generated additional `public/seed-real/` images as local deterministic variants (crop/flip) to avoid extra AI image generation cost while still increasing visual variety |
| D-12 | T-23 | accepted a public RDS PostgreSQL endpoint for the AWS demo so Amplify-hosted Next.js SSR/API routes can reach Prisma without introducing a separate VPC-aware backend; later production hardening should revisit private database networking |
| D-13 | T-25 | deferred GitHub-backed Amplify CI/CD for this milestone while keeping the CDK/Amplify structure compatible with adding a GitHub source and branch deployment later |
| D-14 | T-22 | chose `ts-node` over `tsx` for the CDK app runner because `tsx` attempted to create an IPC pipe that is blocked in this environment (`EPERM`) |
| D-15 | T-23 | made the public Postgres inbound CIDR configurable via CDK context (`dbAllowedCidr`), defaulting to `0.0.0.0/0`, so the demo can be tightened without code changes |
| D-16 | T-25 | used CodeCommit as the Amplify source provider so the milestone can deploy without GitHub integration while still using Amplify's required Git-based workflow for Next.js SSR |
| D-17 | T-28 | retargeted the AWS demo region to `eu-west-1` because the local AWS login/bootstrap context is aligned there for this deployment attempt |
| D-18 | T-29 | replaced the generic seed variant loop with deterministic semantic archetypes so the future embedding corpus reflects intentional query scenarios and keeps apartments dominant without relying on random text generation |

<!-- Add new decisions here as work progresses -->
