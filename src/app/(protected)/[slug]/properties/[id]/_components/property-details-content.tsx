"use client";

import { useEffect } from "react";
import { useShowPropertyQuery } from "@/src/hooks/queries/use-property.query";
import { usePropertyStore } from "@/src/stores/property.store";
import { PropertyInformationSection } from "./property-information-section";
import { PropertyUnitsSection } from "./property-units-section";
import { PropertyDetailsTitle } from "./property-details-title";
import { propertyUnitsMock } from "../_data/property-details.mock";

type PropertyDetailsContentProps = {
  propertyId: string;
};

export function PropertyDetailsContent({ propertyId }: PropertyDetailsContentProps) {
  const propertyQuery = useShowPropertyQuery(propertyId);
  const property = usePropertyStore((state) => state.propertyDetails);
  const setPropertyDetails = usePropertyStore((state) => state.setPropertyDetails);
  const responseProperty = propertyQuery.data?.data;

  useEffect(() => {
    setPropertyDetails(responseProperty ?? null);
  }, [responseProperty, setPropertyDetails]);

  if (propertyQuery.isPending) {
    return <p className="py-10 text-sm text-[#7c887e]">Loading property details…</p>;
  }

  if (propertyQuery.isError || !responseProperty) {
    return (
      <p role="alert" className="py-10 text-sm text-[#a4473d]">
        Unable to load this property. Please try again.
      </p>
    );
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