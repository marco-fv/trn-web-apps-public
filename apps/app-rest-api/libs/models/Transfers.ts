export interface Transfers {
	transfers: Array<{
		id: string;
		timestamp: string;
		block_number: number;
		amount: number;
		asset_id: string;
		to_id?: string;
		from_id?: string;
	}>;
	transferCount?: number;
}
