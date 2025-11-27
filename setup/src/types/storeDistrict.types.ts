import { FormDTO } from "./PayInformation.types";

export interface StoreDistrictMockDTO {
  Id: number;
  DistrictNumber: string;
  Description: string;
}

export interface StoreDistrictData {
  districtNumber: string;
  description: string;
}

export interface AddNewStoreDistrictFormDTO {
  description: FormDTO,
  districtNumber: FormDTO
}