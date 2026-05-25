# Demo Data Migration (Local -> RDS)

The AWS demo uses the existing Prisma migrations and deterministic seed to populate the RDS database.

## Steps

1. Assemble `DATABASE_URL` for the RDS database (see `docs/aws-demo-prisma.md`).
2. Apply migrations:

```bash
export DATABASE_URL="..."
./node_modules/.bin/prisma migrate deploy
```

3. Seed demo data:

```bash
export DATABASE_URL="..."
./node_modules/.bin/prisma db seed
```

## Verify listing count

```bash
export DATABASE_URL="..."
node scripts/db-count-listings.mjs
```
