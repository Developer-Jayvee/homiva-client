"use client"

import { usePropertyListQuery } from "@/src/hooks/queries/use-property.query";

export default function PropertiesCount() {
   const propertyQuery = usePropertyListQuery()
    const properties = propertyQuery.data?.data ?? []
   
  return (
    <p className="text-sm text-[#849087]">
      <span className="font-semibold text-[#34473a]">{properties.length}</span>{" "}
      properties
    </p>
  );
}
