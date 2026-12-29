import { createUnitTenant } from "@/src/services/tenant.service";
import { TenantFormValues } from "@/src/types/tenants/request.type";
import { useMutation } from "@tanstack/react-query";


export const useCreateUnitTenantMutation = () => {
    return useMutation({
        mutationFn: ({ data } : { data: TenantFormValues }) => createUnitTenant({ data })
    })
}