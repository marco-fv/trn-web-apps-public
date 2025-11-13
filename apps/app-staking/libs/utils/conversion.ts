import BigNumber from "bignumber.js";

export const planckToUnit = (val = new BigNumber(0), units: number): BigNumber =>
	val.dividedBy(new BigNumber(10).exponentiatedBy(new BigNumber(units)));

export const unitToPlanck = (val: string, units: number): BigNumber =>
	new BigNumber(!val.length || !val ? "0" : val)
		.multipliedBy(new BigNumber(10).exponentiatedBy(new BigNumber(units)))
		.integerValue();
