export const IsMainnet = process.env.NEXT_PUBLIC_ROOT_NETWORK === "mainnet";

export const MinStakeAmount = Number(process.env.NEXT_PUBLIC_MIN_STAKE_AMOUNT ?? 1000);

export const AllowedAssets = (process.env.NEXT_PUBLIC_ALLOWED_ASSETS ?? "").split(",");

export const RootNetwork = {
	porcini: {
		ChainName: "Porcini",
		ChainId: {
			InDec: 7672,
			InHex: `0x${Number(7672).toString(16)}`,
		},
		ApiUrl: {
			InWebSocket: "wss://porcini.au.rootnet.app/ws",
		},
		LinkedEthChain: "goerli",
		LinkedXrpChain: "testnet",
		ExplorerUrl: "https://explorer.rootnet.cloud",
		GraphQlEndpoint: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT ?? "",
	},

	mainnet: {
		ChainName: "ROOT",
		ChainId: {
			InDec: 7668,
			InHex: `0x${Number(7668).toString(16)}`,
		},
		ApiUrl: {
			InWebSocket: "wss://root.au.rootnet.live/ws",
		},
		LinkedEthChain: "homestead",
		LinkedXrpChain: "livenet",
		ExplorerUrl: "https://explorer.rootnet.live",
		GraphQlEndpoint: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT ?? "",
	},
}[process.env.NEXT_PUBLIC_ROOT_NETWORK ?? "porcini"];

// Fallback api consts
export const FallbackMaxNominations = 16;
export const FallbackBondingDuration = 28;
export const FallbackSessionsPerEra = 6;
export const FallbackNominatorRewardedPerValidator = 256;
export const FallbackMaxElectingVoters = 22500;
export const FallbackExpectedBlockTime = 6000;
export const FallbackEpochDuration = 2400;
