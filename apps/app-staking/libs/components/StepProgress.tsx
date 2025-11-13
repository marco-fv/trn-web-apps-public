import { CheckCircleIcon, ExclamationCircleIcon } from "@heroicons/react/24/outline";
import { SpinnerIcon } from "@trnwa/staking/libs/icons";
import clsx from "clsx";
import { Fragment } from "react";
import type { FC, PropsWithChildren } from "react";

interface StepProgressProps {
	steps: string[];
	stepIndex: number;
	onStepClick: (step: string) => void;
	error?: boolean;
}

export const StepProgress: FC<StepProgressProps> = ({ steps, stepIndex, onStepClick, error }) => (
	<div className="prose mx-auto space-y-4">
		<div className="flex items-center justify-center p-4">
			{steps.map((step, index) => (
				<div key={step} className="flex h-24" onClick={() => onStepClick(step)}>
					{index < stepIndex && (
						<div>
							<IconWrapper>
								<CheckCircleIcon className="text-info h-8 w-8 lg:h-10 lg:w-10 cursor-pointer" />
								<StepLine active />
							</IconWrapper>

							<StepText isClickable>{step}</StepText>
						</div>
					)}

					{index === stepIndex && (
						<div className="text-white">
							<IconWrapper>
								{index === steps.length - 1 && (
									<Fragment>
										{error ? (
											<IconWrapper>
												<ExclamationCircleIcon className="text-error h-8 w-8 lg:h-10 lg:w-10" />
											</IconWrapper>
										) : (
											<CheckCircleIcon className="text-info h-8 w-8 lg:h-10 lg:w-10" />
										)}
									</Fragment>
								)}

								{index < steps.length - 1 && (
									<Fragment>
										{error ? (
											<IconWrapper>
												<ExclamationCircleIcon className="text-error h-8 w-8 lg:h-10 lg:w-10" />
												<StepLine />
											</IconWrapper>
										) : (
											<Fragment>
												<SpinnerIcon iconClassName="text-info h-6 w-6 lg:h-8 lg:w-8" />
												<StepLine active />
											</Fragment>
										)}
									</Fragment>
								)}
							</IconWrapper>

							<StepText>{step}</StepText>
						</div>
					)}

					{index > stepIndex && (
						<div>
							<IconWrapper>
								<div
									className={clsx(
										"mx-1 h-6 w-6 rounded-3xl border-2 lg:h-8 lg:w-8",
										step !== "Done" && "cursor-pointer",
										error
											? "border-info/40"
											: index === stepIndex + 1
											? "border-info"
											: "border-info/40"
									)}
								/>

								{index < steps.length - 1 && <StepLine />}
							</IconWrapper>

							<StepText waiting={index > stepIndex + 1} isClickable={step !== "Done"}>
								{step}
							</StepText>
						</div>
					)}
				</div>
			))}
		</div>
	</div>
);

interface StepTextProps extends PropsWithChildren {
	waiting?: boolean;
	isClickable?: boolean;
}

const StepText: FC<StepTextProps> = ({ waiting, isClickable, children }) => (
	<div
		className={clsx(
			"flex w-10 justify-center text-center text-xs md:text-sm",
			isClickable ? "cursor-pointer" : "cursor-default",
			waiting && "text-gray-500"
		)}
	>
		{children}
	</div>
);

const StepLine: FC<{ active?: boolean }> = ({ active }) => (
	<span
		className={clsx(
			"h-0 w-16 rounded-xl border lg:w-20",
			active ? "border-info" : "border-info/40"
		)}
	/>
);

const IconWrapper: FC<PropsWithChildren> = ({ children }) => (
	<div className="flex h-14 items-center sm:h-16">{children}</div>
);
