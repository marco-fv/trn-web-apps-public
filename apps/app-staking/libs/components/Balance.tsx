import { useBalances } from "@trnwa/staking/libs/hooks";
import type { FC } from "react";

export const Balance: FC = () => {
	const { rootBalance } = useBalances();

	if (!rootBalance) return null;

	return (
		<div className="text-sm">
			<span className="text-gray-500">Balance:</span> {rootBalance.toFormat()} ROOT
		</div>
	);
};
