import { SubmittableResult } from "@polkadot/api";
import { AddressOrPair, SignerOptions, SubmittableExtrinsic } from "@polkadot/api/types";
import type { u32 } from "@polkadot/types/primitive";
import { ISubmittableResult } from "@polkadot/types/types";

export interface SubmittableResponse {
	extrinsicId: string;
	result: SubmittableResult;
}

interface Result extends ISubmittableResult {
	blockNumber: u32;
}
/**
 * A simple wrapper for `extrisinc.signAndSend` that resolve when the
 * extrinsic is InBlock
 *
 * @param extrinsic - A submitable extrinsic form ApiProimse type
 * @param signer - A keyring pair to sign the extrinsic
 * @param options - Options for Siger when signing the extrisinc
 * @returns - A simple object of SubmittableResponse
 */
export async function submitExtrinsic(
	extrinsic: SubmittableExtrinsic<"promise", ISubmittableResult>,
	signer: AddressOrPair,
	options: Partial<SignerOptions> = {}
): Promise<SubmittableResponse> {
	return new Promise((resolve, reject) => {
		let unsubscribe: () => void;
		extrinsic
			.signAndSend(signer, options, (result) => {
				const { status, dispatchError } = result;
				if (!status.isInBlock) return;

				if (!dispatchError) {
					unsubscribe?.();
					return resolve({
						result,
						extrinsicId: getExtrinsicId(result as Result, status.asInBlock.toString()),
					});
				}

				if (!dispatchError.isModule) {
					unsubscribe?.();
					return reject(new Error(`Extrinsic failed ${JSON.stringify(dispatchError.toJSON())}`));
				}

				const { section, name, docs } = dispatchError.registry.findMetaError(
					dispatchError.asModule
				);
				unsubscribe?.();
				reject(new Error(`Extrinsic sending failed, [${section}.${name}] ${docs}`));
			})
			.then((unsub) => (unsubscribe = unsub))
			.catch((error) => reject(error));
	});
}

const getExtrinsicId = (result: Result, blockHash: string) => {
	const { txIndex, blockNumber } = result;

	const height = blockNumber.toString().padStart(10, "0");
	const index = txIndex!.toString().padStart(6, "0");
	const hash = blockHash.slice(2, 7);

	return `${height}-${index}-${hash}`;
};
