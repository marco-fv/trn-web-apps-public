import { useFeeEstimate, useForm, useRootApi, useWallet } from "@trnwa/staking/libs/hooks";
import type { Extrinsic } from "@trnwa/staking/libs/types";
import { sendRootTx, signRootTx, unitToPlanck } from "@trnwa/staking/libs/utils";
import { useCallback, useEffect, useState } from "react";

import type { Status, SubmitExtrinsicHook } from "./types";

export const useSubmitExtrinsic = (): SubmitExtrinsicHook => {
	const { wallet } = useWallet();
	const { rootApi } = useRootApi();
	const { form, setExtrinsic } = useForm();
	const { feeAsset, feeEstimate } = useFeeEstimate();

	const [status, setStatus] = useState<Status>("idle");
	const [error, setError] = useState<string | null>(null);
	const [explorerLink, setExplorerLink] = useState<string>();

	useEffect(() => {
		if (form?.extrinsic || !rootApi || !wallet?.address || !form?.validators?.length) return;
		const bond = unitToPlanck(form.amount.toString(), 6);

		let payee = "";
		if (form.reward?.address) payee = form.reward.address;
		else if (form.reward.key === "Account") payee = wallet.address;

		const txs = [
			rootApi.tx.staking.bond(form.address, bond.toString(), { [form.reward.key]: payee }),
			rootApi.tx.staking.nominate(form.validators),
		];

		setExtrinsic(rootApi.tx.utility.batch(txs));
	}, [rootApi, wallet, form, setExtrinsic]);

	const submitExtrinsic = useCallback(async () => {
		if (!wallet?.address || !wallet?.provider || !rootApi || !feeAsset || !feeEstimate) return;

		try {
			const bond = unitToPlanck(form.amount.toString(), 6);

			let payee = "";
			if (form.reward?.address) payee = form.reward.address;
			else if (form.reward.key === "Account") payee = wallet.address;

			const batchTxs = rootApi.tx.utility.batch([
				rootApi.tx.staking.bond(form.address, bond.toString(), { [form.reward.key]: payee }),
				rootApi.tx.staking.nominate(form.validators),
			]);

			let tx: Extrinsic;
			if (feeAsset.symbol === "XRP") tx = batchTxs;
			else
				tx = rootApi.tx.feeProxy.callWithFeePreferences(
					feeAsset.assetId,
					unitToPlanck(feeEstimate, feeAsset.decimals).toString(),
					batchTxs
				);

			const signedExtrinsic = await signRootTx(rootApi, wallet.address, wallet.provider, tx);

			const rootTx = await sendRootTx(signedExtrinsic);

			rootTx.on("txHashed", () => {
				setStatus("pending");
			});

			rootTx.on("txExtrinsicId", () => {
				setExplorerLink(rootTx.getHashLink());
			});

			rootTx.on("txFailed", (result) => {
				setStatus("error");
				setError(rootTx.decodeError(result));
			});

			rootTx.on("txSucceeded", () => {
				setStatus("success");
			});
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
		} catch (err: any) {
			setError(err?.message ?? err);
		}
	}, [wallet, rootApi, form, feeAsset, feeEstimate]);

	return {
		result: {
			error,
			status,
			explorerLink,
		},
		submitExtrinsic,
	};
};
