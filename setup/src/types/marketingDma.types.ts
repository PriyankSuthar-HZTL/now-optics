import { FormDTO } from "./PayInformation.types";

export interface MarketingDmaMockDTO {
  Id: number;
  Code: string;
  Description: string;
}

export interface MarketingDmaData {
  Code: string;
  Description: string;
}

export interface AddNewMarketingDmaFormDTO {
  description: FormDTO,
  code: FormDTO
}