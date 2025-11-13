import Image from "next/image";
import { type ComponentProps, type FC, useMemo } from "react";

import closeIcon from "./icons/close-icon.svg";
import listIcon from "./icons/list-icon.svg";

interface IconProps extends Omit<ComponentProps<typeof Image>, "alt" | "src"> {
	size: number;
	type: "listIcon" | "closeIcon";
}

export const Icon: FC<IconProps> = ({ size, type, ...props }) => {
	const getSrc = () => {
		switch (type) {
			case "listIcon":
				return listIcon;
			case "closeIcon":
				return closeIcon;

			default:
				return listIcon;
		}
	};

	// `listIcon` -> `List icon`
	const alt = useMemo(() => {
		const result = type.replace(/([A-Z])/g, " $1");
		return result[0].toUpperCase() + result.substring(1).toLowerCase();
	}, [type]);

	return (
		<Image
			alt={alt}
			priority
			unoptimized
			src={getSrc()}
			style={{ height: size, width: size, maxWidth: "unset" }}
			{...props}
		/>
	);
};
