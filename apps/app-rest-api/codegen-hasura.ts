import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
	overwrite: true,
	// Call GRAPHQL_ENDPOINT=<endpoint> yarn workspace @trnwa/app-api gql:codegen-hasura
	schema: process.env.GRAPHQL_ENDPOINT,
	documents: "libs/queries/hasura/*.graphql",
	config: {
		fetcher: "graphql-request",
	},
	generates: {
		"libs/generated/graphql/hasura.ts": {
			plugins: ["typescript", "typescript-operations", "typescript-graphql-request"],
		},
	},
};

export default config;
