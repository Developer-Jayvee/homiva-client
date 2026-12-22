import type { TenantFormValues } from "@/src/types/tenants/request.type";

export type TenantUnitOption = {
  value: string;
  label: string;
};

export type TenantFormMode = "create" | "edit";

export type TenantFormProps = {
  mode?: TenantFormMode;
  unitOptions: TenantUnitOption[];
  initialValues?: Partial<TenantFormValues>;
  onCancel?: () => void;
  onSubmit?: (values: TenantFormValues) => void | Promise<void>;
};