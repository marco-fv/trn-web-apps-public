export interface AddressEthTransactions {
	ethDeposits?: Array<{
		createdAt: string;
		updatedAt: string;
		ethHash?: string;
		extrinsicId?: string;
		status: string;
		ethValue?: {
			amount: string;
			tokenAddress: string;
		};
		erc20Value?: {
			amount: string;
			tokenAddress: string;
		};
		erc721Value?: Array<{
			tokenAddress: string;
			tokenIds: Array<string>;
		}>;
	}>;

	ethWithdrawals?: Array<{
		createdAt: string;
		updatedAt: string;
		extrinsicId?: string;
		status: string;
		ethValue?: {
			amount: string;
			tokenAddress: string;
		};
		erc20Value?: {
			amount: string;
			tokenAddress: string;
		};
		erc721Value?: Array<{
			tokenAddress: string;
			tokenIds: Array<string>;
		}>;
		eventInfo?: {
			source: string;
			message: string;
			destination: string;
		};
	}>;
}
