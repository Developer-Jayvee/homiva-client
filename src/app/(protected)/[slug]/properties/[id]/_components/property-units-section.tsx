"use client";

import { AlertCircle, LoaderCircle, Plus, UserRoundPlus, UsersRound } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { useUnitListQuery } from "@/src/hooks/queries/use-unit.query";
import { getApiErrorMessage } from "@/src/lib/helpers/errors";
import { useGlobalDialog } from "@/src/providers/global-dialog-provider";
import { useGlobalToast } from "@/src/providers/global-toast-provider";
import { usePropertyStore } from "@/src/stores/property.store";
import { useCreateUnitMutation } from "@/src/hooks/mutations/use-unit.mutation";
import { useCreateUnitTenantMutation } from "@/src/hooks/mutations/use-tenant.mutation";
import type { UnitFormData } from "@/src/types/units/request.type";
import type { TenantFormValues } from "@/src/types/tenants/request.type";
import { UnitsTable } from "./units-table";
import { UnitForm } from "./unit-form";
import { TenantForm } from "./tenant-form";
import { useQueryClient } from "@tanstack/react-query";

export function PropertyUnitsSection() {
  const property = usePropertyStore((state) => state.propertyDetails);
  const { closeDialog, openDialog } = useGlobalDialog();
  const { showError, showInfo, showSuccess } = useGlobalToast();
  const unitsQuery = useUnitListQuery(property ? String(property.id) : "");
  const createUnitMutation = useCreateUnitMutation();
  const createUnitTenantMutation = useCreateUnitTenantMutation();
  const queryClient = useQueryClient()
  const currentPropertyId = property ? String(property.id) : "";
  if (!property) return null;
  const units = unitsQuery.data?.data ?? [];

  const handleCreateUnit = async (values: UnitFormData) => {
    try {
      await createUnitMutation.mutateAsync({
        propertyId: String(property.id),
        data: values,
      });
      await queryClient.invalidateQueries({
        queryKey: ["unit-lookup", currentPropertyId],
      });
    } catch (error) {
      showError(getApiErrorMessage(error, "Unable to create this unit. Please try again."));
      return;
    }

    showSuccess(`“${values.name}” was created successfully.`);
    closeDialog();
    void unitsQuery.refetch();
  };

  const onAssignTenantSubmit = async (values: TenantFormValues) => {
    try {
      await createUnitTenantMutation.mutateAsync({ data: values });
    } catch (error) {
      showError(getApiErrorMessage(error, "Unable to assign this tenant. Please try again."));
      return;
    }

    showSuccess(`${values.first_name} ${values.last_name} was assigned successfully.`);
    closeDialog();

    try {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["unit-list", currentPropertyId],
        }),
        queryClient.invalidateQueries({
          queryKey: ["unit-lookup", currentPropertyId],
        }),
      ]);
    } catch {
      showInfo("Tenant assigned, but unit availability could not be refreshed yet.");
    }
  };

  return (
    <section
      aria-labelledby="units-heading"
      className="mt-6 overflow-hidden rounded-2xl border border-[#e7ebe3] bg-white shadow-[0_2px_12px_rgb(30_57_38/3%)]"
    >
      <div className="flex flex-col gap-4 border-b border-[#eef0ea] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#f1f4ef] text-[#58715c]">
              <UsersRound aria-hidden="true" className="size-4.5" />
            </span>
            <h2 id="units-heading" className="text-lg font-semibold text-[#263a2e]">Units</h2>
            <span className="rounded-full bg-[#f2f4f0] px-2.5 py-1 text-xs font-medium text-[#758078]">
              {property.slot} total
            </span>
          </div>
          <p className="mt-1.5 text-sm text-[#89948a] sm:pl-12">
            Manage units and their assigned tenants.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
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
                      Add tenant details and choose an available unit.
                    </p>
                  </div>
                ),
                body: (
                  <TenantForm
                    onCancel={closeDialog}
                    onSubmit={onAssignTenantSubmit}
                  />
                ),
                size: "md",
              })
            }
          >
            <UserRoundPlus aria-hidden="true" className="size-4" />
            Assign tenant
          </Button>
          <Button
            className="h-9 gap-2 bg-[#315d43] px-3 text-white hover:bg-[#244a38]"
            type="button"
            onClick={() =>
              openDialog({
                title: "Create unit",
                header: (
                  <div>
                    <h2 className="text-lg font-semibold text-[#234535]">Create a unit</h2>
                    <p className="mt-1 text-sm text-[#7c887e]">
                      Enter the details for a unit in {property.name}.
                    </p>
                  </div>
                ),
                body: (
                  <UnitForm
                    mode="create"
                    onCancel={closeDialog}
                    onSubmit={handleCreateUnit}
                    isSubmitting={createUnitMutation.isPending}
                  />
                ),
                size: "md",
              })
            }
          >
            <Plus aria-hidden="true" className="size-4" />
            Create unit
          </Button>
        </div>
      </div>

      {unitsQuery.isPending ? (
        <div className="flex min-h-40 items-center justify-center gap-2 text-sm text-[#68766b]" role="status">
          <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
          Loading units…
        </div>
      ) : unitsQuery.isError ? (
        <div className="flex min-h-40 flex-col items-center justify-center gap-3 px-5 text-center" role="alert">
          <AlertCircle aria-hidden="true" className="size-5 text-[#a4473d]" />
          <p className="max-w-lg text-sm text-[#8b463e]">
            {getApiErrorMessage(unitsQuery.error, "Unable to load this property’s units. Please try again.")}
          </p>
          <Button
            className="h-9 border-[#e5e9e2] px-3 text-[#45634a]"
            disabled={unitsQuery.isFetching}
            onClick={() => void unitsQuery.refetch()}
            type="button"
            variant="outline"
          >
            {unitsQuery.isFetching && <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />}
            {unitsQuery.isFetching ? "Retrying…" : "Try again"}
          </Button>
        </div>
      ) : units.length === 0 ? (
        <div className="flex min-h-40 items-center justify-center px-5 text-center text-sm text-[#89948a]">
          No units have been added to this property yet.
        </div>
      ) : (
        <UnitsTable units={units} />
      )}

      <div className="flex flex-col gap-2 border-t border-[#eef0ea] px-5 py-3.5 text-xs text-[#89948a] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <span>Showing {units.length} of {property.slot} units</span>
        {unitsQuery.isFetching && !unitsQuery.isPending && (
          <span className="inline-flex items-center gap-1.5" role="status">
            <LoaderCircle aria-hidden="true" className="size-3.5 animate-spin" />
            Refreshing units…
          </span>
        )}
      </div>
    </section>
  );
}
