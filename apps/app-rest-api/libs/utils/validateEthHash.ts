import { utils as ethers } from "ethers";
import type { NextApiRequest } from "next";

export function validateEthHash(ethHash: NextApiRequest["query"][string]) {
	if (!ethers.isHexString(ethHash as string) || ethHash?.length !== 66)
		throw new Error("Invalid ethHash");
}
