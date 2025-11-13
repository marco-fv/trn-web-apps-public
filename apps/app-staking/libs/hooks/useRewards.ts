import { executeGraphQuery } from "@trnwa/staking/libs/utils";
import { useCallback, useEffect, useState } from "react";

import { useWallet } from "./";

//eslint-disable-next-line @typescript-eslint/no-empty-interface
interface Rewards {}

export const useRewards = () => {
	const { wallet } = useWallet();

	const [rewards, setRewards] = useState<Rewards>();

	const fetchRewards = useCallback(async (address: string) => {
		const { data, errors } = await executeGraphQuery("", { address });

		if (errors) throw errors[0];

		setRewards(data);
	}, []);

	useEffect(() => {
		if (!wallet?.address) return;

		fetchRewards(wallet.address);
	}, [wallet, fetchRewards]);

	return rewards;
};
