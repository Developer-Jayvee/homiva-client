import { api } from "../lib/api/client";
import {
  PropertiesFormData,
  PropertiesFormData_Optional,
} from "../types/properties/request.type";
import { PropertiesResponseData } from "../types/properties/response.type";
import { PropertyModelData } from "../types/models/property-model.type";

const PREFIX = "v1/properties";
export const PropertyService = {
  index: async (): Promise<ResponseFormData<PropertiesResponseData>> => {
    const response = await api.get(PREFIX);
    return response?.data;
  },

  store: async (data: PropertiesFormData): Promise<ResponseFormData> => {
    const response = await api.post(PREFIX, data);
    return response?.data;
  },
  show: async (id: string): Promise<ResponseFormData<PropertyModelData>> => {
    const response = await api.get(`${PREFIX}/${id}/property-details`);
    return response?.data;
  },
  update: async (
    data: PropertiesFormData_Optional,
    id: string,
  ): Promise<ResponseFormData> => {
    const response = await api.patch(`${PREFIX}/${id}/property-update`, data);
    return response?.data;
  },
  delete: async (id: string): Promise<ResponseFormData> => {
    const response = await api.delete(`${PREFIX}/${id}`);
    return response?.data;
  },
};
