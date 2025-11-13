import { Gilroy } from "@trnwa/assets/fonts";
import "@trnwa/libs/globals.css";
import type { PropsWithChildren } from "react";

export const metadata = {
	title: "The Root Network REST API",
	description: "Documentation for The Root Network REST API",
};

export default function RootLayout({ children }: PropsWithChildren) {
	return (
		<html lang="en" className={Gilroy.className} data-theme="trn">
			<head>
				<link rel="icon" type="image/png" sizes="32x32" href="/favicon.png" />
			</head>
			<body>{children}</body>
		</html>
	);
}
