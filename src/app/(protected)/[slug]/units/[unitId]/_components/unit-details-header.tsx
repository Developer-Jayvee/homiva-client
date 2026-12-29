import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type UnitDetailsHeaderProps = {
  slug: string;
  unitName: string;
  propertyId?: string;
  propertyName: string;
};

export function UnitDetailsHeader({
  slug,
  unitName,
  propertyId,
  propertyName,
}: UnitDetailsHeaderProps) {
  const propertyHref = propertyId
    ? `/${slug}/properties/${propertyId}`
    : `/${slug}/properties`;

  return (
    <>
      <Link
        href={propertyHref}
        className="mb-6 inline-flex h-9 items-center gap-2 rounded-lg px-2 text-sm font-medium text-[#68766b] transition-colors hover:bg-white hover:text-[#315d43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#739477]"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Return to {propertyId ? "property" : "properties"}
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
          {unitName}
        </h1>
        <p className="mt-1.5 text-sm text-[#7c887e]">
          View unit information and its assigned tenant.
        </p>
      </div>
    </>
  );
}
