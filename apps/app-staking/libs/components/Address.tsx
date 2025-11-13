import { truncateEthAddress } from "@trnwa/staking/libs/utils";
import clsx from "clsx";
import { utils as ethers } from "ethers";
import { type FC, Fragment, type PropsWithChildren, useMemo } from "react";
import Jazzicon, { jsNumberForAddress } from "react-jazzicon";

interface AddressProps extends PropsWithChildren {
	address?: string;
	label: string;
}

export const Address: FC<AddressProps> = ({ address, label, children }) => {
	const isValidAddress = useMemo(() => (address ? ethers.isAddress(address) : false), [address]);

	return (
		<Fragment>
			{label && (
				<label htmlFor={label} className="font-semibold py-2">
					{label}
				</label>
			)}
			<div className="w-full border border-off-white p-4 bg-base-100" id={label}>
				<div className="flex items-center">
					<div className="flex flex-1">
						{isValidAddress && (
							<span className="flex pr-4">
								<Jazzicon diameter={28} seed={jsNumberForAddress(address as string)} />
							</span>
						)}

						<div className={clsx("text-lg", !address && "text-gray-500")}>
							{address ? truncateEthAddress(address) : "Connect your wallet to continue"}
						</div>
					</div>

					{children}
				</div>
			</div>
		</Fragment>
	);
};
