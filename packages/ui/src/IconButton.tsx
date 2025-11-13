import clsx from "clsx";
import type { ButtonHTMLAttributes, FC } from "react";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	buttonClassName?: string;
}

export const IconButton: FC<IconButtonProps> = ({ children, buttonClassName, ...props }) => {
	return (
		<button className={clsx(buttonClassName, "rounded-full bg-grey-900 p-[12px]")} {...props}>
			{children}
		</button>
	);
};
