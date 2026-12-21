import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PropertyDetailsContent } from "./_components/property-details-content";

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

      <PropertyDetailsContent slug={slug} propertyId={id} />
    </main>
  );
}
