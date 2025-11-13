import { COOLDOWN_TIME } from "@trnwa/app-faucet/libs/constants";
import type { Chain } from "@trnwa/app-faucet/libs/types";
import { atom, useAtom } from "jotai";
import { atomWithStorage } from "jotai/utils";
import { useCallback, useEffect, useState } from "react";

interface StoredCooldown {
	network: Chain;
	timestamp: number;
}

const storedCooldownAtom = atomWithStorage<Array<StoredCooldown>>(
	"cooldown",
	[] as Array<StoredCooldown>
);

const addCooldownToTimestamp = (timestamp: number) => timestamp + COOLDOWN_TIME * 1000;

export const storedCooldown = atom(
	(get) => get(storedCooldownAtom),
	(get, set, update: StoredCooldown) => {
		const updatedCooldowns = get(storedCooldownAtom).filter(
			(cooldown) => addCooldownToTimestamp(cooldown.timestamp) < Date.now()
		);

		set(storedCooldownAtom, [update, ...updatedCooldowns]);
	}
);

export const useStoredCooldown = (network: Chain) => {
	const [cooldown, setCooldown] = useState<number>();
	const [cooldowns, setCooldowns] = useAtom(storedCooldown);

	const addCooldown = useCallback(() => {
		setCooldown(1);
		setCooldowns({ network, timestamp: Date.now() });
	}, [network, setCooldowns]);

	useEffect(() => {
		const current = cooldowns.find(
			(cooldown) =>
				cooldown.network === network && addCooldownToTimestamp(cooldown.timestamp) > Date.now()
		);

		if (!current) return setCooldown(undefined);

		const difference = (addCooldownToTimestamp(current.timestamp) - Date.now()) / 1000;
		setCooldown(Math.ceil(60 - difference));
	}, [network, cooldowns]);

	return {
		cooldown,
		cooldowns,
		addCooldown,
		setCooldown,
		setCooldowns,
	};
};
