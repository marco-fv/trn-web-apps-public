import type { ApiError } from "@trnwa/staking/libs/types";
import { useCallback } from "react";

import { useRootApi } from "./useRootApi";

export const useDecodeRootError = () => {
	const { rootApi } = useRootApi();

	return useCallback(
		({ index, error }: ApiError) => {
			if (!rootApi) return;

			const errorMeta = rootApi.registry.findMetaError(
				new Uint8Array([index, error] as unknown as ArrayBufferLike)
			);
			return errorMeta?.section && errorMeta?.method
				? `${errorMeta.section}.${errorMeta.method}`
				: `I${index}E${error}`;
		},
		[rootApi]
	);
};
