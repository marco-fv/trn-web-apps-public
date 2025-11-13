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
 * /v1/xrplBridge/{address}:
 *   get:
 *     summary: XRPL Transactions - By `address`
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
 *         description: XRPL transactions for the provided address
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/AddressXrpTransactions"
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

		let xrplDeposits;
		let xrplWithdrawals;
		const params = {
			address: getMixedCases(address as string),
			limit: Number(limit ?? 10),
		};
		const headers = {
			Authorization: `Bearer ${await fetchRealmToken()}`,
		};
		const { GetAddressXrpTransactions, GetAddressXrpDeposits, GetAddressXrpWithdrawals } =
			getGraphClient<"mongo">("mongo");

		switch (direction) {
			default: {
				const result = await GetAddressXrpTransactions(params, headers);

				xrplDeposits = result?.xrplDeposits;
				xrplWithdrawals = result?.xrplWithdrawals;

				break;
			}

			case "deposit": {
				const result = await GetAddressXrpDeposits(params, headers);
				xrplDeposits = result?.xrplDeposits;

				break;
			}

			case "withdrawal": {
				const result = await GetAddressXrpWithdrawals(params, headers);
				xrplWithdrawals = result?.xrplWithdrawals;

				break;
			}
		}

		return res.status(200).json({
			...(xrplDeposits && { xrplDeposits }),
			...(xrplWithdrawals && { xrplWithdrawals }),
		});
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
	} catch (err: any) {
		console.error(err);
		return res.status(500).json({ error: err?.message ?? "unknown" });
	}
}

export default withMethodGuard(handler, ["GET"]);
