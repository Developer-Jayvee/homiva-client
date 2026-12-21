"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useShowPropertyQuery } from "@/src/hooks/queries/use-property.query";
import { usePropertyStore } from "@/src/stores/property.store";
import { PropertyInformationSection } from "./property-information-section";
import { PropertyUnitsSection } from "./property-units-section";
import { PropertyDetailsTitle } from "./property-details-title";
import { propertyUnitsMock } from "../_data/property-details.mock";

type PropertyDetailsContentProps = {
  slug: string;
  propertyId: string;
};

export function PropertyDetailsContent({ slug, propertyId }: PropertyDetailsContentProps) {
  const router = useRouter();
  const propertyQuery = useShowPropertyQuery(propertyId);
  const property = usePropertyStore((state) => state.propertyDetails);
  const setPropertyDetails = usePropertyStore((state) => state.setPropertyDetails);
  const responseProperty = propertyQuery.data?.data;

  useEffect(() => {
    setPropertyDetails(responseProperty ?? null);
  }, [responseProperty, setPropertyDetails]);

  useEffect(() => {
    if (propertyQuery.isError || (propertyQuery.isSuccess && !responseProperty)) {
      router.replace(`/${slug}/properties`);
    }
  }, [propertyQuery.isError, propertyQuery.isSuccess, responseProperty, router, slug]);

  if (propertyQuery.isPending) {
    return <p className="py-10 text-sm text-[#7c887e]">Loading property details…</p>;
  }

  if (propertyQuery.isError || !responseProperty) {
    return <p className="py-10 text-sm text-[#7c887e]">Returning to properties…</p>;
  }

  if (!property || String(property.id) !== propertyId) {
    return <p className="py-10 text-sm text-[#7c887e]">Loading property details…</p>;
  }

  return (
    <>
      <PropertyDetailsTitle />
      <PropertyInformationSection propertyId={propertyId} />
      <PropertyUnitsSection units={propertyUnitsMock} />
    </>
  );
}