import clsx from "clsx";
import { utils as ethers } from "ethers";
import { useMemo } from "react";
import type { FC, InputHTMLAttributes } from "react";
import Jazzicon, { jsNumberForAddress } from "react-jazzicon";

interface AddressInputProps extends InputHTMLAttributes<HTMLInputElement> {
	address?: string;
	label: string;
}

export const AddressInput: FC<AddressInputProps> = ({ address, label, ...props }) => {
	const isValidAddress = useMemo(() => (address ? ethers.isAddress(address) : false), [address]);

	return (
		<div className="form-control flex w-full">
			<label className="label" htmlFor={props.id}>
				<span className="label-text font-semibold w-full">{label}</span>
			</label>

			<label className="input-group items-center">
				{isValidAddress && (
					<div className="input input-lg input-bordered border-off-white border-r-0 items-center flex !rounded-none focus:outline-none">
						<span className="flex p-0 bg-transparent">
							<Jazzicon diameter={28} seed={jsNumberForAddress(address as string)} />
						</span>
					</div>
				)}
				<input
					type="text"
					name={props.id}
					className={clsx(
						"input input-lg input-bordered border-off-white w-full !rounded-none focus:outline-none text-lg",
						isValidAddress && "border-l-0 p-0"
					)}
					{...props}
				/>
			</label>
		</div>
	);
};
