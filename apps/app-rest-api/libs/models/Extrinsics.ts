export interface Extrinsics {
	extrinsics: Array<{
		id: string;
		hash: string;
		success: boolean;
		calls: Array<{
			name: string;
		}>;
		events: Array<{
			name: string;
		}>;
		block: {
			height: number;
			timestamp: string;
		};
	}>;
	extrinsicCount: number;
}
