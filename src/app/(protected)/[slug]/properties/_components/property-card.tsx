"use client";

import { Menu } from "@base-ui/react/menu";
import {
	ArrowRight,
	BuildingComplex,
	EllipsisVertical,
	MapPin,
	Pencil,
	Phone,
	Trash2,
} from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { useDeletePropertyMutation, useUpdatePropertyMutation } from "@/src/hooks/mutations/use-property.mutation";
import { useGlobalToast } from "@/src/providers/global-toast-provider";
import { useGlobalDialog } from "@/src/providers/global-dialog-provider";
import { useQueryClient } from "@tanstack/react-query";
import { PropertyModelData } from "@/src/types/models/property-model.type";
import PropertyForm from "./property-form";
import { useForm } from "react-hook-form";
import { PropertiesFormData, propertiesSchema } from "@/src/types/properties/request.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

export function PropertyCard({
  id,
  name,
  contact_no,
  address,
  slot
}: PropertyModelData) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const deletePropertyMutation = useDeletePropertyMutation();
  const updatePropertyMutation = useUpdatePropertyMutation();
  const { showSuccess, showError, showInfo } = useGlobalToast();
  const { openAlert, openDialog } = useGlobalDialog();
  const formHandler = useForm<PropertiesFormData>({
    resolver: zodResolver(propertiesSchema
  )});
  const handleDelete = () => {
    openAlert({
      variant: "danger",
      title: "Delete property?",
      description: `Delete “${name}”? This action cannot be undone.`,
      cancelLabel: "Cancel",
      actionLabel: "Delete",
      onAction: async () => {
        try {
          await deletePropertyMutation.mutateAsync(String(id));
          await queryClient.invalidateQueries({ queryKey: ["property-list"] });
          showSuccess("Property deleted successfully.");
        } catch {
          showError("Unable to delete the property. Please try again.");
        }
      },
    });
  };

  const onSubmitUpdate = (data: Partial<PropertiesFormData>) => {
    openAlert({
      variant: "warning",
      title: "Update property?",
      description: `Delete “${name}”? This action cannot be undone.`,
      cancelLabel: "Cancel",
      actionLabel: "Update",
      onAction: async () => {
        try {
          await updatePropertyMutation.mutateAsync({data , id: String(id) });
          await queryClient.invalidateQueries({ queryKey: ["property-list"] });
          showSuccess("Property Updated successfully.");
        } catch {
          showError("Unable to update the property. Please try again.");
        }
      },
    });
  }
  const handleUpdate = () => {
    formHandler.setValues({ name, contact_no, address, slots: slot })
    openDialog({
          title: "Add Property",
          header: (
            <div>
              <h2 className="text-lg font-semibold">Add a property</h2>
              <p className="text-sm text-gray-500">
                Enter the property details.
              </p>
            </div>
          ),
          body: <PropertyForm formProps={formHandler} onSubmit={onSubmitUpdate} submitLabel="Update property"/>,
          footer: false,
        })
  }
  return (
    <article className="flex min-h-72 flex-col rounded-2xl border border-[#e9ece5] bg-white p-5 shadow-[0_2px_12px_rgb(30_57_38/3%)] transition-shadow hover:shadow-[0_8px_24px_rgb(30_57_38/8%)] sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-[#f0f4ed] text-[#456b4c]">
            <BuildingComplex aria-hidden="true" className="size-9" strokeWidth={1.6} />
          </span>
          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold leading-6 text-[#263a2e]">{name}</h2>
            <p className="mt-1 text-xs text-[#89948a]">Property</p>
          </div>
        </div>

        <Menu.Root>
          <Menu.Trigger
            aria-label={`Options for ${name}`}
            className="inline-flex size-9 items-center justify-center rounded-lg text-[#78847a] transition-colors hover:bg-[#f3f5f1] hover:text-[#34473a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#739477]"
          >
            <EllipsisVertical aria-hidden="true" className="size-5" />
          </Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner align="end" side="bottom" sideOffset={6}>
              <Menu.Popup className="z-50 min-w-40 rounded-xl border border-[#e5e9e2] bg-white p-1.5 text-[#34473a] shadow-[0_12px_36px_rgb(30_57_38/14%)] outline-none">
                <Menu.Item
                  className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-sm outline-none data-highlighted:bg-[#f3f6f1]"
                  onClick={() => handleUpdate()}
                >
                  <Pencil aria-hidden="true" className="size-4" />
                  Edit property
                </Menu.Item>
                <Menu.Item
                  className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#a4473d] outline-none data-highlighted:bg-[#f9ecea] data-highlighted:text-[#943d34]"
                  disabled={deletePropertyMutation.isPending}
                  onClick={() => void handleDelete()}
                >
                  <Trash2 aria-hidden="true" className="size-4" />
                  {deletePropertyMutation.isPending ? "Deleting…" : "Delete property"}
                </Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </div>

      <dl className="mt-5 space-y-4 border-t border-[#eef0ea] pt-5">
        <div className="flex items-start gap-3">
          <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#829181]" />
          <div className="min-w-0">
            <dt className="text-[11px] font-medium uppercase tracking-wide text-[#9aa39a]">
              Address
            </dt>
            <dd className="mt-1 text-sm leading-5 text-[#526055]">{address}</dd>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#829181]" />
          <div className="min-w-0">
            <dt className="text-[11px] font-medium uppercase tracking-wide text-[#9aa39a]">
              Contact
            </dt>
            <dd className="mt-1 text-sm text-[#526055]">{contact_no}</dd>
          </div>
        </div>
      </dl>

      <div className="mt-auto flex justify-end pt-5">
        <Button
          className="h-9 gap-2 px-1 text-[#41684b] hover:bg-transparent hover:text-[#244a38]"
          variant="ghost"
          type="button"
          onClick={() => router.push(`properties/${id}`)}
        >
          View
          <ArrowRight aria-hidden="true" className="size-4" />
        </Button>
      </div>
    </article>
  );
}
