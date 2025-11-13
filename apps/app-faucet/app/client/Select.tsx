import clsx from "clsx";
import { FC, ReactNode, SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
	label: string;
	options: string[];
	selectClassName?: string;
	bottomLabel?: ReactNode;
}

export const Select: FC<SelectProps> = ({
	label,
	options,
	selectClassName,
	bottomLabel,
	...props
}) => {
	return (
		<div className="form-control w-full max-w-xs">
			<label className="label" htmlFor={props.id}>
				<span className="label-text font-semibold">{label}</span>
			</label>

			<select
				name={props.id}
				className={clsx(
					selectClassName,
					"select select-bordered border-off-white rounded-none text-[1.05rem] font-normal"
				)}
				{...props}
			>
				{options.map((option: string) => (
					<option key={option} value={option}>
						{option}
					</option>
				))}
			</select>

			{bottomLabel}
		</div>
	);
};
