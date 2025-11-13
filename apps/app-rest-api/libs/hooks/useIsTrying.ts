import { atom, useAtom } from "jotai";

const isTryingAtom = atom("");

export function useIsTrying() {
	const [isTrying, setIsTrying] = useAtom(isTryingAtom);

	return { isTrying, setIsTrying };
}
