import type { FC } from "react";
import JSONPretty from "react-json-pretty";

interface JSONViewerProps {
	data: Record<string, unknown>;
}

export const JSONViewer: FC<JSONViewerProps> = ({ data }) => {
	return (
		<JSONPretty
			data={data}
			themeClassName="max-h-[40rem] overflow-y-scroll rounded-sm p-4 text-sm"
			valueStyle="color: #4582A6"
			stringStyle="color: #7DC386;"
			mainStyle="background-color: #11171A;"
		/>
	);
};
