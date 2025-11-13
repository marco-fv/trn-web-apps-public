import { Gilroy } from "@trnwa/assets/fonts";
import "@trnwa/libs/globals.css";
import { useCheckExistingStake, WagmiClient } from "@trnwa/staking/libs/hooks";
import type { AppProps } from "next/app";
import Head from "next/head";
import { FC, Fragment } from "react";
import { WagmiConfig } from "wagmi";

export default function App({ Component, pageProps }: AppProps) {
	return (
		<Fragment>
			<Head>
				<title>The Root Network Staking</title>
				<meta name="description" content="The Root Network Staking" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<link rel="icon" href="/favicon.ico" />
			</Head>
			<main className={Gilroy.className}>
				<WagmiConfig client={WagmiClient}>
					<CheckExistingStake />
					<Component {...pageProps} />
				</WagmiConfig>
			</main>
		</Fragment>
	);
}

const CheckExistingStake: FC = () => {
	useCheckExistingStake();

	return null;
};
