import * as cdk from "aws-cdk-lib";
import { aws_ec2 as ec2, aws_rds as rds } from "aws-cdk-lib";

export class SemanticRealstateDatabaseStack extends cdk.Stack {
  public constructor(scope: cdk.App, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const allowedCidr =
      this.node.tryGetContext("dbAllowedCidr") ?? "0.0.0.0/0";

    const vpc = new ec2.Vpc(this, "DemoVpc", {
      natGateways: 0,
      maxAzs: 2,
      subnetConfiguration: [
        {
          name: "public",
          subnetType: ec2.SubnetType.PUBLIC
        }
      ]
    });

    const dbSecurityGroup = new ec2.SecurityGroup(this, "DbSecurityGroup", {
      vpc,
      description: "Demo-only Postgres access security group",
      allowAllOutbound: true
    });
    dbSecurityGroup.addIngressRule(
      ec2.Peer.ipv4(String(allowedCidr)),
      ec2.Port.tcp(5432),
      "Demo-only Postgres inbound"
    );

    const db = new rds.DatabaseInstance(this, "Postgres", {
      engine: rds.DatabaseInstanceEngine.postgres({
        version: rds.PostgresEngineVersion.VER_16_3
      }),
      instanceType: ec2.InstanceType.of(
        ec2.InstanceClass.BURSTABLE3,
        ec2.InstanceSize.MICRO
      ),
      vpc,
      vpcSubnets: { subnetType: ec2.SubnetType.PUBLIC },
      publiclyAccessible: true,
      securityGroups: [dbSecurityGroup],
      credentials: rds.Credentials.fromGeneratedSecret("postgres"),
      databaseName: "semantic_realstate",
      allocatedStorage: 20,
      backupRetention: cdk.Duration.days(1),
      deleteAutomatedBackups: true,
      deletionProtection: false,
      removalPolicy: cdk.RemovalPolicy.DESTROY
    });

    new cdk.CfnOutput(this, "DbHost", { value: db.dbInstanceEndpointAddress });
    new cdk.CfnOutput(this, "DbPort", { value: db.dbInstanceEndpointPort });
    new cdk.CfnOutput(this, "DbName", { value: "semantic_realstate" });
    new cdk.CfnOutput(this, "DbUser", { value: "postgres" });
    new cdk.CfnOutput(this, "DbSecretArn", {
      value: db.secret?.secretArn ?? "MISSING_SECRET"
    });
  }
}
