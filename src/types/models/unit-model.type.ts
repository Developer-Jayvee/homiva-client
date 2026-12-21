import { TimestampData } from "../global.type";
import { PropertyModelData } from "./property-model.type";

export interface UnitModelData<P = PropertyModelData|null> extends TimestampData {
    id: string;
    property_id: string;
    tenant_id: string;
    name: string;
    price: string;
    date_occupied: string;
    is_listed: boolean;
    property ?: P;
}