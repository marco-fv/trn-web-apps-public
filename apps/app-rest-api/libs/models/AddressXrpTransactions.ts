export interface AddressXrpTransactions {
	xrplDeposits?: Array<{
		createdAt: string;
		updatedAt: string;
		to: string;
		from: string;
		status: string;
		extrinsicId?: string;
		xrplHash?: string;
		xrpValue: {
			amount: string;
			tokenName: string;
		};
	}>;

	xrplWithdrawals?: Array<{
		createdAt: string;
		updatedAt: string;
		to: string;
		from: string;
		status: string;
		extrinsicId?: string;
		eventId?: string;
		xrplHash?: string;
		xrpValue: {
			amount: string;
			tokenName: string;
		};
	}>;
}
