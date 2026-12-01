import { PropertyService } from "@/src/services/property.service";
import { PropertiesFormData, PropertiesFormData_Optional } from "@/src/types/properties/request.type";
import { useMutation } from "@tanstack/react-query";


export const useCreatePropertyMutation = () => {
    return useMutation({
        mutationKey:['create-property'],
        mutationFn: (data: PropertiesFormData) => PropertyService.store(data)
    })
}

export const useUpdatePropertyMutation = () => {
    return useMutation({
        mutationKey:['update-mutation'],
        mutationFn: ({ data , id} : { data: PropertiesFormData_Optional; id : string; }) => PropertyService.update(data,id)
    })
}

export const useDeletePropertyMutation = () => {
    return useMutation({
        mutationKey: ['delete-property'],
        mutationFn: (id: string) => PropertyService.delete(id)
    })
}