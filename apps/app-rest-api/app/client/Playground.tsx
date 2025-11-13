import { Button, Clipboard, Input, Loading } from "@trnwa/ui";
import { type FC, Fragment, useCallback, useMemo, useState } from "react";
import type { Operation, Parameter, Schema } from "swagger-jsdoc";

import { JSONViewer } from "./";

interface PlaygroundProps {
	path?: string;
	query?: Operation;
}

export const Playground: FC<PlaygroundProps> = ({ path, query }) => {
	const [isFetching, setIsFetching] = useState<boolean>(false);
	const [params, setParams] = useState<Record<string, string>>();
	const [result, setResult] = useState<Record<string, unknown>>();

	const queryUrl = useMemo(() => {
		if (!path || !query) return;
		if (!params) return path;

		const pathParam = path.match(/\/\{(.*)\}/)?.[1];

		let adjustedPath = path;
		let paramString: string | undefined;
		if (pathParam) {
			adjustedPath = path.replace(/\/\{(.*)\}/, params?.[pathParam] ? `/${params[pathParam]}` : "");
			paramString = new URLSearchParams(removeObjectKeyPair(params, pathParam))?.toString();
		} else {
			paramString = new URLSearchParams(params)?.toString();
		}

		return paramString ? `${adjustedPath}/?${paramString}` : adjustedPath;
	}, [path, query, params]);

	const onFetchClick = useCallback(async () => {
		if (!queryUrl) return;
		setIsFetching(true);

		const res = await fetch(queryUrl, {
			method: "GET",
			headers: {
				"Content-Type": "application/json",
			},
		});
		setResult(await res.json());

		setParams(undefined);
		setIsFetching(false);
	}, [queryUrl]);

	return (
		<Fragment>
			{result && (
				<div className="space-y-4 -mt-12">
					<Clipboard
						value={result}
						clipClassName="relative flex flex-row-reverse top-11 right-px"
						iconClassName="h-6 w-6 stroke-gray-300 hover:stroke-gray-500"
					/>
					<JSONViewer data={result} />

					<Button buttonClassName="mt-6" onClick={() => setResult(undefined)}>
						Retry
					</Button>
				</div>
			)}

			{!result && (
				<div className="-mt-4">
					{!query && (
						<div className="flex justify-center">
							<Loading />
						</div>
					)}

					{query && (
						<div className="mx-auto w-full space-y-4">
							{queryUrl && (
								<p
									onClick={() => void copyToClipboard(queryUrl)}
									className="break-words text-gray-300 hover:text-gray-500 cursor-copy"
								>
									{queryUrl}
								</p>
							)}

							{query?.parameters?.map((param, i) => {
								const { name, required, schema } = param as Parameter;

								return (
									<Input
										key={i}
										id={name}
										label={name}
										required={required}
										type={(schema as Schema)?.type}
										onChange={(e) =>
											setParams((prev) => ({
												...prev,
												[name]: e.target.value,
											}))
										}
									/>
								);
							})}

							<div className="flex justify-center">
								<Button
									onClick={onFetchClick}
									isLoading={isFetching}
									buttonClassName="mt-6 w-[90%]"
								>
									Fetch
								</Button>
							</div>
						</div>
					)}
				</div>
			)}
		</Fragment>
	);
};

// Importing these from `utils` causes an error

async function copyToClipboard(value: string) {
	if ("clipboard" in navigator) {
		await navigator.clipboard.writeText(value);
	} else {
		document.execCommand("copy", true, value);
	}
}

function removeObjectKeyPair<T extends Record<string, unknown>>(obj: T, key: string) {
	return Object.keys(obj).reduce((acc, curr) => {
		if (curr === key) return acc;

		return {
			...acc,
			[curr]: obj[curr],
		};
	}, {} as T);
}
