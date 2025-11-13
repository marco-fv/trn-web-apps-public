import { useAmountInput, useBalances, useConsts, useForm } from "@trnwa/staking/libs/hooks";
import { type FC, useCallback } from "react";

import { AmountInput, Balance } from "./";

export const SetAmount: FC = () => {
	const { form } = useForm();
	const consts = useConsts();
	const setAmount = useAmountInput(6);
	const { rootBalance } = useBalances();

	const onMaxClick = useCallback(() => {
		if (!rootBalance) return;

		setAmount(rootBalance.toString());
	}, [rootBalance, setAmount]);

	const minAmountText = `${(consts?.minNominatorBond ?? 0).toLocaleString()} ROOT`;

	return (
		<div className="space-y-6">
			<AmountInput
				id="amount-input"
				label={<AmountLabel />}
				onMaxClick={onMaxClick}
				placeholder={minAmountText}
				value={form?.amount?.toString() ?? ""}
				onChange={(e) => setAmount(e.target.value)}
			/>
			<div className="prose">
				<p>
					You need a minimum of {minAmountText} to Stake. Once staked, it will need to be unlocked
					before you can withdraw. Unlocking period is 28 days.
				</p>
				<p>
					The amount you stake should not be your full available amount to allow for transaction
					fees.
				</p>
			</div>
		</div>
	);
};

const AmountLabel: FC = () => {
	return (
		<div className="flex justify-between items-center">
			<div className="prose font-semibold text-white">Set Amount</div>
			<Balance />
		</div>
	);
};
