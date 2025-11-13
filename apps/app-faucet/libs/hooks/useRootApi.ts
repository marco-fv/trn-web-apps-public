import { ApiPromise, WsProvider } from "@polkadot/api";
import { ROOT_NETWORKS } from "@trnwa/faucet/libs/constants";
import type { Chain } from "@trnwa/faucet/libs/types";
import { atom, type Atom, useAtom } from "jotai";

const rootApiAtom: { [key in Chain]?: Atom<Promise<ApiPromise>> } = {};

function getRootApiAtomByNetwork(network: Chain = "porcini") {
	if (!rootApiAtom[network]) {
		rootApiAtom[network] = atom(async () => {
			const rootApi = await ApiPromise.create({
				provider: new WsProvider(ROOT_NETWORKS!.ApiUrl.InWebSocket),
				types: {
					AccountId: "EthereumAccountId",
					AccountId20: "EthereumAccountId",
					AccountId32: "EthereumAccountId",
					Address: "AccountId",
				},
			});

			await rootApi.isReady;

			return rootApi;
		});
	}

	return rootApiAtom[network];
}

export const useRootApi = (network: Chain) => {
	const rootAtom = getRootApiAtomByNetwork(network);
	const [rootApi] = useAtom(rootAtom as Atom<Promise<ApiPromise>>);

	return { rootApi };
};
