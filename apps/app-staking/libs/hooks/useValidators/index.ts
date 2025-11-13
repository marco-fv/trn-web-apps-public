import { useRootApi } from "@trnwa/staking/libs/hooks";
import type { AnyApi } from "@trnwa/staking/libs/types";
import { setStateWithRef } from "@trnwa/libs/utils";
import BigNumber from "bignumber.js";
import { shuffle } from "lodash";
import { useCallback, useEffect, useRef, useState } from "react";

import type { SessionValidators, Validator } from "./types";

export const useValidators = () => {
	const { rootApi, activeEra } = useRootApi();

	const [unsubs, setUnsubs] = useState<Array<AnyApi>>([]);
	const unsubsRef = useRef(unsubs);

	const [avgCommission, setAvgCommission] = useState<number>();
	const [validators, setValidators] = useState<Array<Validator>>();
	const [sessionValidators, setSessionValidators] = useState<SessionValidators>();

	const fetchValidators = useCallback(async () => {
		if (!rootApi) return;

		// fetch validator set
		const v: Array<Validator> = [];
		let totalNonAllCommission = new BigNumber(0);

		const exposures = await rootApi.query.staking.validators.entries();
		exposures.forEach(([a, p]: AnyApi) => {
			const address = a.args[0].toHuman();
			const prefs = p.toHuman();

			const commission = new BigNumber(prefs.commission.slice(0, -1));

			if (!commission.isEqualTo(new BigNumber(100))) {
				totalNonAllCommission = totalNonAllCommission.plus(commission);
			}

			v.push({
				address,
				prefs: {
					commission: Number(commission.toFixed(2)),
					blocked: prefs.blocked,
				},
			});
		});

		// get average network commission for all non-100% commissioned validators.
		const notFullCommissionCount = exposures.filter((e: AnyApi) => e.commission !== "100%").length;

		const average = notFullCommissionCount
			? totalNonAllCommission.dividedBy(notFullCommissionCount).decimalPlaces(2).toNumber()
			: 0;

		setAvgCommission(average);
		// shuffle validators before setting them.
		setValidators(shuffle(v));
	}, [rootApi]);

	const unsubscribe = () => {
		Object.values(unsubsRef.current).forEach((unsub: AnyApi) => {
			unsub();
		});
	};

	useEffect(() => {
		if (!rootApi) return;

		const subscribeSessionValidators = async () => {
			const unsub: AnyApi = await rootApi.query.session.validators((v: AnyApi) => {
				setSessionValidators((prev) => ({
					...prev,
					list: v.toHuman(),
					unsub,
				}));
			});

			setStateWithRef(unsubsRef.current.concat(unsub), setUnsubs, unsubsRef);
		};

		fetchValidators();
		subscribeSessionValidators();

		return () => {
			unsubscribe();
		};
	}, [rootApi, activeEra, fetchValidators]);

	return { avgCommission, validators, sessionValidators };
};
