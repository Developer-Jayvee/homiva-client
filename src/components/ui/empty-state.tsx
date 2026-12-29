import type { ReactNode } from "react";
import { cn } from "@/src/lib/utils";

type EmptyStateProps = {
  title: string;
  description?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <section
      aria-label={title}
      className={cn(
        "flex min-h-40 flex-col items-center justify-center rounded-2xl border border-[#e7ebe3] bg-white px-5 py-10 text-center shadow-[0_2px_12px_rgb(30_57_38/3%)] sm:px-6",
        className,
      )}
    >
      {icon && (
        <span
          aria-hidden="true"
          className="mb-3 flex size-11 items-center justify-center rounded-xl bg-[#f1f4ef] text-[#58715c] [&>svg]:size-5"
        >
          {icon}
        </span>
      )}
      <h2 className="text-base font-semibold text-[#263a2e]">{title}</h2>
      {description && (
        <p className="mt-1.5 text-sm text-[#89948a]">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </section>
  );
}
