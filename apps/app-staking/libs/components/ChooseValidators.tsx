import { useForm, useValidators } from "@trnwa/staking/libs/hooks";
import { truncateEthAddress } from "@trnwa/staking/libs/utils";
import clsx from "clsx";
import { type FC, useCallback, useEffect, useState } from "react";

import { CopyAddress } from "./";

export const ChooseValidators: FC = () => {
	const { setValidators } = useForm();
	const { validators, sessionValidators } = useValidators();

	const [checked, setChecked] = useState<Array<boolean>>([]);

	useEffect(() => {
		if (!validators?.length) return;

		setChecked(new Array(validators.length).fill(false));
	}, [validators]);

	useEffect(() => {
		if (!validators?.length) return;

		setValidators(
			validators.filter((_, idx) => checked[idx]).map((validator) => validator.address)
		);
	}, [checked, validators, setValidators]);

	const onCheckboxClick = useCallback(
		(idx: number) => setChecked((prev) => prev.map((check, i) => (i === idx ? !check : check))),
		[]
	);

	const isActive = useCallback(
		(address: string) => sessionValidators?.list?.includes(address),
		[sessionValidators]
	);

	return (
		<div className="space-y-6">
			<label htmlFor="select-validators" className="prose">
				<div className="text-white font-semibold">Select Validators</div>
				<div className="text-sm">
					Your stake will be evenly distributed among the validators you choose below.
				</div>
			</label>
			<div id="select-validators" className="w-full text-sm max-h-96 overflow-scroll">
				{validators?.map((validator, i) => (
					<div
						key={i}
						onClick={() => onCheckboxClick(i)}
						className="cursor-pointer flex items-center justify-between border border-off-white bg-base-100 p-4 my-4"
					>
						<div className="flex space-x-2 min-w-[8.5em]">
							<span>{truncateEthAddress(validator.address)}</span>
							<CopyAddress value={validator.address} onCopyClick={() => onCheckboxClick(i)} />
						</div>

						<div className="tooltip tooltip-top" data-tip="Provider">
							Centrality
						</div>

						<div className="tooltip tooltip-top" data-tip="Comission">
							{validator.prefs.commission}%
						</div>

						<div className="tooltip tooltip-top" data-tip="Status">
							<div
								className={clsx(
									"rounded-3xl h-4 w-4",
									isActive(validator.address) ? "bg-success" : "bg-warning"
								)}
							/>
						</div>

						<div>
							<input
								readOnly
								type="checkbox"
								checked={checked?.length ? checked[i] : false}
								className="flex checkbox h-6 w-6 rounded-3xl"
							/>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};
