import type { Option } from "@polkadot/types";
import type { AnyApi } from "@trnwa/staking/libs/types";
import { useRouter } from "next/router";
import { useEffect } from "react";

import { useRootApi, useWallet } from "./";
import { useIsMounted } from "@trnwa/libs/hooks";

/*
 * Initiates ROOT Api and navigates based on stake status
 */
export const useCheckExistingStake = () => {
	const isMounted = useIsMounted();
	const { rootApi } = useRootApi();
	const { storedAccount } = useWallet();
	const { push: navigate } = useRouter();

	useEffect(() => {
		if (!rootApi || !isMounted) return;

		if (!storedAccount) {
			navigate("/new");
			return;
		}

		const checkExistingStake = async () => {
			if (!rootApi) return;

			const ledgerOption = (await rootApi.query.staking.ledger(storedAccount)) as Option<AnyApi>;
			const ledger = ledgerOption.unwrapOr(null);

			return !!ledger;
		};

		checkExistingStake().then((hasStake) => navigate(hasStake ? "/me" : "/new"));
		//@FIXME: Adding `navigate` (or `router`) causes infinite loop
		//eslint-disable-next-line react-hooks/exhaustive-deps
	}, [rootApi, isMounted, storedAccount]);
};
