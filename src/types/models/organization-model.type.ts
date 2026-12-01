import { TimestampData } from "../global.type";


export interface OrganizationModelData extends TimestampData {
    id:number;
    user_id:number;
    name:string;
    address:string;
    slug:string;
    contact_no:string;
}