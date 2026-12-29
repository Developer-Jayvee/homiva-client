"use client";

import { useQueryClient } from "@tanstack/react-query";
import { UserRound, UserRoundPlus } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { useCreateUnitTenantMutation } from "@/src/hooks/mutations/use-tenant.mutation";
import { getApiErrorMessage } from "@/src/lib/helpers/errors";
import { useGlobalDialog } from "@/src/providers/global-dialog-provider";
import { useGlobalToast } from "@/src/providers/global-toast-provider";
import type { UnitModelData } from "@/src/types/models/unit-model.type";
import type { TenantFormValues } from "@/src/types/tenants/request.type";
import { TenantForm } from "../../../properties/[id]/_components/tenant-form";

type UnitTenantSectionProps = {
  unit: UnitModelData;
  propertyId?: string;
};

export function UnitTenantSection({ unit, propertyId }: UnitTenantSectionProps) {
  const { closeDialog, openDialog } = useGlobalDialog();
  const { showError, showSuccess } = useGlobalToast();
  const createTenantMutation = useCreateUnitTenantMutation();
  const queryClient = useQueryClient();
  const tenant = unit.tenant;
  const tenantUser = tenant?.user;
  const tenantName = tenantUser
    ? `${tenantUser.first_name} ${tenantUser.last_name}`.trim()
    : "Tenant";
  const initials = tenantUser
    ? `${tenantUser.first_name?.[0] ?? ""}${tenantUser.last_name?.[0] ?? ""}`.toUpperCase()
    : "T";
  const assignedDate = tenant?.created_at
    ? new Date(tenant.created_at)
    : null;
  const assignedDateLabel = assignedDate && !Number.isNaN(assignedDate.getTime())
    ? new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(assignedDate)
    : "Not available";

  const handleAssignTenant = async (values: TenantFormValues) => {
    try {
      await createTenantMutation.mutateAsync({ data: values });
    } catch (error) {
      showError(getApiErrorMessage(error, "Unable to assign this tenant. Please try again."));
      return;
    }

    showSuccess(`${values.first_name} ${values.last_name} was assigned successfully.`);
    closeDialog();
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["unit-details", String(unit.id)] }),
      ...(propertyId
        ? [
            queryClient.invalidateQueries({ queryKey: ["unit-list", propertyId] }),
            queryClient.invalidateQueries({ queryKey: ["unit-lookup", propertyId] }),
          ]
        : []),
    ]);
  };

  return (
    <section
      aria-labelledby="tenant-details-heading"
      className="mt-6 overflow-hidden rounded-2xl border border-[#e7ebe3] bg-white shadow-[0_2px_12px_rgb(30_57_38/3%)]"
    >
      <div className="flex flex-col gap-4 border-b border-[#eef0ea] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-xl bg-[#f1f4ef] text-[#58715c]">
            <UserRound aria-hidden="true" className="size-4.5" />
          </span>
          <div>
            <h2 id="tenant-details-heading" className="text-lg font-semibold text-[#263a2e]">Tenant details</h2>
            <p className="mt-0.5 text-sm text-[#89948a]">The tenant currently assigned to this unit.</p>
          </div>
        </div>
        {!tenant && propertyId && (
          <Button
            className="h-9 gap-2 border-[#e5e9e2] px-3 text-[#45634a]"
            variant="outline"
            type="button"
            onClick={() =>
              openDialog({
                title: "Create tenant",
                header: (
                  <div>
                    <h2 className="text-lg font-semibold text-[#234535]">Assign a tenant</h2>
                    <p className="mt-1 text-sm text-[#7c887e]">
                      Add tenant details and assign them to {unit.details?.name ?? "this unit"}.
                    </p>
                  </div>
                ),
                body: (
                  <TenantForm
                    propertyId={propertyId}
                    initialValues={{ unit_id: String(unit.id) }}
                    onCancel={closeDialog}
                    onSubmit={handleAssignTenant}
                  />
                ),
                size: "md",
              })
            }
          >
            <UserRoundPlus aria-hidden="true" className="size-4" />
            Assign tenant
          </Button>
        )}
      </div>

      {tenant ? (
        <div className="p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-full bg-[#edf3ec] text-base font-semibold text-[#456b4c]">
              {initials}
            </span>
            <div>
              <h3 className="font-semibold text-[#34473a]">{tenantName}</h3>
              <p className="mt-0.5 text-xs text-[#89948a]">Tenant ID: {tenant.id}</p>
            </div>
            <span className="ml-auto rounded-full bg-[#eaf2e8] px-2.5 py-1 text-xs font-medium text-[#45634a]">
              Assigned
            </span>
          </div>
          <dl className="grid gap-x-8 gap-y-5 border-t border-[#eef0ea] pt-5 sm:grid-cols-3">
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-wide text-[#9aa39a]">Name</dt>
              <dd className="mt-1 text-sm text-[#526055]">{tenantName}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-wide text-[#9aa39a]">Email</dt>
              <dd className="mt-1 truncate text-sm text-[#526055]">{tenantUser?.email ?? "Not available"}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-wide text-[#9aa39a]">Date assigned</dt>
              <dd className="mt-1 text-sm text-[#526055]">{assignedDateLabel}</dd>
            </div>
          </dl>
        </div>
      ) : (
        <div className="flex min-h-32 flex-col items-center justify-center px-5 py-8 text-center">
          <UserRound aria-hidden="true" className="mb-2 size-5 text-[#a0aaa0]" />
          <p className="text-sm font-medium text-[#526055]">No tenant assigned</p>
          <p className="mt-1 text-xs text-[#89948a]">Use Assign tenant to add someone to this unit.</p>
        </div>
      )}
    </section>
  );
}
