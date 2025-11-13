import type { NextApiRequest } from "next";

export function validateExtrinsicId(extrinsicId: NextApiRequest["query"][string]) {
	if (typeof extrinsicId !== "string") {
		throw new Error("Invalid extrinsicId");
	}

	if (!/^\d{10}-\d{6}-[a-z0-9]{5}$/.test(extrinsicId)) {
		throw new Error("extrinsicId must be in the format 0002303924-000001-3d77b");
	}
}
