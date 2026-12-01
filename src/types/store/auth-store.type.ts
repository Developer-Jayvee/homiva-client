import { TimestampData } from "../global.type";
import { OrganizationModelData } from "../models/organization-model.type";
import { UserModelData } from "../models/user-model.type";


export interface AuthState {
    user: UserStoreData | null;
    setUser: (user: UserStoreData) => void;
    clearUser: () => void;
}

export type UserStoreData = UserModelData;

export type OrganizationStoreData = OrganizationModelData;