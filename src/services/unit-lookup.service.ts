import { api } from "../lib/api/client";
import { UnitLookupResponseData } from "../types/units/response.type";


const PREFIX = "v1/units"

export const getUnitsService = async ({ propertyId }: { propertyId: string; }): Promise<UnitLookupResponseData> => {
    const response = await api.get(`${PREFIX}/${propertyId}/unit-lookup-list`);
    return response?.data
}