# CDK Infrastructure

This directory contains the AWS CDK app for the AWS demo deployment.

## Prerequisites

- AWS credentials configured locally (for deploy/diff).
- CDK bootstrap completed for the target account/region.

## Commands

From `infra/cdk/`:

- Install dependencies: `npm install`
- Typecheck: `npm run typecheck`
- Synthesize: `npm run synth`
- Deploy: `npm run deploy`
- Diff: `npm run diff`
- Destroy: `npm run destroy`

The CDK app targets region `eu-central-1`.

