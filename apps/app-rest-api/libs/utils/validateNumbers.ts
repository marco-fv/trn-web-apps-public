import type { NextApiRequest } from "next";

export function validateNumbers(args: NextApiRequest["query"]) {
	for (const key of Object.keys(args)) {
		const arg = args[key];

		if (arg && isNaN(parseInt(arg as string))) {
			throw new Error(`Invalid argument '${key}', must be a number`);
		}
	}
}
