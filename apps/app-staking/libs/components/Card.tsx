import clsx from "clsx";
import type { FC, PropsWithChildren } from "react";

interface CardProps extends PropsWithChildren {
	cardClassName?: string;
}
export const Card: FC<CardProps> = ({ cardClassName, children }) => {
	return (
		<div
			className={clsx(cardClassName, "prose card mx-auto rounded-none border-white text-white p-8")}
		>
			{children}
		</div>
	);
};
