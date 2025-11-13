import { useWallet } from "@trnwa/staking/libs/hooks";
import { useIsMounted } from "@trnwa/libs/hooks";
import type { FC } from "react";

import { Address, Balance } from "./";

export const SelectAccount: FC = () => {
	const { wallet } = useWallet();
	const isMounted = useIsMounted();

	return (
		<Address label="Selected Account" address={isMounted ? wallet?.address : ""}>
			<Balance />
		</Address>
	);
};
