import { create } from "zustand";
import { PropertyState } from "../types/store/property-store.type";


export const usePropertyStore = create<PropertyState>()(
    (set) => ({
        propertyDetails: null,
        propertyList: [],
        setPropertyDetails: (property) => set({ propertyDetails : property }),
        setPropertyList(properties) {
            set({ propertyList: properties });
        },
        clearList: () => set({ propertyList : []}),
        resetStore: () => set({ propertyDetails: null , propertyList: [] })
    })
)