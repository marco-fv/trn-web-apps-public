import { AllowedAssets, IsMainnet } from "@trnwa/staking/libs/constants";

import Assets from "./Assets.json";

const getNetworkAssets = () => Assets.filter((asset) => asset.mainnet === IsMainnet);

export const getRootAssets = () =>
	getNetworkAssets().filter((asset) => AllowedAssets.includes(asset.symbol));
