import { ASSETS, FAUCET_ACCOUNTS } from "@trnwa/faucet/libs/constants";
import type { RootAsset } from "@trnwa/faucet/libs/types";

import { executeGraphQuery } from "./";

interface RecentTransaction {
	from_id: string;
	asset_id: string;
	timestamp: string;
}

export const checkClaimed = async (
	address: string,
	dayPriorTimeStamp: string,
	asset: RootAsset
) => {
	const { data, errors } = await executeGraphQuery(GetTransfersToAddressQuery, {
		address,
		dayPriorTimeStamp,
	});

	if (errors) throw errors[0];

	const recentTransactions = data?.balances?.transfer;
	if (!recentTransactions?.length) return false;

	const transactionsInPastDay = recentTransactions.filter(isPastDayTransaction);

	return !!transactionsInPastDay.find(
		(transaction: RecentTransaction) =>
			transaction.asset_id === String(ASSETS[asset].assetId) || transaction.asset_id === asset
	);
};

const GetTransfersToAddressQuery = `
query GetTransfersToAddress($address: String!, $dayPriorTimeStamp: timestamptz!) {
	balances {
		transfer(
			order_by: { block_number: desc }
			where: { 
				to_id: { _eq: $address }
				timestamp: { _gt: $dayPriorTimeStamp }
			 }
		) {
			from_id
      asset_id
			timestamp
		}
	}
}`;

const isPastDayTransaction = (transaction: RecentTransaction) => {
	if (!transaction?.from_id) return false;
	if (
		FAUCET_ACCOUNTS.every(
			(faucetAccount) => transaction.from_id.toLowerCase() !== faucetAccount.toLowerCase()
		)
	)
		return false;

	return true;
};
