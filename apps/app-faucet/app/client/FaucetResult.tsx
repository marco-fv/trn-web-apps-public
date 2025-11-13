import { CheckIcon, ExclamationIcon } from "@trnwa/app-faucet/libs/icons";
import type { IFaucetResult } from "@trnwa/faucet/libs/types";
import clsx from "clsx";
import type { FC, ReactNode } from "react";

interface FaucetResultProps {
	result?: IFaucetResult;
}

const Icons: Record<IFaucetResult["type"], ReactNode> = {
	error: <ExclamationIcon type="error" />,
	warning: <ExclamationIcon type="warning" />,
	success: <CheckIcon />,
};

const TextColor: Record<IFaucetResult["type"], string> = {
	error: "text-red-500",
	warning: "text-orange-400",
	success: "text-green-700",
};

export const FaucetResult: FC<FaucetResultProps> = ({ result }) => {
	if (!result) return null;

	return (
		<div
			className={clsx(
				"text-center mt-4 flex items-center mx-auto w-fit justify-center",
				TextColor[result.type]
			)}
		>
			{Icons[result.type]}
			<span className="ml-1">{result.text}</span>
		</div>
	);
};
