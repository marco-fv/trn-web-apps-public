import { useEffect, useRef } from "react";

type Callback = () => void;

export const useTimeout = (callback: Callback, delay: number) => {
	const savedCallback = useRef<Callback>();

	useEffect(() => {
		savedCallback.current = callback;
	});

	useEffect(() => {
		if (!delay) return;

		const id = setTimeout(() => savedCallback.current?.(), delay);

		return () => clearTimeout(id);
	}, [delay]);
};
