import { useForm } from "@trnwa/staking/libs/hooks";
import type { RewardKey } from "@trnwa/staking/libs/hooks/useForm/types";
import clsx from "clsx";
import { type FC, useEffect, useState } from "react";

import { AddressInput } from "./";

interface RewardOption {
	key: RewardKey;
	label: string;
	description: string;
}

const options: Array<RewardOption> = [
	{
		key: "Staked",
		label: "Compound",
		description: "Add payouts to your existing staked balance automatically.",
	},
	{
		key: "Account",
		label: "To your account",
		description: "Payouts are sent to your account as free balance.",
	},
	{
		key: "Account",
		label: "To another account",
		description: "Send payouts to another account as free balance.",
	},
];

export const RewardSettings: FC = () => {
	const { form, setReward } = useForm();

	const [checked, setChecked] = useState(0);
	const [collapseOpen, setCollapseOpen] = useState(false);

	useEffect(() => {
		setReward(options[checked].key);

		setCollapseOpen(checked === 2);
	}, [checked, setReward]);

	return (
		<div className="space-y-6">
			<label htmlFor="reward-settings" className="font-semibold">
				Reward Settings
			</label>
			<div id="reward-settings" className="text-sm w-full space-y-4">
				{options.map(({ label, description }, i) => (
					<div
						key={i}
						onClick={() => setChecked(i)}
						className="cursor-pointer flex items-center justify-between border border-off-white bg-base-100 p-4"
					>
						<div>
							<div>{label}</div>
							<div className="prose text-sm">{description}</div>
						</div>

						<input
							readOnly
							type="checkbox"
							checked={checked === i}
							className="flex checkbox h-6 w-6 rounded-3xl"
						/>
					</div>
				))}
				<div className={clsx("collapse", collapseOpen ? "collapse-open" : "collapse-close")}>
					<div className="collapse-content p-0">
						<AddressInput
							id="address-input"
							label="Enter Account"
							address={form.reward.address}
							value={form.reward?.address ?? ""}
							placeholder="Enter a valid Root Network address"
							onChange={(e) => setReward("Account", e.target.value)}
						/>
					</div>
				</div>
			</div>
		</div>
	);
};
