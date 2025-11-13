import { useAuth } from "@futureverse/auth-react";
import { InfoIcon, LoadingIndicator } from "@trnwa/app-faucet/libs/icons";
import {
	ASSETS,
	ASSETS_LIST,
	COOLDOWN_TIME,
	DRIP_AMOUNT,
	ROOT_NETWORKS,
} from "@trnwa/faucet/libs/constants";
import { useAssetBalance, useStoredCooldown } from "@trnwa/faucet/libs/hooks";
import type { Chain, IFaucetResult, RootAddress, RootAsset } from "@trnwa/faucet/libs/types";
import { supplyAccount } from "@trnwa/faucet/libs/utils";
import { useIsMounted } from "@trnwa/libs/hooks";
import { Button } from "@trnwa/ui";
import clsx from "clsx";
import { utils as ethers } from "ethers";
import { capitalize } from "lodash";
import { type ComponentType, type FC, FormEvent, Fragment, useCallback, useState } from "react";

import { AddressInput, ConnectToWallet, Cooldown, FaucetResult, Select } from "./";

const Networks: Array<Chain> = ["porcini", "sprout-1"];

export const Faucet: FC = () => {
	const { userSession } = useAuth();

	const [loading, setLoading] = useState<boolean>(false);
	const [asset, setAsset] = useState<RootAsset>("ROOT");
	const [network] = useState<Chain>(Networks[0]);
	const [result, setResult] = useState<IFaucetResult>();

	const isMounted = useIsMounted();

	const { cooldown, setCooldown, addCooldown } = useStoredCooldown(network);

	const updateResult = useCallback((type: IFaucetResult["type"], text: IFaucetResult["text"]) => {
		setLoading(false);
		setResult({ type, text });
	}, []);

	const onFormSubmit = useCallback(
		async (event: FormEvent<HTMLFormElement>) => {
			try {
				if (!userSession || !userSession.user) return;

				event.preventDefault();
				setLoading(true);
				setResult(undefined);

				const data = new FormData(event.target as HTMLFormElement);
				const address = data.get("AddressInput") as RootAddress;
				const network = (data.get("NetworkSelect") as string)?.toLowerCase() as Chain;

				if (!ethers.isAddress(address))
					return updateResult("warning", "Please enter a valid Root Network address");

				const response = await supplyAccount(
					address,
					network,
					asset,
					userSession.user?.access_token
				);
				if (!response?.success) throw { message: response?.message ?? response?.error };

				addCooldown();
				updateResult(
					"success",
					<Fragment>
						Success!{" "}
						<a
							target="__blank"
							rel="noopener noreferrer"
							className="text-blue hover:text-indigo-400"
							href={`${ROOT_NETWORKS.ExplorerUrl}/extrinsic/${response.result.extrinsicId}`}
						>
							View on Explorer
						</a>
					</Fragment>
				);
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
			} catch (err: any) {
				updateResult("error", err?.message ?? err);
			}
		},
		[asset, updateResult, addCooldown, userSession]
	);

	return (
		<div className="card card-bordered w-[40rem] mx-auto rounded-none border-white">
			<form className="card-body" onSubmit={onFormSubmit}>
				<div className="mb-2 space-y-2">
					<p>Bootstrap your wallet with {DRIP_AMOUNT} ROOT/XRP/ASTP/SYLO on our testnet Porcini.</p>
					<p>One claim per day, per token, per account is allowed.</p>
				</div>

				<div className="flex justify-center space-x-4">
					<Select
						id="TokenSelect"
						label="Token"
						options={ASSETS_LIST}
						onChange={(e) => {
							setAsset(e.target.value as RootAsset);
							setResult(undefined);
						}}
					/>

					<Select id="NetworkSelect" label="Network" options={Networks.map(capitalize)} />
				</div>

				<AddressInput id="AddressInput" />

				<div className="card card-side bg-base-100 shadow-xl rounded-[2px]">
					<figure className="bg-base-300">
						<span className="p-4">
							<InfoIcon />
						</span>
					</figure>
					<div className="card-body p-4 pl-2">
						<div className="flex text-sm w-full text-off-white">
							<span className="w-[25%]">Asset Address:</span>
							<pre className="w-[75%]">{ethers.getAddress(ASSETS[asset].address)}</pre>
						</div>
						<div className="flex text-sm w-full text-off-white">
							<span className="w-[25%]">Asset ID:</span>
							<pre className="w-[75%]">{ASSETS[asset].assetId}</pre>
						</div>
						<div className="flex text-sm w-full text-off-white">
							<span className="w-[25%]">Availability:</span>
							<pre className="w-[75%]">
								{!isMounted ? (
									<LoadingIndicator />
								) : (
									<AvailableBalance asset={asset} network={network} />
								)}
							</pre>
						</div>
					</div>
				</div>

				<ConnectToWallet>
					{cooldown ? (
						<Cooldown max={COOLDOWN_TIME} cooldown={cooldown} setCooldown={setCooldown} />
					) : (
						<>
							<Button
								type="submit"
								isLoading={loading}
								buttonClassName={clsx(
									"mt-9 text-base hover:bg-indigo-700 hover:text-white",
									cooldown && "hover:bg-transparent cursor-default"
								)}
								disabled={!userSession || loading}
							>
								{!userSession ? "Please Sign the Request in MetaMask" : "Submit"}
							</Button>
							<FaucetResult result={result} />
						</>
					)}
				</ConnectToWallet>
			</form>
		</div>
	);
};

const AvailableBalance: ComponentType<{
	asset: RootAsset;
	network: Chain;
}> = ({ asset, network }) => {
	const { balance: availableBalance } = useAssetBalance(asset, network);

	return <>{availableBalance}</>;
};
