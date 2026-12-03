"use client";

import { usePropertyListQuery } from "@/src/hooks/queries/use-property.query";
import { PropertyCard } from "./property-card";
import { PropertyModelData } from "@/src/types/models/property-model.type";

export default function PropertyList() {
  const propertyListQuery = usePropertyListQuery();
  const properties = propertyListQuery.data?.data as Array<PropertyModelData>;

  return (
    <>
      {typeof properties == 'object' &&properties.map((property) => (
        <PropertyCard key={property.name} {...property} />
      ))}
    </>
  );
}
