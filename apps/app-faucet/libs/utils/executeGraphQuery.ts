import { ROOT_NETWORKS } from "@trnwa/app-faucet/libs/constants";

export const executeGraphQuery = async (query: string, variables: Record<string, unknown>) => {
	const fetchResponse = await fetch(ROOT_NETWORKS.GraphQlEndpoint, {
		method: "POST",
		body: JSON.stringify({
			query,
			variables,
		}),
	});

	const data = await fetchResponse.json();

	return data;
};
