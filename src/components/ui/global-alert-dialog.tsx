"use client";

import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import { CircleCheck, CircleX, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

export type GlobalAlertVariant = "success" | "warning" | "danger";

export interface GlobalAlertOptions {
  variant: GlobalAlertVariant;
  title: string;
  description: ReactNode;
  actionLabel?: string;
  cancelLabel?: string;
  onAction?: () => void;
}

interface GlobalAlertDialogProps {
  open: boolean;
  options: GlobalAlertOptions | null;
  onOpenChange: (open: boolean) => void;
}

const alertStyles: Record<
  GlobalAlertVariant,
  { icon: typeof CircleCheck; iconClass: string; badgeClass: string }
> = {
  success: {
    icon: CircleCheck,
    iconClass: "text-[#477b50]",
    badgeClass: "bg-[#edf5eb]",
  },
  warning: {
    icon: TriangleAlert,
    iconClass: "text-[#a87831]",
    badgeClass: "bg-[#faf2e2]",
  },
  danger: {
    icon: CircleX,
    iconClass: "text-[#a4473d]",
    badgeClass: "bg-[#f9ecea]",
  },
};

export function GlobalAlertDialog({
  open,
  options,
  onOpenChange,
}: GlobalAlertDialogProps) {
  if (!options) return null;

  const { icon: Icon, iconClass, badgeClass } = alertStyles[options.variant];

  return (
    <AlertDialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <AlertDialogPrimitive.Portal>
        <AlertDialogPrimitive.Backdrop className="fixed inset-0 z-60 bg-[#17241d]/45 opacity-100 backdrop-blur-[2px] transition-opacity duration-200 data-starting-style:opacity-0 data-ending-style:opacity-0" />
        <AlertDialogPrimitive.Popup className="fixed left-1/2 top-1/2 z-60 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[#e7ebe4] bg-white p-6 text-center shadow-[0_24px_80px_rgb(19_38_26/22%)] outline-none transition-[opacity,transform] duration-200 data-starting-style:translate-y-[calc(-50%+0.5rem)] data-starting-style:opacity-0 data-ending-style:translate-y-[calc(-50%+0.5rem)] data-ending-style:opacity-0">
          <div className={`mx-auto flex size-14 items-center justify-center rounded-2xl ${badgeClass}`}>
            <Icon aria-hidden="true" className={`size-7 ${iconClass}`} />
          </div>
          <AlertDialogPrimitive.Title className="mt-5 text-lg font-semibold tracking-tight text-[#234535]">
            {options.title}
          </AlertDialogPrimitive.Title>
          <AlertDialogPrimitive.Description className="mt-2 text-sm leading-6 text-[#7c887e]">
            {options.description}
          </AlertDialogPrimitive.Description>
          <div className="mt-6 flex justify-center gap-3">
            {options.cancelLabel && (
              <AlertDialogPrimitive.Close className="inline-flex h-10 min-w-28 items-center justify-center rounded-xl border border-[#dfe5dc] bg-white px-5 text-sm font-medium text-[#526055] transition-colors hover:bg-[#f5f7f3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#739477]">
                {options.cancelLabel}
              </AlertDialogPrimitive.Close>
            )}
            <AlertDialogPrimitive.Close
              onClick={options.onAction}
              className={`inline-flex h-10 min-w-28 items-center justify-center rounded-xl px-5 text-sm font-medium text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#739477] ${options.variant === "danger" ? "bg-[#a4473d] hover:bg-[#8d3a32]" : "bg-[#315d43] hover:bg-[#244a38]"}`}
            >
              {options.actionLabel ?? "Got it"}
            </AlertDialogPrimitive.Close>
          </div>
        </AlertDialogPrimitive.Popup>
      </AlertDialogPrimitive.Portal>
    </AlertDialogPrimitive.Root>
  );
}