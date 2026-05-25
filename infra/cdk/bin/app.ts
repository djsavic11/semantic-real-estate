import * as cdk from "aws-cdk-lib";
import { SemanticRealstateAmplifyStack } from "../lib/amplify-stack";
import { SemanticRealstateDatabaseStack } from "../lib/database-stack";

const app = new cdk.App();

const env: cdk.StackProps["env"] = process.env.CDK_DEFAULT_ACCOUNT
  ? { account: process.env.CDK_DEFAULT_ACCOUNT, region: "eu-central-1" }
  : { region: "eu-central-1" };

new SemanticRealstateDatabaseStack(app, "SemanticRealstateDatabase", { env });
new SemanticRealstateAmplifyStack(app, "SemanticRealstateAmplify", { env });
