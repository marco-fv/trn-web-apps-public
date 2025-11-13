import { getApiDocs } from "@trnwa/rest-api/libs/utils";

import { Redoc } from "./client";

const fetchRoutes = async () => {
	const { GET } = await import("./api/getRoutes");

	return (await GET()).json();
};

export default async function Home() {
	return (
		<div className="p-2 bg-gray-200">
			<Redoc spec={getApiDocs()} routes={await fetchRoutes()} />
		</div>
	);
}
