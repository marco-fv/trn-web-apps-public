import { useConsts, useRootApi, useWallet } from "@trnwa/staking/libs/hooks";
import { AnyApi } from "@trnwa/staking/libs/types";
import { planckToUnit, removeCommas } from "@trnwa/staking/libs/utils";
import { setStateWithRef } from "@trnwa/libs/utils";
import BigNumber from "bignumber.js";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type { BalanceLedger, BalancesAccount } from "./types";

export const useBalances = () => {
	const consts = useConsts();
	const { wallet, storedAccount } = useWallet();
	const { rootApi } = useRootApi();

	const [ledger, setLedger] = useState<BalanceLedger>();
	const [balances, setBalances] = useState<BalancesAccount>();

	const [unsubs, setUnsubs] = useState<Array<AnyApi>>([]);
	const unsubsRef = useRef(unsubs);

	const [rootBalance, feeBalance] = useMemo(() => {
		if (!balances?.balance) return [];

		return [planckToUnit(balances.balance.free, 6), planckToUnit(balances.balance.fee, 6)];
	}, [balances?.balance]);

	const subscribeToBalances = useCallback(
		async (address: string) => {
			if (!rootApi || !consts) return;

			return await rootApi.queryMulti<AnyApi>(
				[
					[rootApi.query.system.account, address],
					[rootApi.query.balances.locks, address],
					[rootApi.query.staking.bonded, address],
					[rootApi.query.staking.nominators, address],
					[rootApi.query.assets.account, [2, address]],
				],
				async ([{ data }, locks, bonded, nominations, feeBalance]) => {
					const account: BalancesAccount = {
						address,
					};
					const free = new BigNumber(data.free.toString());
					const reserved = new BigNumber(data.reserved.toString());
					const miscFrozen = new BigNumber(data.miscFrozen.toString());
					const feeFrozen = new BigNumber(data.feeFrozen.toString());
					const freeAfterReserve = BigNumber.max(
						free.minus(consts.existentialDeposit),
						new BigNumber(0)
					);
					const fee = new BigNumber(
						feeBalance.unwrapOr({ balance: new BigNumber(0) }).balance.toString()
					);

					// set account balances to context
					account.balance = {
						fee,
						free,
						reserved,
						miscFrozen,
						feeFrozen,
						freeAfterReserve,
					};

					// get account locks
					account.locks = locks
						.toHuman()
						?.map((lock: AnyApi) => new BigNumber(removeCommas(lock.amount)));

					// set account bonded (controller) or null
					account.bonded = bonded.unwrapOr(null)?.toHuman();

					// set account nominations.
					const newNominations = nominations.unwrapOr(null);
					account.nominations = {
						targets: newNominations?.targets?.toHuman() ?? [],
						submittedIn: newNominations?.submittedIn?.toHuman() ?? 0,
					};

					setBalances(account);
				}
			);
		},
		[rootApi, consts]
	);

	const subscribeToLedger = useCallback(
		async (address: string) => {
			if (!rootApi) return;

			return await rootApi.queryMulti<AnyApi>(
				[[rootApi.query.staking.ledger, address]],
				async ([result]) => {
					const ledger = result.unwrapOr(null);
					if (!ledger) return;

					const { stash, total, active, unlocking } = ledger;

					// format unlocking chunks
					const _unlocking = unlocking.toHuman()?.map(({ era, value }: AnyApi) => ({
						era: Number(removeCommas(era)),
						value: new BigNumber(removeCommas(value)),
					}));

					setLedger({
						address,
						stash: stash.toHuman(),
						active: new BigNumber(removeCommas(active.toString())),
						total: new BigNumber(removeCommas(total.toString())),
						unlocking: _unlocking,
					});
				}
			);
		},
		[rootApi]
	);

	const unsubscribe = () => {
		Object.values(unsubsRef.current).forEach((unsub: AnyApi) => {
			unsub();
		});
	};

	useEffect(() => {
		if (!wallet?.address) return;

		const subscribe = async (address: string) => {
			const unsubs = await Promise.all([subscribeToBalances(address), subscribeToLedger(address)]);
			setStateWithRef([...unsubsRef.current, ...unsubs].filter(Boolean), setUnsubs, unsubsRef);
		};

		subscribe(wallet.address);

		return () => {
			unsubscribe();
		};
	}, [wallet?.address, subscribeToBalances, subscribeToLedger]);

	// Clean up balances if user disconnects wallet
	useEffect(() => {
		if (storedAccount) return;

		setLedger(undefined);
		setBalances(undefined);
		unsubscribe();
	}, [storedAccount]);

	return { balances, ledger, rootBalance, feeBalance };
};
