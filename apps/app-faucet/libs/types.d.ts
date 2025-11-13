import * as sdk from "@futureverse/auth";
import type { Struct } from "@polkadot/types/codec";
import type { Balance } from "@polkadot/types/interfaces";
import { ReactNode } from "react";

export type RootAddress = `0x${string}`;

export type Chain = "porcini" | "sprout-1";

export type RootNetworks = {
	NetworkName: string;
	ChainId: {
		InDec: number;
		InHex: RootAddress;
	};
	ApiUrl: {
		InWebSocket: string;
		InRpc: string;
	};
	LinkedEthChain: string;
	ExplorerUrl: string;
	GraphQlEndpoint: string;
	Stage: sdk.Environment;
};

export type RootAsset = "ROOT" | "XRP" | "ASTO" | "SYLO" | "THINK";

export type RootAssets = Record<
	RootAsset,
	{
		assetId: number;
		image: string;
		address: string;
		decimals: number;
	}
>;

export type FaucetAccountBalanceResult = [string, string, boolean, boolean];

export interface AssetBalance extends Struct {
	balance: Balance;
}

export interface IFaucetResult {
	text: string | ReactNode;
	type: "success" | "warning" | "error";
}
