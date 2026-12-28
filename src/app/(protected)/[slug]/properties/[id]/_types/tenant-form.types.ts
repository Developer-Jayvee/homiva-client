import type { TenantFormValues } from "@/src/types/tenants/request.type";

export type TenantFormMode = "create" | "edit";

export type TenantFormProps = {
  mode?: TenantFormMode;
  initialValues?: Partial<TenantFormValues>;
  onCancel?: () => void;
  onSubmit?: (values: TenantFormValues) => void | Promise<void>;
};