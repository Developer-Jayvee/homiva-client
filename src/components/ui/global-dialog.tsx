"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";

export type GlobalDialogSize = "sm" | "md" | "lg" | "xl";

export interface GlobalDialogOptions {
  title: string;
  description?: string;
  header?: ReactNode;
  body: ReactNode;
  footer?: ReactNode;
  size?: GlobalDialogSize;
}

interface GlobalDialogProps {
  open: boolean;
  options: GlobalDialogOptions | null;
  onOpenChange: (open: boolean) => void;
}

const sizeClasses: Record<GlobalDialogSize, string> = {
  sm: "max-w-md",
  md: "max-w-xl",
  lg: "max-w-3xl",
  xl: "max-w-5xl",
};

export function GlobalDialog({
  open,
  options,
  onOpenChange,
}: GlobalDialogProps) {
  if (!options) return null;

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-[#17241d]/45 opacity-100 backdrop-blur-[2px] transition-opacity duration-200 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <DialogPrimitive.Popup
          className={`fixed left-1/2 top-1/2 z-50 flex max-h-[min(90dvh,52rem)] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-[#e7ebe4] bg-white shadow-[0_24px_80px_rgb(19_38_26/22%)] outline-none transition-[opacity,transform] duration-200 data-[starting-style]:translate-y-[calc(-50%+0.5rem)] data-[starting-style]:opacity-0 data-[ending-style]:translate-y-[calc(-50%+0.5rem)] data-[ending-style]:opacity-0 ${sizeClasses[options.size ?? "md"]}`}
        >
          <DialogPrimitive.Title className="sr-only">
            {options.title}
          </DialogPrimitive.Title>
          {(options.header || options.description) && (
            <header className="flex shrink-0 items-start justify-between gap-5 border-b border-[#eef0ea] px-5 py-5 sm:px-6">
              <div className="min-w-0 flex-1">
                {options.header ?? (
                  <>
                    <h2 className="text-lg font-semibold tracking-tight text-[#234535]">
                      {options.title}
                    </h2>
                    {options.description && (
                      <p className="mt-1 text-sm leading-6 text-[#7c887e]">
                        {options.description}
                      </p>
                    )}
                  </>
                )}
              </div>
              <DialogPrimitive.Close
                aria-label="Close dialog"
                className="-mr-1 -mt-1 inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-[#78847a] transition-colors hover:bg-[#f3f5f1] hover:text-[#34473a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#739477]"
              >
                <X aria-hidden="true" className="size-4" />
              </DialogPrimitive.Close>
            </header>
          )}
          {!options.header && !options.description && (
            <DialogPrimitive.Close
              aria-label="Close dialog"
              className="absolute right-4 top-4 z-10 inline-flex size-9 items-center justify-center rounded-lg text-[#78847a] transition-colors hover:bg-[#f3f5f1] hover:text-[#34473a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#739477]"
            >
              <X aria-hidden="true" className="size-4" />
            </DialogPrimitive.Close>
          )}
          <div className="min-h-0 overflow-y-auto p-5 sm:p-6">{options.body}</div>
          {options.footer && (
            <footer className="shrink-0 border-t border-[#eef0ea] px-5 py-4 sm:px-6">
              {options.footer}
            </footer>
          )}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}