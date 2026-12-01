"use client";

import { Button } from "@/src/components/ui/button";
import { useGlobalDialog } from "@/src/providers/global-dialog-provider";
import { ArrowUpRight, Plus } from "lucide-react";
import PropertyForm from "./property-form";

export default function CreatePropertyForm() {
  const { openDialog } = useGlobalDialog();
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
          body: <PropertyForm />,
          footer: false
          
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
