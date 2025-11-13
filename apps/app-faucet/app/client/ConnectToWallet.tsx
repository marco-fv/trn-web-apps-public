import { useAuth } from "@futureverse/auth-react";
import { useAuthUi } from "@futureverse/auth-ui";
import { shortenAddress } from "@trnwa/faucet/libs/utils/shortenAddress";
import { Button } from "@trnwa/ui";
import React, {
	type ComponentType, // type Dispatch,
	Fragment,
	ReactNode,
} from "react";

interface ConnectToWalletProps {
	children: ReactNode;
}

export const ConnectToWallet: ComponentType<ConnectToWalletProps> = ({ children }) => {
	const { signOut, userSession } = useAuth();
	const { openLogin } = useAuthUi();

	const statusAndLogout = (
		<div className="mt-8 w-full text-center">
			{userSession ? shortenAddress(userSession.futurepass) : "Connected to TRN"}
			<span
				onClick={() => signOut()}
				className="text-blue cursor-pointer font-semibold hover:text-indigo-400 ml-2"
			>
				Logout?
			</span>
		</div>
	);

	return (
		<div>
			{!userSession ? (
				<Button
					onClick={() => openLogin()}
					type="button"
					buttonClassName="mt-9 hover:bg-indigo-700 hover:text-white text-base"
				>
					Login with Futurepass
				</Button>
			) : (
				<Fragment>
					{children}
					{statusAndLogout}
				</Fragment>
			)}
		</div>
	);
};
