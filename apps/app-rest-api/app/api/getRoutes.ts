import fs from "fs";
import { NextResponse } from "next/server";

export async function GET() {
	const baseRoute = "./pages/api/v1";

	const routes: Record<string, Array<string>> = await new Promise((resolve, reject) => {
		fs.readdir(baseRoute, (err, files) => {
			if (err) reject(err.message);

			const routes = files.reduce((acc, file) => {
				const route = file.replace(".ts", "");
				return { ...acc, [route]: [] };
			}, {});

			resolve(routes);
		});
	});

	await Promise.all(
		Object.keys(routes).map(async (route) => {
			await new Promise<void>((resolve) => {
				fs.readdir(`${baseRoute}/${route}`, (err, files) => {
					if (err) return resolve();

					files.forEach((file) => {
						routes[route] = [...routes[route], file.replace(".ts", "")];
					});

					resolve();
				});
			});
		})
	);

	return NextResponse.json(routes);
}
