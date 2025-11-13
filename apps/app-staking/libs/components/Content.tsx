import type { FC, PropsWithChildren } from "react";

import { Copy } from "./";

export const Content: FC<PropsWithChildren> = ({ children }) => {
	return (
		<main className="bg-base-100 py-12">
			<div className="space-y-6">
				<Copy />
				{children}
			</div>
		</main>
	);
};
