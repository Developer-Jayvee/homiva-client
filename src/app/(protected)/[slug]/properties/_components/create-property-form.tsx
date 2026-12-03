"use client";

import { Button } from "@/src/components/ui/button";
import { useGlobalDialog } from "@/src/providers/global-dialog-provider";
import { ArrowUpRight, Plus } from "lucide-react";
import PropertyForm from "./property-form";
import { useForm } from "react-hook-form";
import {
  PropertiesFormData,
  propertiesSchema,
} from "@/src/types/properties/request.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreatePropertyMutation } from "@/src/hooks/mutations/use-property.mutation";
import { useQueryClient } from "@tanstack/react-query";
import { useGlobalToast } from "@/src/providers/global-toast-provider";

export default function CreatePropertyForm() {
  const queryClient = useQueryClient();
  const { openDialog, closeDialog } = useGlobalDialog();
  const { showSuccess, showError } = useGlobalToast();
  const createPropertyMutation = useCreatePropertyMutation();
  const formHandler = useForm<PropertiesFormData>({
    resolver: zodResolver(propertiesSchema),
    defaultValues: {
      slots:0
    }
  });
  const onSubmit = async (data: PropertiesFormData) => {
    try {
      await createPropertyMutation.mutateAsync(data);
      void queryClient.invalidateQueries({
        queryKey: ["property-list"],
      });
      formHandler.reset();
      closeDialog();
      showSuccess("Property saved successfully.");
    } catch {
      showError("Unable to save the property. Please try again.");
    }
  };
  return (
    <Button
      onClick={() =>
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
          body: <PropertyForm formProps={formHandler} onSubmit={onSubmit} />,
          footer: false,
        })
      }
      className="h-auto min-h-24 w-full justify-start gap-4 rounded-2xl border border-dashed border-[#cbd8c8] bg-[#f0f4ed] px-5 py-5 text-left text-[#315d43] shadow-none transition-colors hover:border-[#9eb49c] hover:bg-[#eaf0e7] sm:px-6"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#456b4c] shadow-sm">
        <Plus aria-hidden="true" className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold">Add a property</span>
        <span className="mt-1 block text-xs font-normal text-[#7b887e]">
          Add a new place to your portfolio
        </span>
      </span>
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 shrink-0 text-[#78907a]"
      />
    </Button>
  );
}
