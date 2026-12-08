import Link from "next/link";
import { ArrowLeft, CheckCircle2, ChevronRight } from "lucide-react";
import { PropertyInformationSection } from "./_components/property-information-section";
import { PropertyUnitsSection } from "./_components/property-units-section";
import {
  propertyDetailsMock,
  propertyUnitsMock,
} from "./_data/property-details.mock";

export default async function PropertyDetails({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}) {
  const { slug, id } = await params;

  return (
    <main className="mx-auto max-w-360 px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
      <Link
        href={`/${slug}/properties`}
        className="mb-6 inline-flex h-9 items-center gap-2 rounded-lg px-2 text-sm font-medium text-[#68766b] transition-colors hover:bg-white hover:text-[#315d43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#739477]"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Return to properties
      </Link>

      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-[#8b978c]">
            <span>Properties</span>
            <ChevronRight aria-hidden="true" className="size-3.5" />
            <span className="text-[#526055]">Details</span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#234535] sm:text-[2rem]">
            Property details
          </h1>
          <p className="mt-1.5 text-sm text-[#7c887e]">
            View property information and manage its units.
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#dce9dc] bg-[#f0f6ef] px-3 py-1.5 text-xs font-medium text-[#47704f]">
          <CheckCircle2 aria-hidden="true" className="size-3.5" />
          Active property
        </span>
      </div>

      <PropertyInformationSection property={propertyDetailsMock} propertyId={id} />
      <PropertyUnitsSection property={propertyDetailsMock} units={propertyUnitsMock} />
    </main>
  );
}
