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

type ActiveOverlay =
  | { kind: "dialog"; options: GlobalDialogOptions }
  | { kind: "alert"; options: GlobalAlertOptions }
  | null;

const GlobalDialogContext = createContext<GlobalDialogContextValue | null>(null);

export function GlobalDialogProvider({ children }: { children: ReactNode }) {
  const [activeOverlay, setActiveOverlay] = useState<ActiveOverlay>(null);

  const openDialog = useCallback((options: GlobalDialogOptions) => {
    setActiveOverlay({ kind: "dialog", options });
  }, []);

  const openAlert = useCallback((options: GlobalAlertOptions) => {
    setActiveOverlay({ kind: "alert", options });
  }, []);

  const closeDialog = useCallback(() => {
    setActiveOverlay(null);
  }, []);

  const contextValue = useMemo(
    () => ({ openDialog, openAlert, closeDialog }),
    [openDialog, openAlert, closeDialog],
  );

  return (
    <GlobalDialogContext.Provider value={contextValue}>
      {children}
      <GlobalDialog
        open={activeOverlay?.kind === "dialog"}
        options={activeOverlay?.kind === "dialog" ? activeOverlay.options : null}
        onOpenChange={(open) => {
          if (!open && activeOverlay?.kind === "dialog") closeDialog();
        }}
      />
      <GlobalAlertDialog
        open={activeOverlay?.kind === "alert"}
        options={activeOverlay?.kind === "alert" ? activeOverlay.options : null}
        onOpenChange={(open) => {
          if (!open && activeOverlay?.kind === "alert") closeDialog();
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