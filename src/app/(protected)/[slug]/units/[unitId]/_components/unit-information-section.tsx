import {
  BedDouble,
  Building2,
  CalendarDays,
  Check,
  House,
  Ruler,
} from "lucide-react";
import type { UnitModelData } from "@/src/types/models/unit-model.type";

type UnitInformationSectionProps = {
  unit: UnitModelData;
  unitId: string;
};

export function UnitInformationSection({ unit, unitId }: UnitInformationSectionProps) {
  const details = unit.details;
  const propertyName = unit.property?.name ?? "Property";
  const occupiedOn = details?.date_occupied
    ? new Date(details.date_occupied)
    : null;
  const occupiedDate = occupiedOn && !Number.isNaN(occupiedOn.getTime())
    ? new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(occupiedOn)
    : "Not available";

  return (
    <section
      aria-labelledby="unit-information-heading"
      className="overflow-hidden rounded-2xl border border-[#e7ebe3] bg-white shadow-[0_2px_12px_rgb(30_57_38/3%)]"
    >
      <div className="flex flex-col gap-5 border-b border-[#eef0ea] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex min-w-0 items-center gap-4">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#edf3ec] text-[#456b4c] sm:size-16">
            <House aria-hidden="true" className="size-7 sm:size-8" strokeWidth={1.7} />
          </span>
          <div className="min-w-0">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9aa39a]">
              Unit information
            </p>
            <h2 id="unit-information-heading" className="truncate text-xl font-semibold tracking-tight text-[#263a2e] sm:text-2xl">
              {details?.name ?? "Unnamed unit"}
            </h2>
            <p className="mt-1 text-xs text-[#89948a]">Unit ID: {unitId}</p>
          </div>
        </div>
        <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${unit.is_listed ? "bg-[#eaf2e8] text-[#45634a]" : "bg-[#f2f4f0] text-[#758078]"}`}>
          {unit.is_listed && <Check aria-hidden="true" className="size-3.5" />}
          {unit.is_listed ? "Listed" : "Not listed"}
        </span>
      </div>

      <dl className="grid gap-x-8 gap-y-6 p-5 sm:grid-cols-2 sm:p-6 xl:grid-cols-3">
        <div className="flex items-start gap-3">
          <Building2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#829181]" />
          <div className="min-w-0">
            <dt className="text-[11px] font-medium uppercase tracking-wide text-[#9aa39a]">Property</dt>
            <dd className="mt-1 truncate text-sm text-[#526055]">{propertyName}</dd>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <BedDouble aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#829181]" />
          <div>
            <dt className="text-[11px] font-medium uppercase tracking-wide text-[#9aa39a]">Rooms</dt>
            <dd className="mt-1 text-sm text-[#526055]">{details?.rooms ?? "Not available"}</dd>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Ruler aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#829181]" />
          <div>
            <dt className="text-[11px] font-medium uppercase tracking-wide text-[#9aa39a]">Dimensions</dt>
            <dd className="mt-1 text-sm text-[#526055]">
              {details?.width && details.height ? `${details.width} × ${details.height}` : "Not available"}
            </dd>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <span className="mt-0.5 text-sm font-semibold leading-4 text-[#829181]">₱</span>
          <div>
            <dt className="text-[11px] font-medium uppercase tracking-wide text-[#9aa39a]">Price</dt>
            <dd className="mt-1 text-sm text-[#526055]">{unit.price || "Not available"}</dd>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <CalendarDays aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#829181]" />
          <div>
            <dt className="text-[11px] font-medium uppercase tracking-wide text-[#9aa39a]">Date occupied</dt>
            <dd className="mt-1 text-sm text-[#526055]">{occupiedDate}</dd>
          </div>
        </div>
      </dl>
    </section>
  );
}
