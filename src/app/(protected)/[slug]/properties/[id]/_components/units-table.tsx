import { Eye, House, MoreHorizontal, UsersRound } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import type { PropertyUnit } from "../_data/property-details.mock";

type UnitsTableProps = {
  units: PropertyUnit[];
};

export function UnitsTable({ units }: UnitsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-190 border-collapse text-left">
        <thead>
          <tr className="bg-[#fafbf8]">
            <th scope="col" className="w-16 px-6 py-3.5 text-xs font-semibold text-[#89948a]">#</th>
            <th scope="col" className="px-4 py-3.5 text-xs font-semibold text-[#89948a]">Unit #</th>
            <th scope="col" className="px-4 py-3.5 text-xs font-semibold text-[#89948a]">Total occupants</th>
            <th scope="col" className="px-4 py-3.5 text-xs font-semibold text-[#89948a]">Primary tenant</th>
            <th scope="col" className="w-28 px-6 py-3.5 text-right text-xs font-semibold text-[#89948a]">Actions</th>
          </tr>
        </thead>
        <tbody>
          {units.map((unit, index) => (
            <tr key={unit.number} className="border-t border-[#eef0ea] transition-colors hover:bg-[#fcfdfb]">
              <td className="px-6 py-4 text-sm text-[#89948a]">{String(index + 1).padStart(2, "0")}</td>
              <td className="px-4 py-4">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#34473a]">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-[#f0f4ed] text-[#59765c]">
                    <House aria-hidden="true" className="size-4" />
                  </span>
                  {unit.number}
                </span>
              </td>
              <td className="px-4 py-4">
                <span className="inline-flex items-center gap-2 text-sm text-[#526055]">
                  <UsersRound aria-hidden="true" className="size-4 text-[#89948a]" />
                  {unit.occupants} occupants
                </span>
              </td>
              <td className="px-4 py-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-full bg-[#e8eee5] text-xs font-semibold text-[#45634a]">
                    {unit.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-[#34473a]">{unit.tenant}</span>
                    <span className="mt-0.5 block text-xs text-[#89948a]">{unit.email}</span>
                  </span>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex justify-end gap-1">
                  <Button aria-label={`View unit ${unit.number}`} className="text-[#718074] hover:text-[#315d43]" variant="ghost" size="icon" type="button">
                    <Eye aria-hidden="true" className="size-4" />
                  </Button>
                  <Button aria-label={`More actions for unit ${unit.number}`} className="text-[#718074] hover:text-[#315d43]" variant="ghost" size="icon" type="button">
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
