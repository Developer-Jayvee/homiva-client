"use client";

import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useId } from "react";
import { Controller, useForm, type UseFormRegisterReturn } from "react-hook-form";
import { Button } from "@/src/components/ui/button";
import { CustomSelect } from "@/src/components/ui/select";
import type { TenantFormValues } from "@/src/types/tenants/request.type";
import { tenantSchema } from "@/src/types/tenants/request.type";
import type { TenantFormProps } from "../_types/tenant-form.types";
import { useUnitLookupQuery } from "@/src/hooks/queries/use-unit-lookup.query";
import { useParams } from "next/navigation";

const inputClassName =
  "h-11 w-full rounded-xl border border-[#dfe5dc] bg-white px-3.5 text-sm text-[#18372e] outline-none transition placeholder:text-[#a7b0a8] hover:border-[#bdcdbd] focus:border-[#739477] focus:ring-4 focus:ring-[#739477]/15 aria-invalid:border-[#c97568] aria-invalid:focus:ring-[#c97568]/15";

export function TenantForm({
  mode = "create",
  initialValues,
  propertyId: propertyIdOverride,
  onCancel,
  onSubmit,
}: TenantFormProps) {
  const formId = useId();
  const { id } = useParams<{ id?: string }>();
  const propertyId = propertyIdOverride ?? id ?? "";
  const {
    control,
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<TenantFormValues>({
    resolver: zodResolver(tenantSchema),
    defaultValues: {
      firstName: initialValues?.firstName ?? "",
      lastName: initialValues?.lastName ?? "",
      email: initialValues?.email ?? "",
      contactNumber: initialValues?.contactNumber ?? "",
      unitId: initialValues?.unitId ?? "",
    },
  });
  const getPropertyUnitsQuery = useUnitLookupQuery(propertyId);
  const unitList = getPropertyUnitsQuery.data?.data ?? [];
  const unitOptions = unitList.map((unit) => ({
    value: String(unit.id),
    label: unit.details.name,
    disabled: unit.is_occupied && String(unit.id) !== String(initialValues?.unitId),
    content: (
      <span className="flex items-center gap-2">
        <span>{unit.details.name}</span>
        <span className={unit.is_occupied ? "text-[#a4473d]" : "text-[#315d43]"}>
          {unit.is_occupied ? (
            <XCircle aria-hidden="true" className="inline size-4 align-text-bottom" />
          ) : (
            <CheckCircle2 aria-hidden="true" className="inline size-4 align-text-bottom" />
          )}
          <span>{unit.is_occupied ? "Occupied" : "Available"}</span>
        </span>
      </span>
    ),
  }));
  return (
    <form
      className="space-y-5"
      noValidate
      onSubmit={handleSubmit((values) => onSubmit?.(values))}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <TenantTextField
          formId={formId}
          id="firstName"
          label="First name"
          placeholder="e.g. Alex"
          error={errors.firstName?.message}
          registration={register("firstName")}
        />
        <TenantTextField
          formId={formId}
          id="lastName"
          label="Last name"
          placeholder="e.g. Morgan"
          error={errors.lastName?.message}
          registration={register("lastName")}
        />
        <TenantTextField
          formId={formId}
          id="email"
          label="Email address"
          placeholder="name@example.com"
          type="email"
          error={errors.email?.message}
          registration={register("email")}
        />
        <TenantTextField
          formId={formId}
          id="contactNumber"
          label="Contact number"
          placeholder="e.g. +1 555 010 2048"
          type="tel"
          error={errors.contactNumber?.message}
          registration={register("contactNumber")}
        />

        <div className="space-y-2 sm:col-span-2">
          <label
            className="text-sm font-medium text-[#2c4439]"
            htmlFor={`${formId}-unitId`}
          >
            Unit <span className="text-[#a4473d]">*</span>
          </label>
          <Controller
            control={control}
            name="unitId"
            render={({ field }) => (
              <CustomSelect
                ref={field.ref}
                name={field.name}
                id={`${formId}-unitId`}
                options={unitOptions}
                value={field.value || null}
                placeholder="Select Unit"
                emptyMessage={getPropertyUnitsQuery.isPending ? "Loading units…" : "No units available"}
                aria-describedby={errors.unitId ? `${formId}-unitId-error` : undefined}
                aria-invalid={Boolean(errors.unitId)}
                onBlur={field.onBlur}
                onValueChange={(value) => field.onChange(value ?? "")}
              />
            )}
          />
          {errors.unitId ? (
            <p className="text-xs text-[#a4473d]" id={`${formId}-unitId-error`}>
              {errors.unitId.message}
            </p>
          ) : (
            <p className="text-xs text-[#89948a]">
              Choose the unit this tenant will be assigned to.
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col-reverse gap-2 border-t border-[#eef0ea] pt-5 sm:flex-row sm:justify-end">
        {onCancel && (
          <Button
            className="h-11 border-[#e5e9e2] px-4 text-[#536457]"
            onClick={onCancel}
            type="button"
            variant="outline"
          >
            Cancel
          </Button>
        )}
        <Button
          className="h-11 gap-2 bg-[#315d43] px-4 text-white hover:bg-[#244a38]"
          type="submit"
        >
          {mode === "create" ? "Create tenant" : "Save changes"}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Button>
      </div>
    </form>
  );
}

type TenantTextFieldProps = {
  formId: string;
  id: keyof Pick<TenantFormValues, "firstName" | "lastName" | "email" | "contactNumber">;
  label: string;
  placeholder: string;
  type?: "text" | "email" | "tel";
  error?: string;
  registration: UseFormRegisterReturn;
};

function TenantTextField({
  formId,
  id,
  label,
  placeholder,
  type = "text",
  error,
  registration,
}: TenantTextFieldProps) {
  const fieldId = `${formId}-${id}`;
  const autoComplete: Record<TenantTextFieldProps["id"], string> = {
    firstName: "given-name",
    lastName: "family-name",
    email: "email",
    contactNumber: "tel",
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-[#2c4439]" htmlFor={fieldId}>
        {label} <span className="text-[#a4473d]">*</span>
      </label>
      <input
        autoComplete={autoComplete[id]}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        aria-invalid={Boolean(error)}
        className={inputClassName}
        id={fieldId}
        placeholder={placeholder}
        type={type}
        {...registration}
      />
      {error && (
        <p className="text-xs text-[#a4473d]" id={`${fieldId}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}