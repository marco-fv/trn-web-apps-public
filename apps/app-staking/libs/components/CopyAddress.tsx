import { CheckIcon, ClipboardIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";
import { type FC, useEffect, useState } from "react";

interface CopyAddressProps {
	value: string;
	copyClassName?: string;
	onCopyClick?: () => void;
}

export const CopyAddress: FC<CopyAddressProps> = ({ value, copyClassName, onCopyClick }) => {
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		if (copied) {
			setTimeout(() => {
				setCopied(false);
			}, 700);
		}
	}, [copied]);

	const copyThis = async () => {
		if ("clipboard" in navigator) {
			await navigator.clipboard.writeText(value);
		} else {
			document.execCommand("copy", true, value);
		}
		if (!copied) {
			setCopied(true);
		}
	};

	const classes = "h-5 w-5 text-off-white";

	return (
		<div
			onClick={() => {
				copyThis();
				onCopyClick?.();
			}}
			className={clsx("flex cursor-copy", copyClassName)}
		>
			{copied ? <CheckIcon className={classes} /> : <ClipboardIcon className={classes} />}
		</div>
	);
};
