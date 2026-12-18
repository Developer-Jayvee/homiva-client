"use client";

import { usePropertyListQuery } from "@/src/hooks/queries/use-property.query";
import { PropertyCard } from "./property-card";
import { usePropertyStore } from "@/src/stores/property.store";

export default function PropertyList() {
  const propertyListQuery = usePropertyListQuery();
  const properties = propertyListQuery.data?.data;
  const setStoreList = usePropertyStore((state) => state.setPropertyList)
  const propertyList = usePropertyStore((state) => state.propertyList)
  
  if(propertyListQuery.isSuccess) {
    setStoreList(properties ?? [])
  }
  if(propertyList.length === 0) return null;

  return (
    <>
      { propertyList.map((property) => (
        <PropertyCard key={property.id} {...property} />
      ))}
    </>
  );
}
