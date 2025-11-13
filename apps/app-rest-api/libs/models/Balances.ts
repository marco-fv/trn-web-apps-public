export interface Balances {
	balances: Array<{
		id: string;
		free: number;
		total: number;
		reserved: number;
		updated_at: number;
		assets?: {
			assetId: string;
			balance: string;
		};
	}>;
	balanceCount?: number;
}
