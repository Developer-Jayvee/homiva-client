import { TimestampData } from "../global.type";


export interface UserModelData<O = any> extends TimestampData {
    id: number;
    first_name: string;
    last_name: string;
    address: string;
    contact_no: string;
    email: string;
    email_verified_at ?: string;
    user_type: string;
    organization: O;
}