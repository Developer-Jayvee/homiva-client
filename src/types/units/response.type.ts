import { UnitDetailsModelData, UnitModelData } from "../models/unit-model.type";
import { UnitLookupData } from "./unit-lookup.type";


export type UnitCollectionResponseData = ResponseFormData<Array<UnitModelData>>;
export type UnitResponseData = ResponseFormData<UnitModelData>;
export type UnitLookupResponseData = ResponseFormData<Array<UnitLookupData>>;