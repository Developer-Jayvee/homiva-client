"use client";

import { ChevronRight } from "lucide-react";
import { usePropertyStore } from "@/src/stores/property.store";

export function PropertyDetailsTitle() {
  const propertyName = usePropertyStore((state) => state.propertyDetails?.name);

  if (!propertyName) return null;

  return (
    <div className="mb-6">
      <div className="mb-2 flex items-center gap-2 text-xs text-[#8b978c]">
        <span>Properties</span>
        <ChevronRight aria-hidden="true" className="size-3.5" />
        <span className="text-[#526055]">Details</span>
      </div>
      <h1 className="text-3xl font-semibold tracking-tight text-[#234535] sm:text-[2rem]">
        {propertyName}
      </h1>
      <p className="mt-1.5 text-sm text-[#7c887e]">
        View property information and manage its units.
      </p>
    </div>
  );
}