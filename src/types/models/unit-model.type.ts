import { TimestampData } from "../global.type";
import { PropertyModelData } from "./property-model.type";

export interface UnitModelData<P = PropertyModelData|null , D = UnitDetailsModelData|null> extends TimestampData {
    id: string;
    tenant_id: string|null;
    property : P;
    details : D;
    price: string;
    is_listed: boolean;
}


export interface UnitDetailsModelData {
    id: string;
    unit_id: string;
    name: string;
    width:string;
    height: string;
    rooms: number;
    date_occupied: string | null;
}

export interface UnitModelData_Raw {
    id : string;
    property_id:string;
    tenant_id: string;
    price: string;
    is_listed: boolean;
}