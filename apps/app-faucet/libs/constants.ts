import * as sdk from "@futureverse/auth";
import type { RootAsset, RootAssets, RootNetworks } from "@trnwa/app-faucet/libs/types";
import { getAssetPrecompileAddress } from "@trnwa/app-faucet/libs/utils";

export const XAMAN_API_KEY = process.env.NEXT_PUBLIC_XAMAN_API_KEY ?? "";
export const FV_CLIENT_ID = process.env.NEXT_PUBLIC_FV_CLIENT_ID ?? "";
export const WC_PROJECT_ID = process.env.NEXT_PUBLIC_WC_PROJECT_ID ?? "";

export const HCAPTCHA_SITEKEY: string =
	process.env.NEXT_PUBLIC_HCAPTCHA_SITEKEY ?? "10000000-ffff-ffff-ffff-000000000001";

export const FAUCET_ACCOUNTS: Array<string> = String(process.env.NEXT_PUBLIC_FAUCET_ACCOUNTS).split(
	","
);

export const FAUCET_ACCOUNT_SEEDS: Array<string> = String(process.env.FAUCET_ACCOUNT_SEEDS).split(
	","
);

export const DRIP_AMOUNT: string = process.env.NEXT_PUBLIC_DRIP_AMOUNT ?? "50";

export const MIN_FAUCET_BALANCE_ROOT: string = process.env.MIN_FAUCET_BALANCE_ROOT ?? "101000";

export const MIN_FAUCET_BALANCE_XRP: string = process.env.MIN_FAUCET_BALANCE_XRP ?? "1000";

export const SLACK_WEBHOOK_SECRET: string = process.env.SLACK_WEBHOOK_SECRET ?? "";

export const COOLDOWN_TIME = Number(process.env.NEXT_PUBLIC_COOLDOWN_TIME ?? 60);

export const ROOT_NETWORKS = {
	"porcini": {
		NetworkName: "porcini",
		ChainId: {
			InDec: 7672,
			InHex: `0x${Number(7672).toString(16)}`,
		},
		ApiUrl: {
			InWebSocket: "wss://porcini.rootnet.app/ws",
			InRpc: "https://porcini.rootnet.app/",
		},
		LinkedEthChain: "sepolia",
		ExplorerUrl: "https://explorer.rootnet.cloud",
		GraphQlEndpoint: "https://rootnet-porcini.hasura.app/v1/graphql",
		Stage: "staging" as sdk.Environment,
	},

	"sprout-1": {
		NetworkName: "Sprout 1 (Porcini DevNet)",
		ChainId: {
			InDec: 17672,
			InHex: `0x${Number(17672).toString(16)}`,
		},
		ApiUrl: {
			InWebSocket: "wss://porcini.devnet.rootnet.app/ws",
			InRpc: "https://porcini.devnet.rootnet.app",
		},
		LinkedEthChain: "sepolia",
		ExplorerUrl: "https://trn-block-explorer-git-uat-devnet-futureverse.vercel.app",
		GraphQlEndpoint: "https://guided-kodiak-26.hasura.app/v1/graphql",
		Stage: "development" as sdk.Environment,
	},
}[process.env.NEXT_PUBLIC_ROOT_NETWORK ?? "porcini"] as RootNetworks;

export const ASSETS: RootAssets = {
	XRP: {
		assetId: 2,
		address: getAssetPrecompileAddress(2),
		image: "https://cryptologos.cc/logos/xrp-xrp-logo.svg?v=024",
		decimals: 6,
	},
	ROOT: {
		assetId: 1,
		address: getAssetPrecompileAddress(1),
		image: "",
		decimals: 6,
	},
	ASTO: {
		assetId: 17508,
		address: getAssetPrecompileAddress(17508),
		image: "",
		decimals: 18,
	},
	SYLO: {
		assetId: 3172,
		address: getAssetPrecompileAddress(3172),
		image: "",
		decimals: 18,
	},
	THINK: {
		assetId: 498788,
		address: getAssetPrecompileAddress(498788),
		image: "",
		decimals: 18,
	},
};

export const ASSETS_LIST: Array<RootAsset> = ["ROOT", "XRP", "ASTO", "SYLO", "THINK"];

export const NODE_ENV = process.env.NODE_ENV ?? "development";

// used for iron-session
export const ironOptions = {
	cookieName: "trn-app-faucet",
	// TODO: this might need a util function to generate a 32 char random string
	password: process.env.IRON_SESSION_PASSWORD ?? "", // 32 char random string
	cookieOptions: {
		// secure: true should be used in production (HTTPS) but can't be used in development (HTTP)
		secure: NODE_ENV === "production",
	},
};
