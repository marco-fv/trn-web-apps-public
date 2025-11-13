import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
	overwrite: true,
	// Call MONGO_APP_ID=<endpoint> GRAPHQL_TOKEN=<token> yarn workspace @trnwa/app-api gql:codegen-mongo
	schema: [
		{
			[`https://ap-southeast-2.aws.realm.mongodb.com/api/client/v2.0/app/${process.env.MONGO_APP_ID}/graphql`]: {
				headers: {
					Authorization: `Bearer ${process.env.GRAPHQL_TOKEN}`,
				},
			},
		},
	],
	documents: "libs/queries/mongo/*.graphql",
	config: {
		fetcher: "graphql-request",
	},
	generates: {
		"libs/generated/graphql/mongo.ts": {
			plugins: ["typescript", "typescript-operations", "typescript-graphql-request"],
		},
	},
};

export default config;
