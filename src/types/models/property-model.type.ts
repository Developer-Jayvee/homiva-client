import { TimestampData } from "../global.type";


export interface PropertyModelData extends TimestampData {
    organization_id: number;
    name : string;
    address: string;
    contact_no: string;
    slot: number;
}