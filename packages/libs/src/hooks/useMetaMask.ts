import { RootNetworks } from "@trnwa/libs/constants";
import { initializeConnector, useWeb3React, Web3ReactHooks } from "@web3-react/core";
import { MetaMask } from "@web3-react/metamask";
import { useCallback, useEffect } from "react";

export const [metaMask, metaMaskHooks] = initializeConnector<MetaMask>(
	(actions) => new MetaMask({ actions })
);

export const metaMaskConnectors = [metaMask, metaMaskHooks] as [MetaMask, Web3ReactHooks];

type Chain = "mainnet" | "porcini";

export const useMetaMask = () => {
	const wallet = useWeb3React();
	const ethereum = wallet?.connector?.provider;
	const currentChainId = metaMaskHooks.useChainId();

	useEffect(() => {
		if (wallet?.isActive) return;

		metaMask.connectEagerly();
	}, [wallet?.isActive]);

	const connectWallet = useCallback(async (chain?: Chain) => {
		if (!chain) return await metaMask.activate();

		await metaMask.activate({
			chainName: RootNetworks[chain].ChainName,
			chainId: RootNetworks[chain].ChainId.InDec,
			nativeCurrency: {
				name: "XRP",
				decimals: 18,
				symbol: "XRP",
			},
			rpcUrls: [RootNetworks[chain].ApiUrl.InRpc],
			blockExplorerUrls: [RootNetworks[chain].ExplorerUrl],
		});
	}, []);

	return { wallet, connectWallet, ethereum, currentChainId };
};
