"use client"
import {
  Building2,
  CalendarDays,
  House,
  MapPin,
  Pencil,
  Phone,
} from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { usePropertyStore } from "@/src/stores/property.store";

type PropertyInformationSectionProps = {
  propertyId: string;
};

export function PropertyInformationSection({
  propertyId,
}: PropertyInformationSectionProps) {
  const property = usePropertyStore((state) => state.propertyDetails);
  const createdAt = property?.created_at ? new Date(property.created_at) : null;
  const addedOn = createdAt && !Number.isNaN(createdAt.getTime())
    ? new Intl.DateTimeFormat("en-US", {
        dateStyle: "medium",
        timeZone: "UTC",
      }).format(createdAt)
    : "Not available";

  if (!property) return null;
  return (
    <section
      aria-labelledby="property-information-heading"
      className="overflow-hidden rounded-2xl border border-[#e7ebe3] bg-white shadow-[0_2px_12px_rgb(30_57_38/3%)]"
    >
      <div className="flex flex-col gap-5 border-b border-[#eef0ea] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex min-w-0 items-center gap-4">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#edf3ec] text-[#456b4c] sm:size-16">
            <Building2 aria-hidden="true" className="size-7 sm:size-8" strokeWidth={1.7} />
          </span>
          <div className="min-w-0">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9aa39a]">
              Property information
            </p>
            <h2
              id="property-information-heading"
              className="truncate text-xl font-semibold tracking-tight text-[#263a2e] sm:text-2xl"
            >
              {property.name}
            </h2>
            <p className="mt-1 text-xs text-[#89948a]">Property ID: {propertyId}</p>
          </div>
        </div>
        <Button
          className="h-9 w-full gap-2 border-[#e5e9e2] text-[#536457] sm:w-auto"
          variant="outline"
          type="button"
        >
          <Pencil aria-hidden="true" className="size-4" />
          Edit property
        </Button>
      </div>

      <dl className="grid gap-x-8 gap-y-6 p-5 sm:grid-cols-2 sm:p-6 xl:grid-cols-4">
        <div className="flex items-start gap-3">
          <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#829181]" />
          <div className="min-w-0">
            <dt className="text-[11px] font-medium uppercase tracking-wide text-[#9aa39a]">Address</dt>
            <dd className="mt-1 text-sm leading-5 text-[#526055]">{property.address}</dd>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#829181]" />
          <div>
            <dt className="text-[11px] font-medium uppercase tracking-wide text-[#9aa39a]">Contact number</dt>
            <dd className="mt-1 text-sm text-[#526055]">{property.contact_no}</dd>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <House aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#829181]" />
          <div>
            <dt className="text-[11px] font-medium uppercase tracking-wide text-[#9aa39a]">Unit capacity</dt>
            <dd className="mt-1 text-sm text-[#526055]">{property.slot}</dd>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <CalendarDays aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#829181]" />
          <div>
            <dt className="text-[11px] font-medium uppercase tracking-wide text-[#9aa39a]">Added on</dt>
            <dd className="mt-1 text-sm text-[#526055]">{addedOn}</dd>
          </div>
        </div>
      </dl>
    </section>
  );
}
