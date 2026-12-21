"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { useId } from "react";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/src/components/ui/button";

const unitFormSchema = z.object({
  name: z.string().trim().min(1, "Enter a unit name."),
  width: z.number({ error: "Enter a valid width." }).positive("Width must be greater than zero."),
  height: z.number({ error: "Enter a valid height." }).positive("Height must be greater than zero."),
  rooms: z.number({ error: "Enter a valid room count." }).int("Rooms must be a whole number.").min(0, "Rooms cannot be negative."),
  price: z.number({ error: "Enter a valid price." }).min(0, "Price cannot be negative."),
  isListed: z.boolean(),
});

export type UnitFormValues = z.infer<typeof unitFormSchema>;

type UnitFormProps = {
  mode: "create" | "update";
  initialValues?: Partial<UnitFormValues>;
  onSubmit: (values: UnitFormValues) => void | Promise<void>;
  onCancel?: () => void;
  isSubmitting?: boolean;
};

const inputClassName =
  "h-11 w-full rounded-xl border border-[#dfe5dc] bg-white px-3.5 text-sm text-[#18372e] outline-none transition placeholder:text-[#a7b0a8] hover:border-[#bdcdbd] focus:border-[#739477] focus:ring-4 focus:ring-[#739477]/15 aria-invalid:border-[#c97568] aria-invalid:focus:ring-[#c97568]/15";

export function UnitForm({
  mode,
  initialValues,
  onSubmit,
  onCancel,
  isSubmitting = false,
}: UnitFormProps) {
  const formId = useId();
  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<UnitFormValues>({
    resolver: zodResolver(unitFormSchema),
    defaultValues: {
      name: initialValues?.name ?? "",
      width: initialValues?.width,
      height: initialValues?.height,
      rooms: initialValues?.rooms,
      price: initialValues?.price,
      isListed: initialValues?.isListed ?? false,
    },
  });
  const submitLabel = mode === "create" ? "Create unit" : "Save changes";

  return (
    <form className="space-y-5" noValidate onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <label className="text-sm font-medium text-[#2c4439]" htmlFor={`${formId}-name`}>
            Unit name <span className="text-[#a4473d]">*</span>
          </label>
          <input
            autoComplete="off"
            aria-describedby={errors.name ? `${formId}-name-error` : undefined}
            aria-invalid={Boolean(errors.name)}
            className={inputClassName}
            id={`${formId}-name`}
            placeholder="e.g. A-204"
            {...register("name")}
          />
          {errors.name && <p className="text-xs text-[#a4473d]" id={`${formId}-name-error`}>{errors.name.message}</p>}
        </div>

        <NumberField
          formId={formId}
          id="width"
          label="Width"
          placeholder="e.g. 12"
          step="any"
          error={errors.width?.message}
          registration={register("width", { valueAsNumber: true })}
        />
        <NumberField
          formId={formId}
          id="height"
          label="Height"
          placeholder="e.g. 10"
          step="any"
          error={errors.height?.message}
          registration={register("height", { valueAsNumber: true })}
        />
        <NumberField
          formId={formId}
          id="rooms"
          label="Rooms"
          placeholder="e.g. 2"
          step="1"
          error={errors.rooms?.message}
          registration={register("rooms", { valueAsNumber: true })}
        />
        <NumberField
          formId={formId}
          id="price"
          label="Price"
          placeholder="e.g. 1200"
          step="0.01"
          error={errors.price?.message}
          registration={register("price", { valueAsNumber: true })}
        />
      </div>

      <div className="rounded-xl border border-[#e7ebe3] bg-[#f8faf7] p-4">
        <label className="flex cursor-pointer items-center justify-between gap-4" htmlFor={`${formId}-is-listed`}>
          <span>
            <span className="block text-sm font-medium text-[#2c4439]">List this unit</span>
            <span className="mt-1 block text-xs text-[#89948a]">Check to make this unit listed.</span>
          </span>
          <input
            className="size-5 shrink-0 accent-[#315d43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#739477]"
            id={`${formId}-is-listed`}
            type="checkbox"
            {...register("isListed")}
          />
        </label>
      </div>

      <div className="flex flex-col-reverse gap-2 border-t border-[#eef0ea] pt-5 sm:flex-row sm:justify-end">
        {onCancel && (
          <Button
            className="h-11 border-[#e5e9e2] px-4 text-[#536457]"
            disabled={isSubmitting}
            onClick={onCancel}
            type="button"
            variant="outline"
          >
            Cancel
          </Button>
        )}
        <Button
          className="h-11 gap-2 bg-[#315d43] px-4 text-white hover:bg-[#244a38]"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Saving…" : submitLabel}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Button>
      </div>
    </form>
  );
}

type NumberFieldProps = {
  formId: string;
  id: "width" | "height" | "rooms" | "price";
  label: string;
  placeholder: string;
  step: string;
  error?: string;
  registration: UseFormRegisterReturn;
};

function NumberField({ formId, id, label, placeholder, step, error, registration }: NumberFieldProps) {
  const fieldId = `${formId}-${id}`;

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-[#2c4439]" htmlFor={fieldId}>
        {label} <span className="text-[#a4473d]">*</span>
      </label>
      <input
        aria-describedby={error ? `${fieldId}-error` : undefined}
        aria-invalid={Boolean(error)}
        className={inputClassName}
        id={fieldId}
        inputMode="decimal"
        min="0"
        placeholder={placeholder}
        step={step}
        type="number"
        {...registration}
      />
      {error && <p className="text-xs text-[#a4473d]" id={`${fieldId}-error`}>{error}</p>}
    </div>
  );
}