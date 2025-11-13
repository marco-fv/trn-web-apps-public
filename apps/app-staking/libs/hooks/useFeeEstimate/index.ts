import { useDecodeRootError, useForm, useRootApi, useWallet } from "@trnwa/staking/libs/hooks";
import type { AnyApi, ApiError } from "@trnwa/staking/libs/types";
import { getRootAssets, planckToUnit } from "@trnwa/staking/libs/utils";
import BigNumber from "bignumber.js";
import { useCallback, useEffect, useMemo, useState } from "react";

import type { DexQuote, LiquidityPool } from "./types";

export const useFeeEstimate = () => {
	const { form } = useForm();
	const { wallet } = useWallet();
	const { rootApi } = useRootApi();
	const decodeRootError = useDecodeRootError();

	const [feeEstimate, setFeeEstimate] = useState<string>();

	const feeAsset = useMemo(
		() => getRootAssets().find((asset) => asset.assetId === form.asset),
		[form.asset]
	);

	const fetchLiquidityPool = useCallback(async (): Promise<LiquidityPool> => {
		let [assetLiquidity, xrpLiquidity] = (
			await rootApi.query.dex.liquidityPool([feeAsset!.assetId, 2])
		).toJSON() as LiquidityPool;

		if (assetLiquidity === 0 || xrpLiquidity === 0)
			[xrpLiquidity, assetLiquidity] = (
				await rootApi.query.dex.liquidityPool([2, feeAsset!.assetId])
			).toJSON() as LiquidityPool;

		if (assetLiquidity === 0 || xrpLiquidity === 0)
			throw { message: "Insufficent liquidity in pool, please select another asset" };

		return [assetLiquidity, xrpLiquidity];
	}, [feeAsset, rootApi]);

	const fetchFeeQuote = useCallback(
		async (estimatedFee: string, [assetLiquidity, xrpLiquidity]: LiquidityPool) => {
			const quote = (
				await (rootApi.rpc as AnyApi).dex.quote(estimatedFee, xrpLiquidity, assetLiquidity)
			).toJSON() as DexQuote;
			if (!quote.ok) throw decodeRootError(quote.err as ApiError);

			return new BigNumber(quote.ok);
		},
		[rootApi, decodeRootError]
	);

	const fetchFeeEstimate = useCallback(async () => {
		if (!form?.extrinsic || !wallet?.address || !rootApi || !feeAsset) return;

		const paymentInfo = await form.extrinsic.paymentInfo(wallet.address);
		const estimatedFee = new BigNumber(paymentInfo.partialFee.toString());
		const xrpEstimate = planckToUnit(estimatedFee, 6).toString();

		if (feeAsset.symbol === "XRP") return setFeeEstimate(xrpEstimate);

		const feeQuote = await fetchFeeQuote(estimatedFee.toString(), await fetchLiquidityPool());
		// Multiplied by 1.5 here so the user sees the max they could pay
		const assetEstimate = feeQuote.multipliedBy(1.5);

		setFeeEstimate(planckToUnit(assetEstimate, feeAsset.decimals).toString());
	}, [form?.extrinsic, wallet, rootApi, feeAsset, fetchLiquidityPool, fetchFeeQuote]);

	useEffect(() => {
		fetchFeeEstimate();
	}, [fetchFeeEstimate]);

	return { feeAsset, feeEstimate };
};
