"use client";

import Link from "next/link";
import {
  ArrowLeft,
  BedDouble,
  Building2,
  CalendarDays,
  Check,
  House,
  Ruler,
  UserRound,
  UserRoundPlus,
} from "lucide-react";
import { useShowUnitQuery } from "@/src/hooks/queries/use-unit.query";
import { getApiErrorMessage } from "@/src/lib/helpers/errors";
import { Button } from "@/src/components/ui/button";
import { useGlobalDialog } from "@/src/providers/global-dialog-provider";
import { TenantForm } from "../../../properties/[id]/_components/tenant-form";

type UnitDetailsContentProps = {
  slug: string;
  unitId: string;
};

const mockTenant = {
  name: "Avery Johnson",
  age: 29,
  dateAttended: "May 18, 2024",
};

export function UnitDetailsContent({ slug, unitId }: UnitDetailsContentProps) {
  const unitQuery = useShowUnitQuery(unitId);
  const { closeDialog, openDialog } = useGlobalDialog();
  const unit = unitQuery.data?.data;
  const details = unit?.details;
  const propertyId = unit?.property?.id ? String(unit.property.id) : null;
  const propertyHref = unit?.property?.id
    ? `/${slug}/properties/${unit.property.id}`
    : `/${slug}/properties`;
  const propertyName = unit?.property?.name ?? "Property";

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

  const occupiedOn = details?.date_occupied
    ? new Date(details.date_occupied)
    : null;
  const occupiedDate = occupiedOn && !Number.isNaN(occupiedOn.getTime())
    ? new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(occupiedOn)
    : "Not available";

  return (
    <>
      <Link
        href={propertyHref}
        className="mb-6 inline-flex h-9 items-center gap-2 rounded-lg px-2 text-sm font-medium text-[#68766b] transition-colors hover:bg-white hover:text-[#315d43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#739477]"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Return to {unit.property?.id ? "property" : "properties"}
      </Link>

      <div className="mb-6">
        <div className="mb-2 flex items-center gap-2 text-xs text-[#8b978c]">
          <Link href={`/${slug}/properties`} className="transition-colors hover:text-[#315d43]">
            Properties
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={propertyHref} className="max-w-48 truncate transition-colors hover:text-[#315d43]">
            {propertyName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#526055]">Unit details</span>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-[#234535] sm:text-[2rem]">
          {details?.name ?? "Unit details"}
        </h1>
        <p className="mt-1.5 text-sm text-[#7c887e]">
          View unit information and its assigned tenant.
        </p>
      </div>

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

      <section
        aria-labelledby="tenant-details-heading"
        className="mt-6 overflow-hidden rounded-2xl border border-[#e7ebe3] bg-white shadow-[0_2px_12px_rgb(30_57_38/3%)]"
      >
        <div className="flex flex-col gap-4 border-b border-[#eef0ea] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#f1f4ef] text-[#58715c]">
              <UserRound aria-hidden="true" className="size-4.5" />
            </span>
            <div>
              <h2 id="tenant-details-heading" className="text-lg font-semibold text-[#263a2e]">Tenant details</h2>
              <p className="mt-0.5 text-sm text-[#89948a]">The tenant currently assigned to this unit.</p>
            </div>
          </div>
          {!unit.tenant_id && propertyId && (
            <Button
              className="h-9 gap-2 border-[#e5e9e2] px-3 text-[#45634a]"
              variant="outline"
              type="button"
              onClick={() =>
                openDialog({
                  title: "Create tenant",
                  header: (
                    <div>
                      <h2 className="text-lg font-semibold text-[#234535]">Assign a tenant</h2>
                      <p className="mt-1 text-sm text-[#7c887e]">
                        Add tenant details and assign them to {details?.name ?? "this unit"}.
                      </p>
                    </div>
                  ),
                  body: (
                    <TenantForm
                      propertyId={propertyId}
                      initialValues={{ unitId: String(unit.id) }}
                      onCancel={closeDialog}
                    />
                  ),
                  size: "md",
                })
              }
            >
              <UserRoundPlus aria-hidden="true" className="size-4" />
              Assign tenant
            </Button>
          )}
        </div>

        {unit.tenant_id ? (
          <div className="p-5 sm:p-6">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-full bg-[#edf3ec] text-base font-semibold text-[#456b4c]">
                AJ
              </span>
              <div>
                <h3 className="font-semibold text-[#34473a]">{mockTenant.name}</h3>
                <p className="mt-0.5 text-xs text-[#89948a]">Tenant ID: {unit.tenant_id}</p>
              </div>
              <span className="ml-auto rounded-full bg-[#eaf2e8] px-2.5 py-1 text-xs font-medium text-[#45634a]">
                Assigned
              </span>
            </div>
            <dl className="grid gap-x-8 gap-y-5 border-t border-[#eef0ea] pt-5 sm:grid-cols-3">
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-wide text-[#9aa39a]">Name</dt>
                <dd className="mt-1 text-sm text-[#526055]">{mockTenant.name}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-wide text-[#9aa39a]">Age</dt>
                <dd className="mt-1 text-sm text-[#526055]">{mockTenant.age}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-wide text-[#9aa39a]">Date attended</dt>
                <dd className="mt-1 text-sm text-[#526055]">{mockTenant.dateAttended}</dd>
              </div>
            </dl>
            <p className="mt-5 text-xs text-[#9aa39a]">Sample tenant information for UI preview.</p>
          </div>
        ) : (
          <div className="flex min-h-32 flex-col items-center justify-center px-5 py-8 text-center">
            <UserRound aria-hidden="true" className="mb-2 size-5 text-[#a0aaa0]" />
            <p className="text-sm font-medium text-[#526055]">No tenant assigned</p>
            <p className="mt-1 text-xs text-[#89948a]">Use Assign tenant to add someone to this unit.</p>
          </div>
        )}
      </section>
    </>
  );
}