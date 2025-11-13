import { useIsMounted } from "@trnwa/libs/hooks";
import { useDom, useIsTrying } from "@trnwa/rest-api/libs/hooks";
import { Modal } from "@trnwa/ui";
import { type FC, Fragment, useEffect, useMemo } from "react";
import { RedocStandalone, type RedocStandaloneProps } from "redoc";
import type { ThemeInterface } from "redoc/typings/theme";
import type { Paths } from "swagger-jsdoc";

import { Playground, TryItButton } from "./";

const fontFamily = "var(--font-gilroy)";

const theme: ThemeInterface = {
	spacing: {
		unit: 4,
	},
	typography: {
		fontFamily,
		headings: {
			fontFamily,
		},
	},
};

interface RedocProps extends RedocStandaloneProps {
	routes: Record<string, Array<string>>;
}

export const Redoc: FC<RedocProps> = ({ routes, spec, ...props }) => {
	usePaths(routes);
	const isMounted = useIsMounted();

	const { isTrying, setIsTrying } = useIsTrying();

	const { path, query } = useMemo(() => {
		const { paths } = spec as { paths: Paths };
		const url = isTrying.split("GET ")[1];

		const _path = Object.keys(paths).find((path) => path === url);
		if (!_path) return { path: undefined, query: undefined };

		return {
			path: _path,
			query: paths[_path].get,
		};
	}, [spec, isTrying]);

	// Hide `Redocly` element
	useEffect(() => {
		if (!isMounted) return;

		const redocly = document.getElementsByClassName("sc-sLsrZ")?.[0];
		redocly?.setAttribute("style", "display: none;");
	}, [isMounted]);

	return (
		<Fragment>
			<Modal
				isOpen={!!isTrying}
				title={query?.summary ?? isTrying}
				closeHandler={() => setIsTrying("")}
				modalClassName="!bg-[#263238] !min-w-[45em]"
			>
				<Playground path={path} query={query} />
			</Modal>

			<RedocStandalone
				spec={spec}
				options={{
					theme,
					hideLoading: true,
					hideSchemaTitles: true,
					pathInMiddlePanel: true,
					hideDownloadButton: true,
					schemaExpansionLevel: "all",
				}}
				{...props}
			/>
		</Fragment>
	);
};

function usePaths(routes: RedocProps["routes"]) {
	const isMounted = useIsMounted();
	const prependNode = useDom("prepend");

	const paths = useMemo<Array<string>>(() => {
		if (!routes) return [];

		const _paths: Array<string> = [];

		Object.keys(routes).forEach((route) => {
			_paths.push(`/paths/~1v1~1${route}/get`);
			if (!routes[route]?.length) return;

			routes[route].forEach((method) => {
				if (method === "index") return;

				_paths.push(`/paths/~1v1~1${route}~1${method.replace("[", "{").replace("]", "}")}/get`);
			});
		});

		return _paths;
	}, [routes]);

	useEffect(() => {
		if (!isMounted) return;

		paths.forEach((path) => {
			const pathElement = document.getElementById(path);
			if (!pathElement) return;

			prependNode(
				pathElement,
				<TryItButton
					path={path}
					tryItClassName="relative left-14 top-[2.675rem] lg:hidden xl:flex"
				/>,
				`try-it-${path}`
			);
		});
	}, [isMounted, paths, prependNode]);
}
