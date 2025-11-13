import Head from "next/head";

export default function Home() {
	return (
		<>
			<Head>
				<title>The Root Network Hub</title>
				<meta name="description" content="The Root Network Hub" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<link rel="icon" href="/favicon.ico" />
			</Head>
			<main className="text-white bg-black h-screen w-screen">
				<h1 className="text-center p-12 text-4xl font-gilroy font-semibold text-primary">
					The Root Network Hub
				</h1>
			</main>
		</>
	);
}
