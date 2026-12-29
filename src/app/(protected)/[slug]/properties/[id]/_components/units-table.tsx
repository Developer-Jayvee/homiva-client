"use client"
import { Menu } from "@base-ui/react/menu";
import { House, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import type { UnitModelData } from "@/src/types/models/unit-model.type";
import { useDeleteUnitMutation } from "@/src/hooks/mutations/use-unit.mutation";
import { useQueryClient } from "@tanstack/react-query";
import { useGlobalToast } from "@/src/providers/global-toast-provider";
import { getApiErrorMessage } from "@/src/lib/helpers/errors";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useGlobalDialog } from "@/src/providers/global-dialog-provider";
import { EditUnitForm } from "./edit-unit-form";
import { TenantForm } from "./tenant-form";
import { TenantModel } from "@/src/types/models/tenant-model.type";

type UnitsTableProps = {
  units: UnitModelData[];
};

export function UnitsTable({ units }: UnitsTableProps) {
  const deleteUnitMutation = useDeleteUnitMutation();
	const queryClient = useQueryClient();
	const { showError, showInfo, showSuccess } = useGlobalToast();
  const { closeDialog, openDialog } = useGlobalDialog();
  const { id: propertyId, slug } = useParams<{ id: string; slug: string }>();
  const tenantName = (tenant: TenantModel) => `${tenant.user?.last_name}, ${tenant.user?.first_name}`
  const onDelete = async (unit: UnitModelData) => {
    try {
      await deleteUnitMutation.mutateAsync(String(unit.id));
      showSuccess(`${unit.details?.name} is deleted successfully.`);

      try {
        await queryClient.invalidateQueries({
          queryKey: ["unit-list", propertyId],
        });
      } catch {
        showInfo("Unit deleted, but the latest units could not be refreshed yet.");
      }
    } catch (error) {
      showError(getApiErrorMessage(error, "Unable to delete this unit. Please try again."));
    }
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-190 border-collapse text-left">
        <thead>
          <tr className="bg-[#fafbf8]">
            <th scope="col" className="w-16 px-6 py-3.5 text-xs font-semibold text-[#89948a]">#</th>
            <th scope="col" className="px-4 py-3.5 text-xs font-semibold text-[#89948a]">Unit #</th>
            <th scope="col" className="px-4 py-3.5 text-xs font-semibold text-[#89948a]">Price</th>
            <th scope="col" className="px-4 py-3.5 text-xs font-semibold text-[#89948a]">Tenant</th>
            <th scope="col" className="px-4 py-3.5 text-xs font-semibold text-[#89948a]">Listing status</th>
            <th scope="col" className="w-28 px-6 py-3.5 text-right text-xs font-semibold text-[#89948a]">Actions</th>
          </tr>
        </thead>
        <tbody>
          {units.map((unit, index) => (
            <tr key={unit.id} className="border-t border-[#eef0ea] transition-colors hover:bg-[#fcfdfb]">
              <td className="px-6 py-4 text-sm text-[#89948a]">{String(index + 1).padStart(2, "0")}</td>
              <td className="px-4 py-4">
                <Link
                  href={`/${slug}/units/${unit.id}`}
                  className="inline-flex items-center gap-2 rounded-md text-sm font-semibold text-[#34473a] transition-colors hover:text-[#315d43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#739477]"
                >
                  <span className="flex size-8 items-center justify-center rounded-lg bg-[#f0f4ed] text-[#59765c]">
                    <House aria-hidden="true" className="size-4" />
                  </span>
                  {unit.details?.name ?? "Unnamed unit"}
                </Link>
              </td>
              <td className="px-4 py-4 text-sm text-[#526055]">{unit.price}</td>
              <td className="px-4 py-4 text-sm text-[#526055]">{unit.tenant ? tenantName(unit.tenant) : "Unassigned"}</td>
              <td className="px-4 py-4">
                <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${unit.is_listed ? "bg-[#eaf2e8] text-[#45634a]" : "bg-[#f2f4f0] text-[#758078]"}`}>
                  {unit.is_listed ? "Listed" : "Not listed"}
                </span>
              </td>
              <td className="px-6 py-4">
                <div className="flex justify-end gap-1">
                  <Menu.Root>
                    <Menu.Trigger
                      aria-label={`More actions for unit ${unit.details?.name}`}
                      className="inline-flex size-9 items-center justify-center rounded-lg text-[#718074] transition-colors hover:bg-[#f3f5f1] hover:text-[#315d43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#739477]"
                    >
                      <MoreHorizontal aria-hidden="true" className="size-4" />
                    </Menu.Trigger>
                    <Menu.Portal>
                      <Menu.Positioner align="end" side="bottom" sideOffset={6}>
                        <Menu.Popup className="z-50 min-w-40 rounded-xl border border-[#e5e9e2] bg-white p-1.5 text-[#34473a] shadow-[0_12px_36px_rgb(30_57_38/14%)] outline-none">
                          <Menu.Item
                            className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-sm outline-none data-highlighted:bg-[#f3f6f1]"
                            onClick={() =>
                              openDialog({
                                title: `Edit unit ${unit.details?.name}`,
                                header: (
                                  <div>
                                    <h2 className="text-lg font-semibold text-[#234535]">Edit unit</h2>
                                    <p className="mt-1 text-sm text-[#7c887e]">
                                      Update the details for {unit.details?.name}.
                                    </p>
                                  </div>
                                ),
                                body: (
                                  <EditUnitForm
                                    unit={unit}
                                    propertyId={String(propertyId)}
                                  />
                                ),
                                size: "md",
                              })
                            }
                          >
                            <Pencil aria-hidden="true" className="size-4" />
                            Edit
                          </Menu.Item>
                          {unit.tenant && (
                            <Menu.Item
                              className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-sm outline-none data-highlighted:bg-[#f3f6f1]"
                              onClick={() =>
                                openDialog({
                                  title: `Edit tenant for ${unit.details?.name}`,
                                  header: (
                                    <div>
                                      <h2 className="text-lg font-semibold text-[#234535]">Edit tenant</h2>
                                      <p className="mt-1 text-sm text-[#7c887e]">
                                        Update tenant details and unit assignment.
                                      </p>
                                    </div>
                                  ),
                                  body: (
                                    <TenantForm
                                      mode="edit"
                                      initialValues={{ unit_id: String(unit.id) }}
                                      onCancel={closeDialog}
                                    />
                                  ),
                                  size: "md",
                                })
                              }
                            >
                              <Pencil aria-hidden="true" className="size-4" />
                              Edit tenant
                            </Menu.Item>
                          )}
                          <Menu.Item className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#a4473d] outline-none data-highlighted:bg-[#f9ecea] data-highlighted:text-[#943d34]"
                            disabled={deleteUnitMutation.isPending}
                            onClick={() => void onDelete(unit)}
                          >
                            <Trash2 aria-hidden="true" className="size-4" />
                            Delete
                          </Menu.Item>
                        </Menu.Popup>
                      </Menu.Positioner>
                    </Menu.Portal>
                  </Menu.Root>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
