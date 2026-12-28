import { UnitDetailsModelData } from "../models/unit-model.type";


export interface UnitLookupData {
    id: string;
    details: UnitDetailsModelData;
    price: string;
    is_listed: boolean;
    is_occupied: boolean;
}