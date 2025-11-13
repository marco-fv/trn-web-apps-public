import {
	Card,
	ChooseValidators,
	Content,
	Done,
	RewardSettings,
	SelectAccount,
	SetAmount,
	StakeButton,
	StepProgress,
	SubmitExtrinsic,
} from "@trnwa/staking/libs/components";
import { useSubmitExtrinsic } from "@trnwa/staking/libs/hooks";
import { useRouter } from "next/router";
import { useCallback, useState } from "react";

const steps = [
	"Select Account",
	"Set Amount",
	"Reward Settings",
	"Select Validators",
	"Submit",
	"Done",
];

export default function New() {
	const router = useRouter();
	const { result, submitExtrinsic } = useSubmitExtrinsic();

	const [stepIndex, setStepIndex] = useState(0);

	const onStepClick = useCallback((step: string) => {
		if (step === "Done") return;
		setStepIndex(steps.findIndex((s) => s === step));
	}, []);

	const onButtonClick = useCallback(async () => {
		if (stepIndex === 5) return router.push("/me");

		if (stepIndex === 4) await submitExtrinsic();

		setStepIndex(stepIndex + 1);
	}, [stepIndex, submitExtrinsic, router]);

	return (
		<Content>
			<StepProgress steps={steps} stepIndex={stepIndex} onStepClick={onStepClick} />
			<Card cardClassName="bg-black">
				{stepIndex === 0 && <SelectAccount />}
				{stepIndex === 1 && <SetAmount />}
				{stepIndex === 2 && <RewardSettings />}
				{stepIndex === 3 && <ChooseValidators />}
				{stepIndex === 4 && <SubmitExtrinsic />}
				{stepIndex === 5 && <Done txResult={result} />}

				{(stepIndex !== 5 || (stepIndex === 5 && result.status === "success")) && (
					<StakeButton stepIndex={stepIndex} onStakeButtonClick={onButtonClick} />
				)}
			</Card>
		</Content>
	);
}
