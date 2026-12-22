"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useUpdateUnitMutation } from "@/src/hooks/mutations/use-unit.mutation";
import { getApiErrorMessage } from "@/src/lib/helpers/errors";
import { useGlobalDialog } from "@/src/providers/global-dialog-provider";
import { useGlobalToast } from "@/src/providers/global-toast-provider";
import type { UnitModelData } from "@/src/types/models/unit-model.type";
import type { UnitFormData } from "@/src/types/units/request.type";
import { UnitForm } from "./unit-form";

type EditUnitFormProps = {
  unit: UnitModelData;
  propertyId: string;
};

export function EditUnitForm({ unit, propertyId }: EditUnitFormProps) {
  const queryClient = useQueryClient();
  const { closeDialog } = useGlobalDialog();
  const { showError, showInfo, showSuccess } = useGlobalToast();
  const updateUnitMutation = useUpdateUnitMutation();

  const handleSubmit = async (values: UnitFormData) => {
    try {
      await updateUnitMutation.mutateAsync({
        id: String(unit.id),
        data: values,
      });
    } catch (error) {
      showError(getApiErrorMessage(error, "Unable to update this unit. Please try again."));
      return;
    }

    closeDialog();
    showSuccess(`“${values.name}” was updated successfully.`);

    try {
      await queryClient.invalidateQueries({
        queryKey: ["unit-list", propertyId],
      });
    } catch {
      showInfo("Unit updated, but the latest units could not be refreshed yet.");
    }
  };

  return (
    <UnitForm
      mode="update"
      initialValues={{
        name: unit.details?.name,
        width: Number(unit.details?.width),
        height: Number(unit.details?.height),
        rooms: Number(unit.details?.rooms),
        price: Number(unit.price),
        is_listed: unit.is_listed,
      }}
      onCancel={closeDialog}
      onSubmit={handleSubmit}
      isSubmitting={updateUnitMutation.isPending}
    />
  );
}
