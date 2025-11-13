import { Faucet } from "@trnwa/app-faucet/app/client";

export default function Home() {
	return (
		<main className="bg-black text-white h-screen w-screen">
			<div className="absolute top-1/3 left-1/2 translate-x-[-50%] translate-y-[-33.33%]">
				<h1 className="text-center pb-12 text-4xl font-gilroy font-medium text-white">
					The Root Network Faucet
				</h1>
				<Faucet />
			</div>
		</main>
	);
}
