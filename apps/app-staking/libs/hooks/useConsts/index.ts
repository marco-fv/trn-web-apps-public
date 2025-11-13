import {
	FallbackBondingDuration,
	FallbackEpochDuration,
	FallbackExpectedBlockTime,
	FallbackMaxElectingVoters,
	FallbackMaxNominations,
	FallbackNominatorRewardedPerValidator,
	FallbackSessionsPerEra,
	MinStakeAmount,
} from "@trnwa/staking/libs/constants";
import { useRootApi } from "@trnwa/staking/libs/hooks";
import { removeCommas } from "@trnwa/staking/libs/utils";
import BigNumber from "bignumber.js";
import { useCallback, useEffect, useState } from "react";

import { APIConstants } from "./types";

export const useConsts = () => {
	const { rootApi } = useRootApi();

	const [consts, setConsts] = useState<APIConstants>();
	const fetchConsts = useCallback(async () => {
		const result = await Promise.all([
			rootApi.consts.staking.bondingDuration,
			rootApi.consts.staking.maxNominations,
			rootApi.consts.staking.sessionsPerEra,
			rootApi.consts.staking.maxNominatorRewardedPerValidator,
			rootApi.consts.electionProviderMultiPhase.maxElectingVoters,
			rootApi.consts.babe.expectedBlockTime,
			rootApi.consts.babe.epochDuration,
			rootApi.consts.balances.existentialDeposit,
			rootApi.consts.staking.historyDepth,
			rootApi.query.staking.minNominatorBond(),
		]);

		// format constants.
		const bondDuration = result[0] ? Number(result[0].toString()) : FallbackBondingDuration;

		const maxNominations = result[1] ? Number(result[1].toString()) : FallbackMaxNominations;

		const sessionsPerEra = result[2] ? Number(result[2].toString()) : FallbackSessionsPerEra;

		const maxNominatorRewardedPerValidator = result[3]
			? Number(result[3].toString())
			: FallbackNominatorRewardedPerValidator;

		const maxElectingVoters = result[4] ? Number(result[4].toString()) : FallbackMaxElectingVoters;

		const expectedBlockTime = result[5] ? Number(result[5].toString()) : FallbackExpectedBlockTime;

		const epochDuration = result[6] ? Number(result[6].toString()) : FallbackEpochDuration;

		const existentialDeposit = result[7]
			? new BigNumber(removeCommas(result[7].toString()))
			: new BigNumber(0);

		const historyDepth = result[8]
			? new BigNumber(removeCommas(result[8].toString()))
			: new BigNumber(0);

		const minNominatorBond = result[9]
			? Number(removeCommas(result[9].toString()))
			: MinStakeAmount;

		setConsts({
			bondDuration,
			maxNominations,
			sessionsPerEra,
			maxNominatorRewardedPerValidator,
			maxElectingVoters,
			expectedBlockTime,
			epochDuration,
			existentialDeposit,
			historyDepth,
			minNominatorBond,
		});
	}, [rootApi]);

	useEffect(() => {
		fetchConsts();
	}, [fetchConsts]);

	return consts;
};
