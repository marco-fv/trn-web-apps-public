import { getGraphClient, validateAddress, withMethodGuard } from "@trnwa/rest-api/libs/utils";
import type { NextApiRequest, NextApiResponse } from "next";

/**
 * @swagger
 * /v1/balances/{address}:
 *   get:
 *     summary: Balances - By `address`
 *     parameters:
 *       - name: address
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Balances for the provided address
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/AddressBalances"
 *       500:
 *         description: Unexpected error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Error"
 */
async function handler(req: NextApiRequest, res: NextApiResponse) {
	try {
		const { address } = req.query;
		validateAddress(address);

		const { balances } = await getGraphClient<"hasura">("hasura").GetAddressBalances({
			address: address as string,
		});

		return res.status(200).json(balances?.account?.[0] ?? {});
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
	} catch (err: any) {
		console.error(err);
		return res.status(500).json({ error: err?.message ?? "unknown" });
	}
}

export default withMethodGuard(handler, ["GET"]);
