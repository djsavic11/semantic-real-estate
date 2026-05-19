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

---

## Decisions

Record non-obvious trade-offs that git commit messages don't capture. Format: `D-N (T-N): chose X over Y because Z`.

| ID  | Task | Decision                     |
| --- | ---- | ---------------------------- |
| D-1 | T-1  | chose `--webpack` scripts over Turbopack because `next build` with Turbopack fails in this environment (`Operation not permitted` during CSS processing) |
| D-2 | T-5  | added `GET /api/health` as a convenience wrapper over the tRPC health procedure so humans can verify health from a browser/curl without knowing the tRPC HTTP URL shape |

<!-- Add new decisions here as work progresses -->
