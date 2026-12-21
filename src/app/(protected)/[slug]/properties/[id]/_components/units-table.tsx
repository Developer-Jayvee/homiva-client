import { Eye, House, MoreHorizontal } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import type { UnitModelData } from "@/src/types/models/unit-model.type";

type UnitsTableProps = {
  units: UnitModelData[];
};

export function UnitsTable({ units }: UnitsTableProps) {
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
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#34473a]">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-[#f0f4ed] text-[#59765c]">
                    <House aria-hidden="true" className="size-4" />
                  </span>
                  {unit.name}
                </span>
              </td>
              <td className="px-4 py-4 text-sm text-[#526055]">{unit.price}</td>
              <td className="px-4 py-4 text-sm text-[#526055]">{unit.tenant_id ? "Assigned" : "Unassigned"}</td>
              <td className="px-4 py-4">
                <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${unit.is_listed ? "bg-[#eaf2e8] text-[#45634a]" : "bg-[#f2f4f0] text-[#758078]"}`}>
                  {unit.is_listed ? "Listed" : "Not listed"}
                </span>
              </td>
              <td className="px-6 py-4">
                <div className="flex justify-end gap-1">
                  <Button aria-label={`View unit ${unit.name}`} className="text-[#718074] hover:text-[#315d43]" variant="ghost" size="icon" type="button">
                    <Eye aria-hidden="true" className="size-4" />
                  </Button>
                  <Button aria-label={`More actions for unit ${unit.name}`} className="text-[#718074] hover:text-[#315d43]" variant="ghost" size="icon" type="button">
                    <MoreHorizontal aria-hidden="true" className="size-4" />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
