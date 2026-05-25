# AWS Demo Deployment (Manual)

This document describes a manual deployment path for the AWS demo milestone:

- Hosting: AWS Amplify (Next.js SSR + API routes)
- Database: Amazon RDS PostgreSQL (public endpoint for demo)
- Infra: AWS CDK (TypeScript)

## Prerequisites

- AWS credentials configured locally for the target account.
- CDK bootstrap completed for `eu-central-1`.
- Node.js tooling available to run the CDK app.

## 1) Deploy infrastructure (CDK)

From `infra/cdk/`:

```bash
npm install
npm run synth
```

Optionally tighten the public database inbound rule:

```bash
npm run deploy -- --all -c dbAllowedCidr="<your-ip>/32"
```

Or deploy with the default demo CIDR (`0.0.0.0/0`):

```bash
npm run deploy -- --all
```

## 2) Push app source to CodeCommit

The Amplify app is connected to a CodeCommit repository created by the CDK stack.

Use the `CodeCommitCloneUrlHttp` output from the CDK deployment, then push the current app source to the `main` branch.

## 3) Configure Prisma/RDS connectivity

Assemble `DATABASE_URL` from the database stack outputs and the generated Secrets Manager password.

Follow:

- `docs/aws-demo-prisma.md` (connection string + migrations + seed)
- `docs/aws-demo-data-migration.md` (seed + listing count verification)

## 4) Configure Amplify environment variables

In the Amplify Console, set:

- `DATABASE_URL`

Trigger a redeploy if needed after updating env vars.

## 5) Verify the deployment

Verify from the Amplify default domain:

- Home page loads and renders listings.
- Structured search runs and returns results.
- Health endpoint responds: `/api/health`.

