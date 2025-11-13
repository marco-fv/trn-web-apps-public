import { cleanEnv, str, url } from "envalid";

const env = cleanEnv(process.env, {
	MONGO_APP_ID: str(),
	GRAPHQL_ENDPOINT_HASURA: url(),
});

export const graphEndpointHasura = env.GRAPHQL_ENDPOINT_HASURA;

export const mongoAppId = env.MONGO_APP_ID;

export const graphEndpointMongo = `https://ap-southeast-2.aws.realm.mongodb.com/api/client/v2.0/app/${mongoAppId}/graphql`;
