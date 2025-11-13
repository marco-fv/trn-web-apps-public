import { type JSX, useCallback } from "react";
import { createRoot } from "react-dom/client";

type NodeOperation = "replaceWith" | "prepend";

export function useDom(operation: NodeOperation) {
	return useCallback(
		(element: Element, replacement: JSX.Element, id?: string) => {
			const div = document.createElement("div");
			if (id) div.id = id;

			createRoot(div).render(replacement);

			element[operation](div);
		},
		[operation]
	);
}
