import { api } from "../lib/api/client";
import { UnitModelData } from "../types/models/unit-model.type";
import { UnitFormData, UnitFormData_Optional } from "../types/units/request.type";
import { UnitCollectionResponseData, UnitResponseData } from "../types/units/response.type";


const PREFIX = 'v1/units';
export const UnitService = ({ propertyId }: { propertyId ?: string; }) => ({
    index:  async (): Promise<UnitCollectionResponseData> => {
        const response = await api.get(`${PREFIX}/${propertyId}/unit-list`);
        return response?.data;
    },
    store: async (data: UnitFormData): Promise<UnitResponseData> => {
        const response = await api.post(`${PREFIX}/${propertyId}/create-unit`,data);
        return response?.data;
    },
    update: async (data: UnitFormData_Optional , id : string) => {
        const response = await api.patch(`${PREFIX}/${id}/unit-update`,data);
        return response?.data;
    },
    delete: async (id: string): Promise<ResponseFormData> => {
        const response = await api.delete(`${PREFIX}/${id}/delete-unit`);
        return response?.data;
    },
    show: async (id: string): Promise<UnitResponseData> => {
        const response = await api.get(`${PREFIX}/${id}/unit-details`);
        return response?.data;
    }
})