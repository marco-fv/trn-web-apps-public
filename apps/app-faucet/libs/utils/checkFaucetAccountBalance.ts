import type { ApiPromise } from "@polkadot/api";
import {
	ASSETS,
	DRIP_AMOUNT,
	MIN_FAUCET_BALANCE_ROOT,
	MIN_FAUCET_BALANCE_XRP,
} from "@trnwa/faucet/libs/constants";
import type {
	FaucetAccountBalanceResult,
	RootAddress,
	RootAsset,
	RootAssets,
} from "@trnwa/faucet/libs/types";
import { BigNumber, utils as ethers } from "ethers";

export const checkFaucetAccountBalance = async (
	rootApi: ApiPromise,
	symbol: RootAsset,
	account: RootAddress
): Promise<FaucetAccountBalanceResult> => {
	const asset = ASSETS[symbol];

	if (symbol === "ROOT") {
		const rootBalance = (await rootApi.query.system.account(account)).toJSON() as unknown as {
			data: {
				free: string;
			};
		};

		const balance = BigNumber.from(rootBalance.data.free.toString());
		return returnBalance(asset, balance, MIN_FAUCET_BALANCE_ROOT);
	}

	const assetBalance = (await rootApi.query.assets.account(asset.assetId, account)).toJSON() as {
		balance: number;
	};

	const balance = BigNumber.from(assetBalance.balance);
	return returnBalance(asset, balance, MIN_FAUCET_BALANCE_XRP);
};

const returnBalance = (
	asset: RootAssets[RootAsset],
	balance: BigNumber,
	minBalance: string
): FaucetAccountBalanceResult => {
	const humanBalance = ethers.formatUnits(balance, asset.decimals);
	const isLowBalance = balance.lt(ethers.parseUnits(minBalance, asset.decimals));
	const isInsufficientBalance = balance.lt(ethers.parseUnits(DRIP_AMOUNT, asset.decimals));

	return [humanBalance, minBalance, isLowBalance, isInsufficientBalance];
};
