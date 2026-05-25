# Prisma + RDS (Demo Workflow)

This project uses Prisma with `DATABASE_URL` for all database access.

For the AWS demo deployment, the application is hosted on AWS Amplify and connects to Amazon RDS PostgreSQL via the same Prisma schema and migrations used locally.

## Inputs

After deploying the database stack, note these CDK outputs:

- `DbHost`
- `DbPort`
- `DbName`
- `DbUser`
- `DbSecretArn`

## Assemble DATABASE_URL

Fetch the generated password from Secrets Manager:

```bash
aws secretsmanager get-secret-value --secret-id "<DbSecretArn>"
```

Build a Prisma connection string (use SSL for RDS):

```bash
export DATABASE_URL="postgresql://<DbUser>:<PASSWORD>@<DbHost>:<DbPort>/<DbName>?sslmode=require"
```

## Apply migrations (manual)

```bash
npx prisma migrate deploy
```

## Seed demo data (manual)

```bash
npx prisma db seed
```

## Verify

```bash
npx prisma migrate status
```

