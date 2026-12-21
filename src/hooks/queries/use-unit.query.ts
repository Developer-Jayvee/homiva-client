import { useQuery } from "@tanstack/react-query";
import { UnitService } from "@/src/services/unit.service";

export const useUnitListQuery = (propertyId: string) => {
	return useQuery({
		queryKey: ["unit-list", propertyId],
		queryFn: () => UnitService({ propertyId }).index(),
		enabled: Boolean(propertyId),
	});
};

export const useShowUnitQuery = (id: string) => {
	return useQuery({
		queryKey: ["unit-details", id],
		queryFn: () => UnitService({}).show(id),
	});
};
