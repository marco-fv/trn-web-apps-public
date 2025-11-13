import { type ApiPromise, Keyring } from "@polkadot/api";
import type { KeyringPair } from "@polkadot/keyring/types";
import { hexToU8a } from "@polkadot/util";
import { SLACK_WEBHOOK_SECRET } from "@trnwa/faucet/libs/constants";
import type { Chain, RootAddress, RootAsset } from "@trnwa/faucet/libs/types";
import { capitalize } from "lodash";

import { checkFaucetAccountBalance } from "./";

export const getFaucetAccount = async (
	rootApi: ApiPromise,
	asset: RootAsset,
	network: Chain,
	seeds: Array<string>
): Promise<KeyringPair> => {
	if (!seeds?.length) throw { message: "Faucet account(s) has insufficient balance" };

	let idx = 0;
	const rand = Math.random();

	for (let i = 0; i < 1; i += 1 / seeds.length) {
		if (rand < i) idx++;
	}

	const accountToUse = seeds[idx];

	const keyring = new Keyring({ type: "ethereum" });
	const seedU8a = hexToU8a(accountToUse);

	const faucetAccount = keyring.addFromSeed(seedU8a);
	const [balance, minBalance, isLowBalance, isInsufficientBalance] =
		await checkFaucetAccountBalance(rootApi, asset, faucetAccount.address as RootAddress);

	if (isLowBalance) {
		// notify us via Slack that faucet account has low balance
		await fetch(`https://hooks.slack.com/services/${SLACK_WEBHOOK_SECRET}`, {
			method: "POST",
			body: JSON.stringify({
				text: `Low faucet account balance on Root Network ${capitalize(network)}`,
				blocks: [
					{
						type: "section",
						text: {
							type: "mrkdwn",
							text: "Low faucet account balance on Root Network Porcini",
						},
					},
					{
						type: "section",
						text: {
							type: "mrkdwn",
							text: `
Account: \`${faucetAccount.address}\`\n \
Minimum Balance: \`${minBalance}\`\n \
Current Balance: \`${balance}\`
							`,
						},
					},
				],
			}),
		});
	}

	if (isInsufficientBalance) {
		// repeat getFaucetAccount process to find
		// a faucet account that has balance;
		// else, throw an error message
		return await getFaucetAccount(
			rootApi,
			asset,
			network,
			seeds.filter((_, i) => i !== idx)
		);
	}

	return faucetAccount;
};
