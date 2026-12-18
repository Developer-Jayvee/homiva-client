import { PropertyModelData } from "../models/property-model.type";


export interface PropertyState {
    propertyDetails : PropertyModelData | null;
    propertyList : Array<PropertyModelData> | [];
    setPropertyDetails : (property: PropertyModelData|null) => void;
    setPropertyList : (properties: Array<PropertyModelData>) => void;
    clearList : () => void;
    resetStore : () => void;
}