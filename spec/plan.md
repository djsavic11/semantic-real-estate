# AI Real Estate Semantic Search — Implementation Plan

## 1. Purpose

This plan defines how the project will be built.

It covers:

- sequencing
- implementation phases
- build constraints
- development workflow
- done criteria
- agent-assisted execution rules

This document is allowed to change as the project evolves.

## 2. Build Strategy

Build the project as a sequence of small vertical slices.

The app should stay runnable after each milestone.

Avoid building future phases too early.

Primary rule:

> Working vertical slice first, architecture polish second.

The detailed product specs for listing cards, property search/filtering, and property details are canonical inputs for the relevant milestones:

- `spec/listing-card.spec.md` drives listing card implementation.
- `spec/search-filtering.spec.md` drives search form, filter behavior, result pre-counts, filter chips, reset behavior, and sorting.
- `spec/property-details-page.spec.md` drives property detail page implementation.

These files replace the earlier short milestone-level assumptions for those domains. The milestones below still control sequencing and scope boundaries.

## 3. Initial Technical Stack

### Frontend

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- React Server Components where useful
- Client Components for interactive search/filter UI

### API / Backend

- tRPC
- Zod
- service layer for business logic

### Database

- PostgreSQL
- Prisma
- pgvector for the later semantic search milestone

### AI

- embedding provider abstraction
- LLM provider abstraction
- generated explanations and comparisons

### Local Development

- Docker PostgreSQL
- Prisma migrations
- seed script

## 4. Proposed Repository Structure

```text
/src
  /app
  /components
  /features
    /listings
    /search
    /comparison
  /server
    /api
    /services
    /repositories
    /lib
  /lib
  /types
/prisma
/docs
```

Future additions:

```text
/infra/cdk
/tests
```

## 5. Architecture Boundaries

### UI Layer

Responsible for:

- rendering
- layout
- user interactions
- loading and error states

Should avoid business logic.

### tRPC Layer

Responsible for:

- request validation
- typed API contracts
- procedure orchestration

Should avoid large business logic directly inside procedures.

### Service Layer

Responsible for:

- listing search logic
- embedding generation
- semantic ranking
- AI explanations
- comparison generation

### Repository Layer

Responsible for:

- Prisma queries
- database access
- vector search queries

## 6. Milestones

## Milestone 0 — Project Bootstrap

Goal: local app shell works.

Tasks:

- create Next.js project
- add TypeScript/Tailwind
- add Prisma
- add PostgreSQL Docker setup
- add tRPC
- add basic README

Done when:

- app runs locally
- database connects
- basic tRPC health check works

## Milestone 1 — Listing Data and UI

Goal: render seeded listings from database.

Tasks:

- define Prisma schema
- create migration
- create seed script with 30–50 listings
- create listing card component using `spec/listing-card.spec.md`
- create listing detail page using `spec/property-details-page.spec.md`

Done when:

- seeded listings appear in UI
- listing cards follow the required card data, visual, badge, and fallback behavior
- listing detail page follows the required structure, status handling, and minimum detail data model

## Milestone 2 — Structured Search

Goal: standard filter-based search works before AI.

Tasks:

- implement search form using `spec/search-filtering.spec.md`
- implement filters from `spec/search-filtering.spec.md`
- implement result pre-count behavior
- implement active filter chips, individual filter removal, reset all filters, and sorting
- create listings.search tRPC procedure
- query database using structured filters
- add loading and empty states

Done when:

- user can search/filter listings without semantic search
- filter behavior, result pre-counts, chips, reset behavior, and sorting match `spec/search-filtering.spec.md`

## Milestone 3 — AWS Demo Deployment

Goal: deploy the current structured-search application to AWS before semantic search.

Tasks:

- add AWS CDK app and stack structure targeting `eu-central-1`
- define AWS Amplify Hosting for the Next.js SSR app, including Next.js API routes used by tRPC
- define Amazon RDS PostgreSQL for the production demo database
- keep tRPC inside the Next.js runtime and use Prisma for server-side database access
- configure one demo environment with minimal Amplify/RDS environment configuration
- use a public RDS endpoint for this demo deployment
- document manual Prisma migration execution against RDS
- document and execute migration of existing seed/demo data into RDS
- keep the stack compatible with a later GitHub-backed Amplify CI/CD integration, without implementing GitHub integration now
- add deployment and verification notes

Done when:

- CDK can deploy the AWS demo infrastructure in `eu-central-1`
- Amplify hosts the Next.js SSR app over its default HTTPS domain
- Next.js API routes/tRPC can access RDS PostgreSQL through Prisma
- existing demo data is available in RDS
- the deployed app can run the current structured search flow
- deployment documentation covers manual CDK deploy, manual Prisma migration/data migration, required environment variables, and the deferred GitHub/Amplify CI/CD path

## Milestone 4 — Semantic Search

Goal: natural-language search works.

Tasks:

- add embedding column
- enable pgvector
- generate embeddings for seeded listings
- generate embedding for user query
- implement vector similarity search
- combine semantic ranking with structured filters

Done when:

- queries like “quiet family apartment near parks” return plausible results

## Milestone 5 — AI Explanations and Comparison

Goal: results become explainable and comparable.

Tasks:

- add LLM service abstraction
- generate match explanation per listing
- implement selected listing comparison
- add pros/cons output
- handle missing data conservatively

Done when:

- search results include useful explanations
- user can compare 2–3 listings

## Milestone 6 — Portfolio Polish

Goal: project becomes demo-ready.

Tasks:

- improve UI
- add screenshots or demo GIF
- write clear README
- add architecture diagram
- document tradeoffs
- add sample queries

Done when:

- project can be understood by an interviewer/recruiter in 3 minutes

## Milestone 7 — Production Hardening

Goal: improve the deployment architecture after the AWS demo path exists.

Tasks:

- evaluate moving RDS to private subnets
- introduce a VPC-aware backend/runtime path if private database access is required
- add GitHub-backed Amplify CI/CD
- improve environment/secrets management
- add production logging and monitoring notes

Done when:

- the demo deployment has a documented path toward a stronger production security and CI/CD posture

## Milestone 8 — Optional AG-UI / CopilotKit Layer

Goal: experiment with AI-native UX after core app works.

Tasks:

- add CopilotKit
- expose existing app actions as tools
- allow copilot to update filters
- allow copilot to run search
- allow copilot to trigger comparison
- require human confirmation for important actions

Done when:

- copilot enhances the app without replacing the normal UI

## 7. Build Constraints

- AWS demo deployment may happen before semantic search.
- Do not add semantic search, pgvector migrations, embeddings, vector ranking, or AI explanations to the AWS demo deployment milestone.
- Public RDS is allowed only for the AWS demo deployment; production hardening should revisit private database networking and VPC-aware runtime options.
- Keep AWS infrastructure in CDK and target `eu-central-1` unless the plan is changed.
- Keep the AWS demo to one environment.
- Do not implement GitHub-backed Amplify CI/CD in the AWS demo milestone, but keep the Amplify/CDK structure compatible with adding it later.
- Do not add authentication before semantic search works unless explicitly re-scoped.
- Do not add map integration in Phase 1.
- Do not add real scraping in Phase 1.
- Do not add AG-UI before the core app is demo-ready.
- Do not let AI-generated code introduce unrelated architecture.
- Keep each milestone small and reviewable.

## 8. Agent-Assisted Development Rules

Use Codex/AI for:

- scaffolding
- boilerplate
- migrations
- seed scripts
- repetitive UI
- tests
- refactors

Human should own:

- product decisions
- architecture decisions
- scope control
- UX direction
- final review

Avoid prompts like:

```text
Build the whole app.
```

Prefer prompts like:

```text
Implement Milestone 1 only:
- Prisma schema
- seed script
- listing cards using spec/listing-card.spec.md
- listing detail page using spec/property-details-page.spec.md
Do not add auth, maps, AI, or deployment changes.
```

## 9. Definition of Done Per Milestone

A milestone is done when:

- feature works end-to-end
- app runs locally
- types pass
- no unrelated scope was added
- code structure remains coherent
- README/spec/plan are updated if behavior or sequencing changed

## 10. Immediate Next Action

Continue with Milestone 3 — AWS Demo Deployment.

Do not start semantic search, AI explanations/comparison, production hardening, GitHub-backed Amplify CI/CD, or AG-UI until the AWS demo deployment milestone is complete or explicitly re-scoped.
