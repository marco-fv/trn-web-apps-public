import { configureChains, mainnet } from "@wagmi/core";
import { useAtom } from "jotai";
import { atomWithStorage } from "jotai/utils";
import { useCallback, useEffect, useState } from "react";
import { createClient } from "wagmi";
import { useAccount, useConnect, useDisconnect } from "wagmi";
import { InjectedConnector } from "wagmi/connectors/injected";
import { MetaMaskConnector } from "wagmi/connectors/metaMask";
import { publicProvider } from "wagmi/providers/public";

import { UseWalletHook } from "./types";

const { chains, provider, webSocketProvider } = configureChains([mainnet], [publicProvider()]);

export const WagmiClient = createClient({
	provider,
	autoConnect: true,
	webSocketProvider,
	connectors: [new MetaMaskConnector({ chains })],
});

const storedAccountAtom = atomWithStorage<string | undefined>("metamask_account", undefined);

export const useWallet = (): UseWalletHook => {
	const { address, isConnected, connector, isDisconnected } = useAccount();
	const { connect: connectWallet } = useConnect({
		connector: new InjectedConnector(),
	});
	const { disconnect } = useDisconnect();

	const [provider, setProvider] = useState();
	const [storedAccount, setStoredAccount] = useAtom(storedAccountAtom);

	useEffect(() => {
		if (!connector) return;

		connector.getProvider().then(setProvider);
	}, [connector]);

	// Update stored account
	useEffect(() => {
		if (!address || address === storedAccount) return;

		setStoredAccount(address);
	}, [storedAccount, setStoredAccount, address]);

	// Clean up stored account
	useEffect(() => {
		if (!isDisconnected) return;

		setStoredAccount(undefined);
	}, [isDisconnected, setStoredAccount]);

	const disconnectWallet = useCallback(() => {
		setStoredAccount(undefined);
		disconnect();
	}, [disconnect, setStoredAccount]);

	return {
		wallet: {
			address,
			provider,
			isConnected,
		},
		storedAccount,
		connectWallet,
		disconnectWallet,
	};
};
