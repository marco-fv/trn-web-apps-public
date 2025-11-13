import { ApiPromise, WsProvider } from "@polkadot/api";
import { RootNetwork } from "@trnwa/staking/libs/constants";
import type { AnyApi } from "@trnwa/staking/libs/types";
import { setStateWithRef } from "@trnwa/libs/utils";
import { atom, useAtom } from "jotai";
import { useEffect, useRef, useState } from "react";

import type { ActiveEra } from "./types";

const rootApiAtom = atom(async () => {
	const rootApi = await ApiPromise.create({
		provider: new WsProvider(RootNetwork!.ApiUrl.InWebSocket),
		types: {
			AccountId: "EthereumAccountId",
			AccountId20: "EthereumAccountId",
			AccountId32: "EthereumAccountId",
			Address: "AccountId",
		},
		rpc: {
			dex: {
				quote: {
					description:
						"Given some amount of an asset and pair reserves, returns an equivalent amount of the other asset",
					params: [
						{
							name: "amountA",
							type: "u128",
						},
						{
							name: "reserveA",
							type: "u128",
						},
						{
							name: "reserveB",
							type: "u128",
						},
					],
					type: "Result<u128, DispatchError>",
				},
			},
		},
	});

	await rootApi.isReady;

	return rootApi;
});

export const useRootApi = () => {
	const [rootApi] = useAtom(rootApiAtom);

	const [activeEra, setActiveEra] = useState<ActiveEra>();
	const activeEraRef = useRef(activeEra);

	const [unsubs, setUnsubs] = useState<Array<AnyApi>>([]);
	const unsubsRef = useRef(unsubs);

	const unsubscribe = () => {
		Object.values(unsubsRef.current).forEach((unsub: AnyApi) => {
			unsub();
		});
	};

	useEffect(() => {
		if (!rootApi) return;

		const subscribeToActiveEra = async () => {
			const unsub = await rootApi.query.staking.activeEra((result: AnyApi) => {
				let newActiveEra = result
					.unwrapOrDefault({
						index: 0,
						start: 0,
					})
					.toString();

				newActiveEra = JSON.parse(newActiveEra);
				setStateWithRef(newActiveEra, setActiveEra, activeEraRef);
			});
			setStateWithRef(unsubsRef.current.concat(unsub), setUnsubs, unsubsRef);
		};

		subscribeToActiveEra();

		return () => {
			unsubscribe();
		};
	}, [rootApi]);

	return { rootApi, activeEra };
};
