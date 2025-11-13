import type { NextApiRequest } from "next";

export function validateXrplHash(xrplHash: NextApiRequest["query"][string]) {
	if (!/^[A-F0-9]{64}$/.test(xrplHash as string)) throw new Error("Invalid xrplHash");
}
