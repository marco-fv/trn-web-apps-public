import { useCallback, useMemo } from "react";

import { useForm } from "./";

export const useAmountInput = (decimals: number) => {
	const { setAmount } = useForm();

	const limitDecimalsRegExp = useMemo(() => {
		return new RegExp(String.raw`^(?:[1-9]\d*|0)?(?:\.\d{1,${decimals}}|\.)?$`, "g");
	}, [decimals]);

	const updateAmount = useCallback(
		(amount: string) => {
			if (amount === ".") return setAmount("0.");

			const match = amount.match(limitDecimalsRegExp);
			if (!match?.length) return;

			setAmount(match[0]);
		},
		[limitDecimalsRegExp, setAmount]
	);

	return updateAmount;
};
