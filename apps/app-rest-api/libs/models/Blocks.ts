export interface Blocks {
	blocks: Array<{
		id: string;
		hash: string;
		height: number;
		timestamp: string;
		validator: string;
		state_root: string;
		spec_id: string;
		parent_hash: string;
		extrinsics_root: string;
	}>;
	blockCount?: number;
}
