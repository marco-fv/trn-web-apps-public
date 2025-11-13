import { Dialog, Transition } from "@headlessui/react";
import clsx from "clsx";
import { type FC, Fragment, type ReactNode } from "react";

import { Icon } from "./Icon";
import { IconButton } from "./IconButton";

interface ModalProps {
	title: string;
	children?: ReactNode;
	closeHandler: () => void;
	isOpen: boolean;
	modalClassName?: string;
}

export const Modal: FC<ModalProps> = ({
	title,
	children,
	closeHandler,
	isOpen,
	modalClassName,
}) => {
	return (
		<Transition.Root show={isOpen} as={Fragment}>
			<Dialog as="div" className="relative z-10" onClose={closeHandler}>
				<Transition.Child
					as={Fragment}
					enter="ease-out duration-300"
					enterFrom="opacity-0"
					enterTo="opacity-100"
					leave="ease-in duration-200"
					leaveFrom="opacity-100"
					leaveTo="opacity-0"
				>
					<div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-[5px] transition-opacity" />
				</Transition.Child>

				<div className="fixed inset-0 z-10 overflow-y-auto">
					<div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
						<Transition.Child
							as={Fragment}
							enter="ease-out duration-300"
							enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
							enterTo="opacity-100 translate-y-0 sm:scale-100"
							leave="ease-in duration-200"
							leaveFrom="opacity-100 translate-y-0 sm:scale-100"
							leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
						>
							<Dialog.Panel
								className={clsx(
									modalClassName,
									"relative transform overflow-hidden bg-black px-4 pt-5 pb-4 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-8"
								)}
							>
								<div className="flex flex-col">
									<div
										className={clsx(
											"flex items-center justify-between text-center",
											title ? "mb-8" : "mb-2"
										)}
									>
										<IconButton buttonClassName="p-[10px] invisible" onClick={closeHandler}>
											<Icon size={16} type="closeIcon" />
										</IconButton>
										<Dialog.Title as="h3" className="text-xl font-medium leading-6 text-white">
											{title}
										</Dialog.Title>

										<IconButton buttonClassName="p-[10px]" onClick={closeHandler}>
											<Icon size={16} type="closeIcon" />
										</IconButton>
									</div>
									{children}
								</div>
							</Dialog.Panel>
						</Transition.Child>
					</div>
				</div>
			</Dialog>
		</Transition.Root>
	);
};
