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
- Diff all stacks: `npm run diff -- --all`
- Deploy all stacks: `npm run deploy -- --all`
- Destroy all stacks: `npm run destroy -- --all`

The CDK app targets region `eu-west-1`.

## Stacks

This CDK app contains two stacks:

- `SemanticRealstateDatabase`
- `SemanticRealstateAmplify`

Because the app has more than one stack, CDK deploy/diff/destroy commands must specify either `--all` or an explicit stack name.

Deploy only the database stack:

```bash
npm run deploy -- SemanticRealstateDatabase
```

Deploy only the Amplify stack:

```bash
npm run deploy -- SemanticRealstateAmplify
```

For the normal demo path, deploy both:

```bash
npm run deploy -- --all
```

To remove the demo infrastructure and stop ongoing resource charges:

```bash
npm run destroy -- --all
```
