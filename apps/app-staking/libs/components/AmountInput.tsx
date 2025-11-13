import type { FC, InputHTMLAttributes, ReactNode } from "react";

interface AmountInputProps extends InputHTMLAttributes<HTMLInputElement> {
	label: string | ReactNode;
	onMaxClick: () => void;
}

export const AmountInput: FC<AmountInputProps> = ({ label, onMaxClick, ...props }) => {
	return (
		<div className="form-control w-full">
			<label className="label" htmlFor={props.id}>
				<span className="label-text font-semibold w-full">{label}</span>
			</label>

			<label className="input-group items-center">
				<input
					type="text"
					name={props.id}
					className="input input-lg input-bordered border-off-white border-r-0 w-full !rounded-none focus:outline-none text-lg"
					{...props}
				/>
				<div
					onClick={onMaxClick}
					className="input input-lg input-bordered border-off-white border-l-0 items-center text-primary font-bold flex !w-[3em] pr-[3.3em] !rounded-none focus:outline-none text-lg cursor-pointer"
				>
					MAX
				</div>
			</label>
		</div>
	);
};
