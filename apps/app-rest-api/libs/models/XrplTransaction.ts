interface XrplDeposit {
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
}

interface XrplWithdrawal {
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
}

export type XrplTransaction = XrplDeposit | XrplWithdrawal;
