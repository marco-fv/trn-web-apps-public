import type { Chain, RootAddress } from "@trnwa/app-faucet/libs/types";

export const supplyAccount = async (
	address: RootAddress,
	network: Chain,
	asset: string,
	accessToken: string
) =>
	await fetch(`/api/supplyAccount`, {
		method: "POST",
		headers: {
			Authorization: `Bearer ${accessToken}`,
		},
		body: JSON.stringify({
			asset,
			address,
			network,
		}),
	})
		.then((res) => res.json())
		.then((data) => data);
