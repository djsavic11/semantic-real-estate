# AI Real Estate Semantic Search

Demo-able real estate search app that combines natural-language search, structured filters, semantic retrieval, and AI-generated explanations.

Product spec: `spec/spec.md`  
Build plan: `spec/plan.md`  
Work queue: `spec/tasks.md`

## Prerequisites

- Node.js + npm (see `package.json` engines implied by the project; Node 20+ recommended)
- Docker Desktop (for local PostgreSQL)

## Local Setup

1. Install dependencies:
   - `npm install`

2. Start PostgreSQL:
   - `docker compose up -d`

3. Create a local env file:
   - `cp .env.example .env`

4. Generate Prisma client:
   - `npx prisma generate`

## Run

- Start the dev server:
  - `npm run dev`

- Open the app:
  - `http://localhost:3000`

## Database Browser

- Open Prisma Studio to inspect the local database:
  - `npx prisma studio`

- Prisma Studio will start a local web UI where you can browse tables such as `Listing` and `ListingPhoto`.

## Health Check

- API health (tRPC-backed convenience route):
  - `http://localhost:3000/api/health`

If PostgreSQL is not running or `DATABASE_URL` is not set, the health route should fail (by design).

## Deferred Features (not implemented yet)

- Listing schema + seeded data
- Search UI, filters, sorting, chips
- Property cards and details page
- Semantic search with pgvector
- AI explanations and comparison
