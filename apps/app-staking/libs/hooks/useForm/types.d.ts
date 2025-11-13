import type { Extrinsic } from "@trnwa/staking/libs/types";

export type RewardKey = "Staked" | "Account";

export interface IForm {
	asset: number;
	reward: {
		address: string;
		key: RewardKey;
	};
	address: string;
	amount: string;
	validators: Array<string>;
	extrinsic?: Extrinsic;
}

export interface FormUpdate {
	key: keyof IForm;
	value: IForm[keyof IForm];
}
