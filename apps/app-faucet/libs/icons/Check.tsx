import clsx from "clsx";
import type { FC } from "react";

interface CheckIconProps {
	iconClassName?: string;
}

export const CheckIcon: FC<CheckIconProps> = ({ iconClassName }) => {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			fill="none"
			viewBox="0 0 24 24"
			strokeWidth={1.5}
			stroke="currentColor"
			className={clsx("d-6 h-6 stroke-green-700", iconClassName)}
		>
			<path
				strokeLinecap="round"
				strokeLinejoin="round"
				d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
			/>
		</svg>
	);
};
