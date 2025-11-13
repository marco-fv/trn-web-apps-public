import {
	fetchRealmToken,
	getGraphClient,
	validateEthHash,
	validateExtrinsicId,
	withMethodGuard,
} from "@trnwa/rest-api/libs/utils";
import type { NextApiRequest, NextApiResponse } from "next";

/**
 * @swagger
 * /v1/ethBridge:
 *   get:
 *     summary: ETH Transaction - By `ethHash` or `extrinsicId`
 *     parameters:
 *       - name: ethHash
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
 *         description: ETH transaction with the provided ethHash or extrinsicId
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/EthTransaction"
 *       500:
 *         description: Unexpected error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Error"
 */
async function handler(req: NextApiRequest, res: NextApiResponse) {
	try {
		const { ethHash, extrinsicId } = req.query;
		if (!ethHash && !extrinsicId) throw new Error("'ethHash' or 'extrinsicId' is required");

		if (ethHash) validateEthHash(ethHash);
		if (extrinsicId) validateExtrinsicId(extrinsicId);

		const headers = {
			Authorization: `Bearer ${await fetchRealmToken()}`,
		};
		const { GetEthTxByEthHash, GetEthTxByExtrinsicId } = getGraphClient<"mongo">("mongo");

		const {
			ethDeposits: [ethDeposit],
			ethWithdrawals: [ethWithdrawal],
		} = await (extrinsicId
			? GetEthTxByExtrinsicId({ extrinsicId: extrinsicId as string }, headers)
			: GetEthTxByEthHash({ ethHash: ethHash as string }, headers));

		return res.status(200).json({
			...(ethDeposit && { ...ethDeposit }),
			...(ethWithdrawal && { ...ethWithdrawal }),
		});
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
	} catch (err: any) {
		console.error(err);
		return res.status(500).json({ error: err?.message ?? "unknown" });
	}
}

export default withMethodGuard(handler, ["GET"]);
