import { Gilroy } from "@trnwa/assets/fonts";
import "@trnwa/libs/globals.css";
import { FC, PropsWithChildren } from "react";

import { Providers } from "../libs/context/Providers";

const RootLayout: FC<PropsWithChildren> = ({ children }) => {
	return (
		<html lang="en" className={Gilroy.className} data-theme="trn">
			{/*
        <head /> will contain the components returned by the nearest parent
        head.tsx. Find out more at https://beta.nextjs.org/docs/api-reference/file-conventions/head
      */}
			<head />
			<body className="text-white bg-black h-screen w-screen">
				<Providers>{children}</Providers>
			</body>
		</html>
	);
};

export default RootLayout;
