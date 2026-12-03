"use client";

import {
	createContext,
	useCallback,
	useContext,
	useMemo,
	type ReactNode,
} from "react";
import { ToastContainer, toast } from "react-toastify";

interface GlobalToastContextValue {
	showSuccess: (message: string) => void;
	showError: (message: string) => void;
	showInfo: (message: string) => void;
}

const GlobalToastContext = createContext<GlobalToastContextValue | null>(null);

export function GlobalToastProvider({ children }: { children: ReactNode }) {
	const showSuccess = useCallback((message: string) => toast.success(message), []);
	const showError = useCallback((message: string) => toast.error(message), []);
	const showInfo = useCallback((message: string) => toast.info(message), []);

	const value = useMemo(
		() => ({ showSuccess, showError, showInfo }),
		[showSuccess, showError, showInfo],
	);

	return (
		<GlobalToastContext.Provider value={value}>
			{children}
			<ToastContainer
				position="top-right"
				autoClose={3000}
				newestOnTop
				closeOnClick
				pauseOnHover
				theme="light"
			/>
		</GlobalToastContext.Provider>
	);
}

export function useGlobalToast() {
	const context = useContext(GlobalToastContext);

	if (!context) {
		throw new Error("useGlobalToast must be used within GlobalToastProvider");
	}

	return context;
}