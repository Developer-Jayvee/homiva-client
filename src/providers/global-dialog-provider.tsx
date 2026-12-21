"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  GlobalDialog,
  type GlobalDialogOptions,
} from "@/src/components/ui/global-dialog";
import {
  GlobalAlertDialog,
  type GlobalAlertOptions,
} from "@/src/components/ui/global-alert-dialog";

interface GlobalDialogContextValue {
  openDialog: (options: GlobalDialogOptions) => void;
  openAlert: (options: GlobalAlertOptions) => void;
  closeDialog: () => void;
}

const GlobalDialogContext = createContext<GlobalDialogContextValue | null>(null);

export function GlobalDialogProvider({ children }: { children: ReactNode }) {
  const [dialogOptions, setDialogOptions] = useState<GlobalDialogOptions | null>(
    null,
  );
  const [alertOptions, setAlertOptions] = useState<GlobalAlertOptions | null>(
    null,
  );

  const openDialog = useCallback((options: GlobalDialogOptions) => {
    setAlertOptions(null);
    setDialogOptions(options);
  }, []);

  const openAlert = useCallback((options: GlobalAlertOptions) => {
    setAlertOptions(options);
  }, []);

  const closeDialog = useCallback(() => {
    setDialogOptions(null);
    setAlertOptions(null);
  }, []);

  const closeAlert = useCallback(() => {
    setAlertOptions(null);
  }, []);

  const contextValue = useMemo(
    () => ({ openDialog, openAlert, closeDialog }),
    [openDialog, openAlert, closeDialog],
  );

  return (
    <GlobalDialogContext.Provider value={contextValue}>
      {children}
      <GlobalDialog
        open={dialogOptions !== null}
        options={dialogOptions}
        onOpenChange={(open) => {
          if (!open) closeDialog();
        }}
      />
      <GlobalAlertDialog
        open={alertOptions !== null}
        options={alertOptions}
        onOpenChange={(open) => {
          if (!open) closeAlert();
        }}
      />
    </GlobalDialogContext.Provider>
  );
}

export function useGlobalDialog() {
  const context = useContext(GlobalDialogContext);

  if (!context) {
    throw new Error("useGlobalDialog must be used within GlobalDialogProvider");
  }

  return context;
}