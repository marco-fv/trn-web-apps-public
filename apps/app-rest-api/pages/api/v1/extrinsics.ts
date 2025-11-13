import { getGraphClient, validateNumbers, withMethodGuard } from "@trnwa/rest-api/libs/utils";
import type { NextApiRequest, NextApiResponse } from "next";

/**
 * @swagger
 * /v1/extrinsics:
 *   get:
 *     summary: Extrinsics - All
 *     description: Ordered by `id` descending. Does not include `Timestamp.set` extrinsics.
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
 *         description: Extrinsics
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Extrinsics"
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

		const { GetExtrinsics, GetExtrinsicCount } = getGraphClient<"hasura">("hasura");
		const [{ archive }, extrinsicCount] = await Promise.all([
			GetExtrinsics({
				limit: Number(limit ?? 100),
				offset: Number(offset),
			}),
			includeCount ? GetExtrinsicCount() : undefined,
		]);

		return res.status(200).json({
			extrinsics: archive?.extrinsic,
			...(extrinsicCount && {
				extrinsicCount: extrinsicCount?.archive?.extrinsic_aggregate?.aggregate?.count,
			}),
		});
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
	} catch (err: any) {
		console.error(err);
		return res.status(500).json({ error: err?.message ?? "unknown" });
	}
}

export default withMethodGuard(handler, ["GET"]);
