import { type ApiPromise } from "@polkadot/api";
import { QueryableStorageMultiArg } from "@polkadot/api/types";
import { useRootApi } from "@trnwa/app-faucet/libs/hooks";
import { ASSETS, FAUCET_ACCOUNTS } from "@trnwa/faucet/libs/constants";
import type { Chain, RootAsset } from "@trnwa/faucet/libs/types";
import { setStateWithRef } from "@trnwa/libs/utils";
import { BigNumber, utils as ethers } from "ethers";
import { useCallback, useEffect, useRef, useState } from "react";

function getRootApiQueryArray(
	rootApi: ApiPromise,
	seeds: Array<string>,
	symbol: RootAsset,
	assetId: number
): QueryableStorageMultiArg<"promise">[] {
	return seeds.map((seed) => {
		const faucetAccount = seed;

		if (symbol === "ROOT") {
			return [rootApi.query.system.account, faucetAccount];
		}
		return [rootApi.query.assets.account, [assetId, faucetAccount]];
	});
}

export const useAssetBalance = (symbol: RootAsset, network: Chain) => {
	const [balance, setBalance] = useState<number>(0);
	const [unsubs, setUnsubs] = useState<Array<any>>([]);

	const unsubsRef = useRef(unsubs);

	const { rootApi } = useRootApi(network);

	const subscribeToBalances = useCallback(
		async (asset: RootAsset) => {
			if (!rootApi) return;

			const assetObj = ASSETS[asset];

			const queryArray = getRootApiQueryArray(rootApi, FAUCET_ACCOUNTS, asset, assetObj.assetId);

			return await rootApi.queryMulti<any>(queryArray, (queryResults: any[]) => {
				let faucetBalance = 0;
				for (const result of queryResults) {
					let balance: BigNumber;

					if (asset === "ROOT") {
						balance = BigNumber.from(result?.data.free.toString())
							.add(BigNumber.from(result?.data.reserved.toString()))
							.sub(BigNumber.from(result?.data.frozen.toString()));
					} else {
						balance = BigNumber.from(
							result?.unwrapOr({ balance: BigNumber.from(0) }).balance.toString()
						);
					}
					const humanBalance = ethers.formatUnits(balance, assetObj.decimals);

					faucetBalance += parseFloat(humanBalance);
				}

				setBalance(faucetBalance);
			});
		},
		[rootApi]
	);

	const unsubscribe = () => {
		Object.values(unsubsRef.current).forEach((unsub: any) => {
			unsub();
		});
	};

	useEffect(() => {
		if (!symbol) return;

		const subscribe = async () => {
			const unsub = await subscribeToBalances(symbol);
			setStateWithRef([...unsubsRef.current, unsub].filter(Boolean), setUnsubs, unsubsRef);
		};

		subscribe();

		return () => {
			unsubscribe();
		};
	}, [subscribeToBalances, symbol]);

	return { balance };
};
