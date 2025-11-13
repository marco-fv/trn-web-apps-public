import BigNumber from "bignumber.js";

export interface APIConstants {
	bondDuration: number;
	maxNominations: number;
	sessionsPerEra: number;
	maxNominatorRewardedPerValidator: number;
	historyDepth: BigNumber;
	maxElectingVoters: number;
	expectedBlockTime: number;
	epochDuration: number;
	existentialDeposit: BigNumber;
	minNominatorBond: number;
}
