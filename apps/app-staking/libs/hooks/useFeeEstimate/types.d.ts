import type { HexString } from "@trnwa/staking/libs/types";

export type LiquidityPool = [number, number];

export interface DexQuote {
	ok?: number;
	err?: {
		index: number;
		error: HexString;
	};
}
