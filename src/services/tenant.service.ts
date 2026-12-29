import { api } from "../lib/api/client";
import { TenantFormValues } from "../types/tenants/request.type";

const PREFIX_TENANT = "v1/tenants"
export const createUnitTenant = async ({ data } :  { data: TenantFormValues }) => {
    const response = await api.post(`${PREFIX_TENANT}/create-tenant`, data);
    return response?.data;
}