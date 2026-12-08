import { Plus, UserRoundPlus, UsersRound } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import type { PropertyDetailsData, PropertyUnit } from "../_data/property-details.mock";
import { UnitsTable } from "./units-table";

type PropertyUnitsSectionProps = {
  property: PropertyDetailsData;
  units: PropertyUnit[];
};

export function PropertyUnitsSection({ property, units }: PropertyUnitsSectionProps) {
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
              {property.totalUnits} total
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
          >
            <UserRoundPlus aria-hidden="true" className="size-4" />
            Assign tenant
          </Button>
          <Button
            className="h-9 gap-2 bg-[#315d43] px-3 text-white hover:bg-[#244a38]"
            type="button"
          >
            <Plus aria-hidden="true" className="size-4" />
            Create unit
          </Button>
        </div>
      </div>

      <UnitsTable units={units} />

      <div className="flex flex-col gap-2 border-t border-[#eef0ea] px-5 py-3.5 text-xs text-[#89948a] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <span>Showing {units.length} of {property.totalUnits} units</span>
        <span>
          {property.occupiedUnits} occupied
          <span className="mx-1.5 text-[#c5ccc3]">•</span>
          {property.totalUnits - property.occupiedUnits} vacant
        </span>
      </div>
    </section>
  );
}
