import { utils as ethers } from "ethers";
import type { NextApiRequest } from "next";

export function validateAddress(address: NextApiRequest["query"][string]) {
	if (!ethers.isAddress(address as string)) throw new Error("Invalid address");
}
