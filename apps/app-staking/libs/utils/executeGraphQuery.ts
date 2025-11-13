import { RootNetwork } from "@trnwa/staking/libs/constants";

export const executeGraphQuery = async (query: string, variables: Record<string, unknown>) => {
	const fetchResponse = await fetch(RootNetwork!.GraphQlEndpoint, {
		method: "POST",
		body: JSON.stringify({
			query,
			variables,
		}),
	});

	const data = await fetchResponse.json();

	return data;
};
