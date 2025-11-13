import { type FC, Fragment } from "react";

export const Copy: FC = () => {
	return (
		<Fragment>
			<h1 className="text-center p-8 text-4xl font-gilroy font-semibold text-primary">
				The Root Network Staking
			</h1>
			<div className="items-center m-auto space-y-6">
				<p className="prose text-center m-auto">
					Staking (otherwise known as Nominating) on The Root Network is the process where token
					holders become validators by placing their tokens as collateral and participating in the
					network’s consensus mechanism and earn rewards for their participation.
				</p>
			</div>
		</Fragment>
	);
};
