import { ENVIRONMENTS } from "@futureverse/auth";
import { ApiPromise, WsProvider } from "@polkadot/api";
import { ironOptions } from "@trnwa/app-faucet/libs/constants";
import { FAUCET_ACCOUNT_SEEDS, ROOT_NETWORKS } from "@trnwa/faucet/libs/constants";
import {
	checkClaimed,
	getFaucetAccount,
	getSupplyAccountExtrinsic,
	submitExtrinsic,
} from "@trnwa/faucet/libs/utils";
import { withIronSessionApiRoute } from "iron-session/next";
import type { NextApiRequest, NextApiResponse } from "next";

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
	const { method, headers } = req;

	const authHeader = headers.authorization;
	if (!authHeader?.startsWith("Bearer")) {
		return res.status(401).json({
			userHash: null,
			error: "Authorization header missing or malformed",
		});
	}

	switch (method) {
		case "POST":
			try {
				// This will always be staging because the faucet only exists on
				// testnet
				const response = await fetch(`${ENVIRONMENTS["staging"].idpURL}/me`, {
					method: "GET",
					headers: {
						Authorization: authHeader,
					},
				});

				if (!response.ok) {
					return res.status(response.status).json({
						userHash: null,
						error: `Failed to fetch user data: ${response.statusText}`,
					});
				}

				const { futurepass } = await response.json();
				if (!futurepass) {
					return res.status(400).json({
						userHash: null,
						error: "Missing FuturePass in response",
					});
				}

				const { address, network, asset } = JSON.parse(req.body);

				if (!asset) return returnError(res, "asset param not provided");
				if (!address) return returnError(res, "address param not provided");
				if (!network) return returnError(res, "network param not provided");

				const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
				const hasClaimedRecently = await checkClaimed(address, twentyFourHoursAgo, asset);
				if (hasClaimedRecently) return returnError(res, "Already claimed in last 24h");

				const rootApi = await ApiPromise.create({
					provider: new WsProvider(ROOT_NETWORKS.ApiUrl.InWebSocket),
					types: {
						AccountId: "EthereumAccountId",
						AccountId20: "EthereumAccountId",
						AccountId32: "EthereumAccountId",
						Address: "AccountId",
					},
				});
				await rootApi.isReady;

				const result = await submitExtrinsic(
					getSupplyAccountExtrinsic(rootApi, asset, address),
					await getFaucetAccount(rootApi, asset, network, FAUCET_ACCOUNT_SEEDS)
				);
				await rootApi.disconnect();

				return res.status(200).json({ success: true, result });
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
			} catch (err: any) {
				return returnError(res, err?.message ?? err);
			}
		default:
			res.setHeader("Allow", ["POST"]);
			res.status(405).end(`Method ${method} Not Allowed`);
	}
};

const returnError = (res: NextApiResponse, error: string) =>
	res.status(400).json({ success: false, error });

export default withIronSessionApiRoute(handler, ironOptions);
