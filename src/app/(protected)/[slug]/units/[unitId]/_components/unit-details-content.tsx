"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useShowUnitQuery } from "@/src/hooks/queries/use-unit.query";
import { getApiErrorMessage } from "@/src/lib/helpers/errors";
import { UnitDetailsHeader } from "./unit-details-header";
import { UnitInformationSection } from "./unit-information-section";
import { UnitTenantSection } from "./unit-tenant-section";

type UnitDetailsContentProps = {
  slug: string;
  unitId: string;
};

export function UnitDetailsContent({ slug, unitId }: UnitDetailsContentProps) {
  const unitQuery = useShowUnitQuery(unitId);
  const unit = unitQuery.data?.data;

  if (unitQuery.isPending) {
    return <p className="py-10 text-sm text-[#7c887e]">Loading unit details…</p>;
  }

  if (unitQuery.isError || !unit) {
    return (
      <div className="py-8" role="alert">
        <Link
          href={`/${slug}/properties`}
          className="mb-6 inline-flex h-9 items-center gap-2 rounded-lg px-2 text-sm font-medium text-[#68766b] transition-colors hover:bg-white hover:text-[#315d43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#739477]"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Return to properties
        </Link>
        <p className="mt-4 text-sm text-[#8b463e]">
          {getApiErrorMessage(unitQuery.error, "Unable to load this unit. Please try again.")}
        </p>
        <button
          type="button"
          onClick={() => void unitQuery.refetch()}
          disabled={unitQuery.isFetching}
          className="mt-4 rounded-lg border border-[#e5e9e2] px-3 py-2 text-sm font-medium text-[#45634a] hover:bg-white disabled:opacity-60"
        >
          {unitQuery.isFetching ? "Retrying…" : "Try again"}
        </button>
      </div>
    );
  }

  const propertyId = unit.property?.id ? String(unit.property.id) : null;

  return (
    <>
      <UnitDetailsHeader
        slug={slug}
        unitName={unit.details?.name ?? "Unit details"}
        propertyId={propertyId ?? undefined}
        propertyName={unit.property?.name ?? "Property"}
      />
      <UnitInformationSection unit={unit} unitId={unitId} />
      <UnitTenantSection unit={unit} propertyId={propertyId ?? undefined} />
    </>
  );
}