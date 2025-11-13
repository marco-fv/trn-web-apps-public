import { useWallet } from "@trnwa/staking/libs/hooks";
import { useIsMounted } from "@trnwa/libs/hooks";
import { Button } from "@trnwa/ui";
import { type FC, Fragment, useCallback } from "react";

interface StakeButtonProps {
	stepIndex: number;
	onStakeButtonClick: () => void;
}

export const StakeButton: FC<StakeButtonProps> = ({ stepIndex, onStakeButtonClick }) => {
	const isMounted = useIsMounted();
	const { wallet, connectWallet } = useWallet();

	const onButtonClick = useCallback(() => {
		if (!wallet?.isConnected) return connectWallet();

		onStakeButtonClick();
	}, [wallet?.isConnected, connectWallet, onStakeButtonClick]);

	// Prevent React hydration error from wallet autoConnect
	if (!isMounted) return <Button buttonClassName="mt-12" isLoading />;

	return (
		<Button buttonClassName="mt-12" onClick={onButtonClick}>
			{wallet?.isConnected ? (
				<Fragment>
					{stepIndex < 4 && "Next"}
					{stepIndex === 4 && "Submit"}
					{stepIndex === 5 && "View Stake"}
				</Fragment>
			) : (
				<Fragment>Connect Wallet</Fragment>
			)}
		</Button>
	);
};
