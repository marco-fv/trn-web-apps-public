import { useEffect, useRef } from "react";

type Callback = () => void;

export const useInterval = (callback: Callback, condition: unknown, delay: number) => {
	const savedCallback = useRef<Callback>();

	useEffect(() => {
		savedCallback.current = callback;
	});

	useEffect(() => {
		if (!delay || !condition) return;

		const id = setInterval(() => savedCallback.current?.(), delay);

		return () => clearInterval(id);
	}, [delay, condition]);
};
