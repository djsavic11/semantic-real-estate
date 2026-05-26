import * as cdk from "aws-cdk-lib";
import { aws_codecommit as codecommit } from "aws-cdk-lib";
import * as amplify from "@aws-cdk/aws-amplify-alpha";

export class SemanticRealstateAmplifyStack extends cdk.Stack {
  public constructor(scope: cdk.App, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const repository = new codecommit.Repository(this, "SourceRepo", {
      repositoryName: "semantic-realstate-demo"
    });

    const app = new amplify.App(this, "HostingApp", {
      platform: amplify.Platform.WEB_COMPUTE,
      sourceCodeProvider: new amplify.CodeCommitSourceCodeProvider({
        repository
      })
    });

    app.addBranch("main", {
      stage: "PRODUCTION"
    });

    new cdk.CfnOutput(this, "CodeCommitRepoName", {
      value: repository.repositoryName
    });
    new cdk.CfnOutput(this, "CodeCommitCloneUrlHttp", {
      value: repository.repositoryCloneUrlHttp
    });
    new cdk.CfnOutput(this, "AmplifyAppId", { value: app.appId });
  }
}
