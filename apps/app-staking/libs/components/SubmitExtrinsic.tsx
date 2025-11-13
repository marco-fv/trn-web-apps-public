import { useFeeEstimate, useForm, useWallet } from "@trnwa/staking/libs/hooks";
import { getRootAssets } from "@trnwa/staking/libs/utils";
import { FC, useMemo } from "react";

export const SubmitExtrinsic: FC = () => {
	const { wallet } = useWallet();
	const { form, setAsset } = useForm();
	const { feeAsset, feeEstimate } = useFeeEstimate();

	const displayForm = useMemo(() => {
		if (!wallet.address || !feeAsset) return;

		let reward: string | undefined;
		if (form.reward?.address) reward = form.reward.address;
		else if (form.reward.key === "Account") reward = wallet.address;

		return {
			amount: form.amount,
			reward: reward ?? "Compound",
			validators: form.validators,
			feeAsset: feeAsset.symbol,
		};
	}, [form, wallet?.address, feeAsset]);

	return (
		<div className="space-y-6">
			<div className="space-y-6">
				<label htmlFor="select-asset" className="font-semibold">
					Select Payment Asset
				</label>
				<div id="select-asset" className="text-sm w-full space-y-4">
					{getRootAssets().map(({ symbol, assetId }) => (
						<div
							key={assetId}
							onClick={() => setAsset(assetId)}
							className="cursor-pointer flex items-center justify-between border border-off-white bg-base-100 p-4"
						>
							<div>
								<div>{symbol}</div>
								<div className="prose text-sm">
									{symbol === "XRP" ? (
										<p>
											Native Gas Token <strong className="tracking-wide">$XRP</strong>
										</p>
									) : (
										<p>
											<strong className="tracking-wide">${symbol}</strong> via The Root Network DEX
										</p>
									)}
								</div>
							</div>

							<input
								readOnly
								type="checkbox"
								checked={form.asset === assetId}
								className="flex checkbox h-6 w-6 rounded-3xl"
							/>
						</div>
					))}
				</div>
			</div>

			<div>
				<label htmlFor="confirm-stake" className="font-semibold">
					Confirm Stake
				</label>
				<pre id="confirm-stake" className="rounded-none">
					<code>{JSON.stringify(displayForm, null, 2)}</code>
				</pre>
			</div>

			{feeAsset && feeEstimate && (
				<div className="text-center">
					Estimated Fee: {Number(feeEstimate).toFixed(feeAsset.decimals)} {feeAsset.symbol}
				</div>
			)}
		</div>
	);
};
