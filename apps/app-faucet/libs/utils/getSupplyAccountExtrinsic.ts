import { ApiPromise } from "@polkadot/api";
import { ASSETS, DRIP_AMOUNT } from "@trnwa/faucet/libs/constants";
import type { RootAddress, RootAsset } from "@trnwa/faucet/libs/types";
import { utils as ethers } from "ethers";

export const getSupplyAccountExtrinsic = (
	rootApi: ApiPromise,
	symbol: RootAsset,
	destination: RootAddress
) => {
	const asset = ASSETS[symbol];
	const amount = ethers.parseUnits(DRIP_AMOUNT, asset.decimals).toString();

	if (symbol === "ROOT") return rootApi.tx.balances.transfer(destination, amount);

	return rootApi.tx.assets.transfer(asset.assetId, destination, amount);
};
