import { TimestampData } from "../global.type";
import { PropertyModelData } from "./property-model.type";


export interface OrganizationModelData<P = PropertyModelData|null> extends TimestampData {
    id:number;
    user_id:number;
    name:string;
    address:string;
    slug:string;
    contact_no:string;
    property: P;
}