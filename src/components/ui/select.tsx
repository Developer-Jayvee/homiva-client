import { Select as SelectPrimitive } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";
import {
  forwardRef,
  type ComponentProps,
  type FocusEventHandler,
  type ReactNode,
} from "react";
import { cn } from "@/src/lib/utils";

const Select = SelectPrimitive.Root;
const SelectValue = SelectPrimitive.Value;

function SelectTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof SelectPrimitive.Trigger>) {
  return (
    <SelectPrimitive.Trigger
      className={cn(
        "flex h-11 w-full items-center justify-between gap-2 rounded-xl border border-[#dfe5dc] bg-white px-3.5 text-left text-sm text-[#18372e] outline-none transition hover:border-[#bdcdbd] focus-visible:border-[#739477] focus-visible:ring-4 focus-visible:ring-[#739477]/15 aria-invalid:border-[#c97568] aria-invalid:focus-visible:ring-[#c97568]/15 data-placeholder:text-[#a7b0a8] disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon>
        <ChevronDown aria-hidden="true" className="size-4 text-[#718074]" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

function SelectContent({
  className,
  children,
  ...props
}: ComponentProps<typeof SelectPrimitive.Popup>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        align="start"
        className="z-[60]"
        sideOffset={6}
      >
        <SelectPrimitive.Popup
          className={cn(
            "max-h-64 min-w-(--anchor-width) overflow-hidden rounded-xl border border-[#e5e9e2] bg-white p-1.5 text-[#24352b] shadow-[0_12px_36px_rgb(30_57_38/14%)] outline-none data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0",
            className,
          )}
          {...props}
        >
          <SelectPrimitive.List>{children}</SelectPrimitive.List>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

function SelectItem({
  className,
  children,
  ...props
}: ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      className={cn(
        "relative flex min-h-10 w-full cursor-default select-none items-center rounded-lg py-2 pl-3 pr-9 text-sm outline-none data-highlighted:bg-[#f3f6f1] data-highlighted:text-[#234535] data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="absolute right-3 inline-flex items-center justify-center">
        <Check aria-hidden="true" className="size-4 text-[#315d43]" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

export type CustomSelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
  content?: ReactNode;
};

export type CustomSelectProps = {
  options: readonly CustomSelectOption[];
  value: string | null;
  onValueChange: (value: string | null) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  contentClassName?: string;
  optionClassName?: string;
  emptyMessage?: string;
  name?: string;
  id?: string;
  onBlur?: FocusEventHandler<HTMLButtonElement>;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
};

const CustomSelect = forwardRef<HTMLButtonElement, CustomSelectProps>(
  function CustomSelect(
    {
      options,
      value,
      onValueChange,
      placeholder = "Select an option",
      disabled = false,
      className,
      contentClassName,
      optionClassName,
      emptyMessage = "No options available",
      name,
      id,
      onBlur,
      "aria-invalid": ariaInvalid,
      "aria-describedby": ariaDescribedBy,
    },
    ref,
  ) {
    return (
      <SelectPrimitive.Root
        disabled={disabled}
        name={name}
        value={value}
        onValueChange={onValueChange}
      >
        <SelectTrigger
          ref={ref}
          className={className}
          id={id}
          type="button"
          aria-describedby={ariaDescribedBy}
          aria-invalid={ariaInvalid}
          onBlur={onBlur}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className={contentClassName}>
          {options.length === 0 ? (
            <SelectItem disabled value="__empty__">
              {emptyMessage}
            </SelectItem>
          ) : (
            options.map((option) => (
              <SelectItem
                key={option.value}
                className={optionClassName}
                disabled={option.disabled}
                label={option.label}
                value={option.value}
              >
                {option.content ? (
                  <>
                    <span className="sr-only">{option.label}</span>
                    <span aria-hidden="true">{option.content}</span>
                  </>
                ) : (
                  option.label
                )}
              </SelectItem>
            ))
          )}
        </SelectContent>
      </SelectPrimitive.Root>
    );
  },
);

CustomSelect.displayName = "CustomSelect";

export { CustomSelect, Select, SelectContent, SelectItem, SelectTrigger, SelectValue };