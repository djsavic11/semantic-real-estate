# Amplify Hosting (Demo Workflow)

AWS Amplify Hosting uses a Git-based workflow to build and deploy SSR Next.js apps. For the demo milestone we use AWS CodeCommit as the Git provider (GitHub integration is deferred).

The CDK Amplify app is configured with `WEB_COMPUTE` hosting so Next.js SSR pages and API routes run as Amplify compute resources instead of being deployed as static-only assets.

The root `amplify.yml` writes `DATABASE_URL` to `.env.production` during the build so the Next.js server runtime can load Prisma database configuration.

## CDK outputs

After deploying the Amplify stack, note these outputs:

- `CodeCommitRepoName`
- `CodeCommitCloneUrlHttp`
- `AmplifyAppId`

## Push the app source to CodeCommit

Clone the CodeCommit repository and push the current app source to the `main` branch. Amplify will build and deploy from that branch.

## Configure runtime environment variables

In the Amplify Console, set the app/branch environment variables required by the Next.js SSR runtime:

- `DATABASE_URL` (Prisma connection string for the RDS database)

See `docs/aws-demo-prisma.md` for assembling `DATABASE_URL`.
