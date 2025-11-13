import type { HexString, Provider } from "@trnwa/staking/libs/types";
import { useConnect, useDisconnect } from "wagmi";

export interface UseWalletHook {
	wallet: {
		address?: HexString;
		provider?: Provider;
		isConnected: boolean;
	};
	storedAccount?: string;
	connectWallet: ReturnType<typeof useConnect>["connect"];
	disconnectWallet: ReturnType<typeof useDisconnect>["disconnect"];
}
