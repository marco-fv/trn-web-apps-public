import {
	fetchRealmToken,
	getGraphClient,
	getMixedCases,
	validateAddress,
	validateNumbers,
	withMethodGuard,
} from "@trnwa/rest-api/libs/utils";
import type { NextApiRequest, NextApiResponse } from "next";

/**
 * @swagger
 * /v1/ethBridge/{address}:
 *   get:
 *     summary: ETH Transactions - By `address`
 *     parameters:
 *       - name: address
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *       - name: direction
 *         in: query
 *         required: false
 *         schema:
 *           $ref: "#/components/schemas/TxDirection"
 *       - name: limit
 *         in: query
 *         required: false
 *         schema:
 *           type: number
 *         description: Defaults to 10
 *     responses:
 *       200:
 *         description: ETH transactions for the provided address
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/AddressEthTransactions"
 *       500:
 *         description: Unexpected error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Error"
 */
async function handler(req: NextApiRequest, res: NextApiResponse) {
	try {
		const { address, direction, limit } = req.query;
		validateAddress(address);
		validateNumbers({ limit });

		let ethDeposits;
		let ethWithdrawals;
		const params = {
			address: getMixedCases(address as string),
			limit: Number(limit ?? 10),
		};
		const headers = {
			Authorization: `Bearer ${await fetchRealmToken()}`,
		};
		const { GetAddressEthTransactions, GetAddressEthDeposits, GetAddressEthWithdrawals } =
			getGraphClient<"mongo">("mongo");

		switch (direction) {
			default: {
				const result = await GetAddressEthTransactions(params, headers);

				ethDeposits = result?.ethDeposits;
				ethWithdrawals = result?.ethWithdrawals;

				break;
			}

			case "deposit": {
				const result = await GetAddressEthDeposits(params, headers);
				ethDeposits = result?.ethDeposits;

				break;
			}

			case "withdrawal": {
				const result = await GetAddressEthWithdrawals(params, headers);
				ethWithdrawals = result?.ethWithdrawals;

				break;
			}
		}

		return res.status(200).json({
			...(ethDeposits && { ethDeposits }),
			...(ethWithdrawals && { ethWithdrawals }),
		});
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
	} catch (err: any) {
		console.error(err);
		return res.status(500).json({ error: err?.message ?? "unknown" });
	}
}

export default withMethodGuard(handler, ["GET"]);
