import {
	getGraphClient,
	validateAddress,
	validateNumbers,
	withMethodGuard,
} from "@trnwa/rest-api/libs/utils";
import type { NextApiRequest, NextApiResponse } from "next";

/**
 * @swagger
 * /v1/transfers/{address}:
 *   get:
 *     summary: Transfers - By `address`
 *     description: Ordered by `id` descending.
 *     parameters:
 *       - name: address
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *       - name: limit
 *         in: query
 *         required: false
 *         schema:
 *           type: number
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
 *         description: Transfers for the provided address
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Transfers"
 *       500:
 *         description: Unexpected error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Error"
 */
async function handler(req: NextApiRequest, res: NextApiResponse) {
	try {
		const { address: addressRaw, limit, offset, includeCount } = req.query;

		validateAddress(addressRaw);
		validateNumbers({ limit, offset });
		const address = addressRaw as string;

		const { GetAddressTransfers, GetAddressTransferCount } = getGraphClient<"hasura">("hasura");
		const [transfers, transferCount] = await Promise.all([
			GetAddressTransfers({
				address,
				limit: Number(limit),
				offset: Number(offset),
			}),
			includeCount ? GetAddressTransferCount({ address }) : undefined,
		]);

		return res.status(200).json({ transfers, ...(transferCount && { transferCount }) });
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
	} catch (err: any) {
		console.error(err);
		return res.status(500).json({ error: err?.message ?? "unknown" });
	}
}

export default withMethodGuard(handler, ["GET"]);
