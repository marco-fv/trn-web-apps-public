import { useTimeout } from "@trnwa/app-faucet/libs/hooks";
import { InfoIcon } from "@trnwa/app-faucet/libs/icons";
import type { Dispatch, FC, SetStateAction } from "react";
import { useState } from "react";

interface CooldownProps {
	max: number;
	cooldown?: number;
	setCooldown: Dispatch<SetStateAction<number | undefined>>;
}

export const Cooldown: FC<CooldownProps> = ({ max, cooldown, setCooldown }) => {
	const [widths, setWidths] = useState("0%");

	// trigger the CSS transition animation
	useTimeout(() => {
		setWidths("100%");
	}, 100);

	// then stop the animation after the cooldown duration has been reached
	useTimeout(() => {
		setCooldown(undefined);
	}, max * 1000);

	if (!cooldown) return null;

	return (
		<div className="mt-9 btn btn-outline cursor-not-allowed relative rounded-none focus:outline-none w-full font-bold text-white/75 text-base text-center btn-disabled border-white/20 normal-case">
			<div
				style={{ width: widths, transition: `width ${max}s linear` }}
				className="absolute h-full left-0 top-0 bg-gradient-to-r from-primary/25 to-primary/50 cursor-not-allowed"
			/>
			<p className="flex items-center justify-center">
				<InfoIcon iconClassName="h-6 stroke-white/75" />
				<span className="ml-2">{`${max} second cooldown between claims`}</span>
			</p>
		</div>
	);
};
