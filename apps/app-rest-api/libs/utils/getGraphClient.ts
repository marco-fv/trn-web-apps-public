import { graphEndpointHasura, graphEndpointMongo } from "@trnwa/app-rest-api/libs/config";
import {
	getSdk as getHasura,
	type Sdk as Hasura,
} from "@trnwa/rest-api/libs/generated/graphql/hasura";
import {
	getSdk as getMongo,
	type Sdk as Mongo,
} from "@trnwa/rest-api/libs/generated/graphql/mongo";
import { GraphQLClient } from "graphql-request";

type ClientType = "hasura" | "mongo";

type Client<T extends ClientType> = T extends "hasura" ? Hasura : T extends "mongo" ? Mongo : never;

export function getGraphClient<T extends ClientType>(type: ClientType) {
	switch (type) {
		case "hasura":
			return getHasura(new GraphQLClient(graphEndpointHasura)) as Client<T>;
		case "mongo":
			return getMongo(new GraphQLClient(graphEndpointMongo)) as Client<T>;
		default:
			throw new Error(`Unknown client type: ${type}`);
	}
}
