import clsx from "clsx";
import type { FC, InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
	label: string;
	inputClassName?: string;
}

export const Input: FC<InputProps> = ({ id, label, required, inputClassName, ...props }) => {
	return (
		<div className={clsx(inputClassName, "mt-2 max-w-xl text-sm mx-auto")}>
			<div>
				<label htmlFor={id} className="block text-sm font-medium">
					{label} {required && <span className="text-red-500">*</span>}
				</label>
				<div className="mt-1">
					<input
						id={id}
						className="block w-full appearance-none rounded-sm border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm text-black"
						{...props}
					/>
				</div>
			</div>
		</div>
	);
};
