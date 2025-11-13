import { getGraphClient, validateNumbers, withMethodGuard } from "@trnwa/rest-api/libs/utils";
import type { NextApiRequest, NextApiResponse } from "next";

/**
 * @swagger
 * /v1/balances:
 *   get:
 *     summary: Balances - All
 *     description: Ordered by `total` descending.
 *     parameters:
 *       - name: limit
 *         in: query
 *         required: false
 *         schema:
 *           type: number
 *         description: Defaults to 100
 *       - name: offset
 *         in: query
 *         required: false
 *         schema:
 *           type: number
 *       - name: includeCount
 *         in: query
 *         required: false
 *         schema:
 *           type: boolean
 *     responses:
 *       200:
 *         description: Balances
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Balances"
 *       500:
 *         description: Unexpected error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Error"
 */
async function handler(req: NextApiRequest, res: NextApiResponse) {
	try {
		const { limit, offset, includeCount } = req.query;
		validateNumbers({ limit, offset });

		const { GetBalances, GetBalanceCount } = getGraphClient<"hasura">("hasura");
		const [{ balances }, balanceCount] = await Promise.all([
			GetBalances({
				limit: Number(limit ?? 100),
				offset: Number(offset),
			}),
			includeCount ? GetBalanceCount() : undefined,
		]);

		return res.status(200).json({
			balances: balances?.account,
			...(balanceCount && {
				balanceCount: balanceCount?.balances?.account_aggregate?.aggregate?.count,
			}),
		});
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
	} catch (err: any) {
		console.error(err);
		return res.status(500).json({ error: err?.message ?? "unknown" });
	}
}

export default withMethodGuard(handler, ["GET"]);
