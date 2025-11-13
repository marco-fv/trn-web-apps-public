export type ValidatorAddresses = Array<{
	address: string;
}>;

export interface SessionValidators {
	list: string[];
	unsub: { (): void } | null;
}

export interface Validator {
	address: string;
	prefs: ValidatorPrefs;
}

export interface ValidatorPrefs {
	commission: number;
	blocked: boolean;
}
