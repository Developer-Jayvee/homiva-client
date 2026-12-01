import { PropertyService } from "@/src/services/property.service";
import { useQuery } from "@tanstack/react-query";


export const usePropertyListQuery = () => {
    return useQuery({
        queryKey: ['property-list'],
        queryFn: PropertyService.index
    })
} 

export const useShowPropertyQuery = (id: string) => {
    return useQuery({
        queryKey:['property-details',id],
        queryFn: () => PropertyService.show(id)
    })
}