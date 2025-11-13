import { useBalances, useWallet } from "@trnwa/staking/libs/hooks";
import { planckToUnit } from "@trnwa/staking/libs/utils";
import { Button } from "@trnwa/ui/Button";
import { FC } from "react";

interface ViewStakeProps {
	rewards: number;
}

export const ViewStake: FC<ViewStakeProps> = ({ rewards }) => {
	const { disconnectWallet } = useWallet();
	const { balances, ledger } = useBalances();

	const nominated = balances?.nominations?.targets?.length ?? 0;
	const initialStake = planckToUnit(ledger?.total, 6).toFormat();

	return (
		<div className="space-y-6">
			<div className="font-semibold text-xl">Your Stake</div>

			<div className="flex w-full items-center">
				<div className="flex flex-1">
					<div>
						<StakeItem label="Initial Stake" value={`${initialStake} ROOT`} />
						<StakeItem label="Validators" value={nominated} />
						<StakeItem label="Rewards" value={`${rewards.toLocaleString()} ROOT`} />
					</div>
				</div>

				<div className="space-y-2">
					<Button variant="small" buttonClassName="block">
						Manage
					</Button>
					<p className="prose text-sm text-center uppercase">
						<span onClick={() => disconnectWallet()} className="hover:text-blue cursor-pointer">
							Logout
						</span>
					</p>
				</div>
			</div>
		</div>
	);
};

const StakeItem: FC<{ label: string; value?: string | number }> = ({ label, value }) => {
	return (
		<div className="flex items-center">
			<div>
				{label}: <span className="prose">{value}</span>
			</div>
		</div>
	);
};
