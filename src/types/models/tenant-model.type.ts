import { TimestampData } from "../global.type";
import { UserModelData } from "./user-model.type";


export interface TenantModel<U = UserModelData|null> extends TimestampData {
    id: string;
    unit_id: string;
    user_id: string;
    contract_id: string;
    user: U;
}

