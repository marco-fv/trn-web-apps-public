import { Gilroy } from "@trnwa/assets/fonts";
import "@trnwa/libs/globals.css";
import { metaMaskConnectors } from "@trnwa/libs/hooks";
import { Web3ReactProvider } from "@web3-react/core";
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
	return (
		<Web3ReactProvider connectors={[metaMaskConnectors]}>
			<main className={Gilroy.className}>
				<Component {...pageProps} />
			</main>
		</Web3ReactProvider>
	);
}
