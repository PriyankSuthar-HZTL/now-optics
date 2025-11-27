import { brandMapping, ListDataProps, SingleOrderData, smsMapping } from "./patientCommunication.types";

export interface EasyReorderPayload {
  SubscriptionStatusId: number;
  AutomaticCancelledReasonId: number | null;
  OtherTypeId: number | null;
  isReminder: boolean;
  isSendSms: boolean;
  isSendEmail: boolean;
  companyCategoryIds: number[];
  storeIds: number[];
  marketingDmaIds: number[];
  stateIds: number[];
  smsContent: string;
  smsContentVariables: number[];
  brandMappings: brandMapping[];
  SmsBrandMapping: smsMapping[];
  Id?: number;
}

export interface DropDownListDTO {
  otherType: ListDataProps[];
  subscriptionStatus: ListDataProps[];
  AutomaticCancelledReason: ListDataProps[];
}

export interface EasyReorderDataDTO {
  otherType: SingleOrderData;
  subscriptionStatus: SingleOrderData;
  AutomaticCancelledReason: SingleOrderData;
  company: ListDataProps[];
  brand: ListDataProps[];
  dma: ListDataProps[];
  state: ListDataProps[];
  store: ListDataProps[];
}
