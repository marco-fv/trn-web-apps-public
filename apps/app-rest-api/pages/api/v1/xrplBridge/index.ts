import {
	fetchRealmToken,
	getGraphClient,
	validateExtrinsicId,
	validateXrplHash,
	withMethodGuard,
} from "@trnwa/rest-api/libs/utils";
import type { NextApiRequest, NextApiResponse } from "next";

/**
 * @swagger
 * /v1/xrplBridge:
 *   get:
 *     summary: XRPL Transaction - By `xrplHash` or `extrinsicId`
 *     parameters:
 *       - name: xrplHash
 *         in: query
 *         required: false
 *         schema:
 *           type: string
 *       - name: extrinsicId
 *         in: query
 *         required: false
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: XRPL transaction with the provided xrplHash or extrinsicId
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/XrplTransaction"
 *       500:
 *         description: Unexpected error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Error"
 */
async function handler(req: NextApiRequest, res: NextApiResponse) {
	try {
		const { xrplHash, extrinsicId } = req.query;
		if (!xrplHash && !extrinsicId) throw new Error("'xrplHash' or 'extrinsicId' is required");

		if (xrplHash) validateXrplHash(xrplHash);
		if (extrinsicId) validateExtrinsicId(extrinsicId);

		const headers = {
			Authorization: `Bearer ${await fetchRealmToken()}`,
		};
		const { GetXrpTxByXrplHash, GetXrpTxByExtrinsicId } = getGraphClient<"mongo">("mongo");

		const {
			xrplDeposits: [xrplDeposit],
			xrplWithdrawals: [xrplWithdrawal],
		} = await (extrinsicId
			? GetXrpTxByExtrinsicId({ extrinsicId: extrinsicId as string }, headers)
			: GetXrpTxByXrplHash({ xrplHash: xrplHash as string }, headers));

		return res.status(200).json({
			...(xrplDeposit && { ...xrplDeposit }),
			...(xrplWithdrawal && { ...xrplWithdrawal }),
		});
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
	} catch (err: any) {
		console.error(err);
		return res.status(500).json({ error: err?.message ?? "unknown" });
	}
}

export default withMethodGuard(handler, ["GET"]);
