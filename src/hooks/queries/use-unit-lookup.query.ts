import { getUnitsService } from "@/src/services/unit-lookup.service";
import { useQuery } from "@tanstack/react-query";

export const useUnitLookupQuery = (propertyId: string) =>
  useQuery({
    queryKey: ["unit-lookup", propertyId],
    queryFn: () => getUnitsService({ propertyId }),
    enabled: Boolean(propertyId),
  });
