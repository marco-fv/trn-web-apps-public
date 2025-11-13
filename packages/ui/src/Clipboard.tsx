import { CheckIcon, ClipboardIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";
import { type FC, useCallback, useEffect, useState } from "react";

interface ClipboardProps {
	value: string | Record<string, unknown>;
	clipClassName?: string;
	iconClassName?: string;
}

export const Clipboard: FC<ClipboardProps> = ({ value, clipClassName, iconClassName }) => {
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		if (!copied) return;

		setTimeout(() => setCopied(false), 700);
	}, [copied]);

	const onCopyClick = useCallback(async () => {
		const valueString = typeof value === "string" ? value : JSON.stringify(value, null, 2);

		if ("clipboard" in navigator) {
			await navigator.clipboard.writeText(valueString);
		} else {
			document.execCommand("copy", true, valueString);
		}

		if (!copied) setCopied(true);
	}, [value, copied]);

	return (
		<span onClick={onCopyClick} className={clsx(clipClassName, "block cursor-pointer")}>
			{copied ? (
				<CheckIcon className={clsx(iconClassName, "h-5 w-5 text-gray-600")} />
			) : (
				<ClipboardIcon className={clsx(iconClassName, "h-5 w-5 text-gray-600")} />
			)}
		</span>
	);
};
