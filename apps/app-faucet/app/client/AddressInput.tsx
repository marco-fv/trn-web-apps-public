import { useAuth } from "@futureverse/auth-react";
import clsx from "clsx";
import { utils as ethers } from "ethers";
import { FC, InputHTMLAttributes, useEffect, useMemo, useState } from "react";
import Jazzicon, { jsNumberForAddress } from "react-jazzicon";

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface AddressInputProps extends InputHTMLAttributes<HTMLInputElement> {}

export const AddressInput: FC<AddressInputProps> = ({ ...props }) => {
	const { userSession } = useAuth();
	const [address, setAddress] = useState<string>("");

	useEffect(() => {
		if (!userSession) return;

		setAddress(userSession.futurepass);
	}, [userSession]);

	const isValidAddress = useMemo(() => ethers.isAddress(address), [address]);

	return (
		<div className="form-control w-full">
			<label className="label" htmlFor="address-input">
				<span className="label-text font-semibold">Address</span>
			</label>

			<label className="input-group">
				{isValidAddress && (
					<span className="!rounded-none border border-off-white border-r-0">
						<Jazzicon diameter={28} seed={jsNumberForAddress(address as string)} />
					</span>
				)}

				<input
					type="text"
					name={props.id}
					value={address}
					onChange={(e) => setAddress(e.target.value)}
					placeholder="Enter a valid Root Network address"
					className={clsx(
						isValidAddress && "!border-l-0",
						"input input-bordered border-off-white w-full !rounded-none focus:outline-none text-lg"
					)}
					{...props}
				/>
			</label>
		</div>
	);
};
