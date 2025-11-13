import { useWallet } from "@trnwa/staking/libs/hooks";
import type { Extrinsic } from "@trnwa/staking/libs/types";
import { getRootAssets } from "@trnwa/staking/libs/utils";
import { atom, useAtom } from "jotai";
import { useCallback, useEffect } from "react";

import type { FormUpdate, IForm, RewardKey } from "./types";

const formAtom = atom<IForm>({
	asset: getRootAssets()[0].assetId,
	reward: {
		address: "",
		key: "Staked",
	},
	amount: "",
	address: "",
	validators: [],
	extrinsic: undefined,
});

const formSetterAtom = atom(
	(get) => get(formAtom),
	(get, set, { key, value }: FormUpdate) => {
		set(formAtom, { ...get(formAtom), [key]: value });
	}
);

export const useForm = () => {
	const { wallet } = useWallet();

	const [form, setForm] = useAtom(formSetterAtom);

	useEffect(() => {
		if (!wallet?.address) return;

		setForm({
			key: "address",
			value: wallet?.address,
		});
	}, [wallet?.address, setForm]);

	const setAmount = useCallback((value: string) => setForm({ key: "amount", value }), [setForm]);

	const setReward = useCallback(
		(key: RewardKey, address?: string) =>
			setForm({ key: "reward", value: { key, address } as IForm[keyof IForm] }),
		[setForm]
	);

	const setValidators = useCallback(
		(value: Array<string>) => setForm({ key: "validators", value }),
		[setForm]
	);

	const setAsset = useCallback(
		(assetId: number) =>
			setForm({
				key: "asset",
				value: assetId,
			}),
		[setForm]
	);

	const setExtrinsic = useCallback(
		(value: Extrinsic) =>
			setForm({
				value,
				key: "extrinsic",
			}),
		[setForm]
	);

	return { form, setForm, setAmount, setReward, setValidators, setAsset, setExtrinsic };
};
