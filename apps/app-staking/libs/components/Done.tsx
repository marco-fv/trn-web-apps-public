import { CheckCircleIcon, ExclamationCircleIcon } from "@heroicons/react/24/outline";
import type { SubmitExtrinsicHook } from "@trnwa/staking/libs/hooks/useSubmitExtrinsic/types";
import { SpinnerIcon } from "@trnwa/staking/libs/icons";
import { Button } from "@trnwa/ui/Button";
import Link from "next/link";
import { type FC } from "react";

interface DoneProps {
	txResult: SubmitExtrinsicHook["result"];
}

export const Done: FC<DoneProps> = ({ txResult }) => {
	const { status, error, explorerLink } = txResult;

	if (status === "success")
		return (
			<div className="prose text-center space-y-4">
				<CheckCircleIcon className="text-success h-10 w-10 lg:h-12 lg:w-12 mx-auto" />
				<p className="text-2xl font-semibold text-white">Thanks for helping the network</p>
				<p>You will start earning in the next 24 hours.</p>
			</div>
		);

	return (
		<div className="prose text-center h-[15rem] items-center justify-center flex">
			<div className="space-y-6">
				{["idle", "pending"].includes(status) && (
					<SpinnerIcon iconClassName="text-info h-8 w-8 lg:h-10 lg:w-10 mx-auto" />
				)}
				{status === "error" && (
					<div>
						<ExclamationCircleIcon className="text-error h-10 w-10 lg:h-12 lg:w-12 mx-auto" />
						<p className="text-2xl font-semibold text-white">Something went wrong</p>
						<p>{error}</p>
					</div>
				)}
				{status === "pending" && explorerLink && (
					<div className="pt-12">
						<Link
							target="_blank"
							href={explorerLink}
							className="no-underline"
							rel="noopener noreferrer"
						>
							<Button>View on Explorer</Button>
						</Link>
					</div>
				)}
			</div>
		</div>
	);
};
