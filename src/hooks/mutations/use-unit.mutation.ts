import { useMutation } from "@tanstack/react-query";
import { UnitService } from "@/src/services/unit.service";
import {
	UnitFormData,
	UnitFormData_Optional,
} from "@/src/types/units/request.type";

export const useCreateUnitMutation = () => {
	return useMutation({
		mutationKey: ["create-unit"],
		mutationFn: ({ propertyId, data }: { propertyId: string; data: UnitFormData }) =>
			UnitService({ propertyId }).store(data),
	});
};

export const useUpdateUnitMutation = () => {
	return useMutation({
		mutationKey: ["update-unit"],
		mutationFn: ({ id, data }: { id: string; data: UnitFormData_Optional }) =>
			UnitService({}).update(data, id),
	});
};

export const useDeleteUnitMutation = () => {
	return useMutation({
		mutationKey: ["delete-unit"],
		mutationFn: (id: string) => UnitService({}).delete(id),
	});
};
