export type Status = "idle" | "pending" | "success" | "error";

export interface SubmitExtrinsicHook {
	result: {
		status: Status;
		error: string | null;
		explorerLink?: string;
	};
	submitExtrinsic: () => Promise<void>;
}
