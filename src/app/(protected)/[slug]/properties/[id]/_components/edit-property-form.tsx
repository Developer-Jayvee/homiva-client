"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Pencil } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "@/src/components/ui/button";
import PropertyForm from "@/src/app/(protected)/[slug]/properties/_components/property-form";
import { useUpdatePropertyMutation } from "@/src/hooks/mutations/use-property.mutation";
import { getApiErrorMessage } from "@/src/lib/helpers/errors";
import { useGlobalDialog } from "@/src/providers/global-dialog-provider";
import { useGlobalToast } from "@/src/providers/global-toast-provider";
import type { PropertyModelData } from "@/src/types/models/property-model.type";
import {
	propertiesSchema,
	type PropertiesFormData,
} from "@/src/types/properties/request.type";

type EditPropertyFormProps = {
	property: PropertyModelData;
};

export function EditPropertyForm({ property }: EditPropertyFormProps) {
	const queryClient = useQueryClient();
	const { closeDialog, openAlert } = useGlobalDialog();
	const { showError, showInfo, showSuccess } = useGlobalToast();
	const updatePropertyMutation = useUpdatePropertyMutation();
	const formHandler = useForm<PropertiesFormData>({
		resolver: zodResolver(propertiesSchema),
		defaultValues: {
			name: property.name ?? "",
			address: property.address ?? "",
			contact_no: property.contact_no ?? "",
			slot: Number.isFinite(property.slot) ? property.slot : 0,
		},
	});

	const saveProperty = async (data: PropertiesFormData) => {
		try {
			await updatePropertyMutation.mutateAsync({
				data,
				id: String(property.id),
			});
			closeDialog();
			showSuccess("Property updated successfully.");

			void Promise.all([
				queryClient.invalidateQueries({ queryKey: ["property-list"] }),
				queryClient.invalidateQueries({
					queryKey: ["property-details", String(property.id)],
				}),
			]).catch(() => {
				showInfo("Property updated, but the latest details could not be refreshed yet.");
			});
		} catch (error: unknown) {
			showError(
				getApiErrorMessage(
					error,
					"Unable to update the property. Please try again.",
				),
			);
		}
	};

	const onSubmit = (data: PropertiesFormData) => {
		openAlert({
			variant: "warning",
			title: "Update property?",
			description: `Save your changes to “${property.name}”?`,
			cancelLabel: "Keep editing",
			actionLabel: "Update property",
			onAction: () => {
				void saveProperty(data);
			},
		});
	};

	return (
		<PropertyForm
			formProps={formHandler}
			onSubmit={onSubmit}
			submitLabel="Update property"
			isSubmitting={updatePropertyMutation.isPending}
		/>
	);
}

type EditPropertyFormButtonProps = {
	property: PropertyModelData;
};

export function EditPropertyFormButton({ property }: EditPropertyFormButtonProps) {
	const { openDialog } = useGlobalDialog();

	return (
		<Button
			className="h-9 w-full gap-2 border-[#e5e9e2] text-[#536457] sm:w-auto"
			variant="outline"
			type="button"
			onClick={() =>
				openDialog({
					title: "Edit property",
					header: (
						<div>
							<h2 className="text-lg font-semibold">Edit property</h2>
							<p className="text-sm text-gray-500">
								Update the details for {property.name}.
							</p>
						</div>
					),
					body: <EditPropertyForm property={property} />,
					footer: false,
				})
			}
		>
			<Pencil aria-hidden="true" className="size-4" />
			Edit property
		</Button>
	);
}