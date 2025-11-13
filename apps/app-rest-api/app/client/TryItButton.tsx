import { useIsTrying } from "@trnwa/rest-api/libs/hooks";
import { Button } from "@trnwa/ui";
import { type FC, useCallback } from "react";

interface TryItButtonProps {
	path: string;
	tryItClassName?: string;
}

export const TryItButton: FC<TryItButtonProps> = ({ path, tryItClassName }) => {
	const { setIsTrying } = useIsTrying();

	const onTryItClick = useCallback(() => {
		const endpoint = path.split("/paths/~1v1~1")[1].split("/get")[0].replace("~1", "/");

		setIsTrying(`GET /v1/${endpoint}`);
	}, [path, setIsTrying]);

	return (
		<div className={tryItClassName}>
			<Button
				variant="small"
				onClick={onTryItClick}
				buttonClassName="text-black border-black rounded"
			>
				Try it
			</Button>
		</div>
	);
};
