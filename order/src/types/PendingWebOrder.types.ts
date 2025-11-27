import { Dispatch, SetStateAction } from "react";

export interface PendingWebOrderParamDTO {
  pageNumber?: number;
  pageSize?: number;
  sortDescending?: boolean;
  sortField?: string;
  filters?: string;
  storeId?: string;
  showRejectedOnly?: boolean;
}

export interface PendingWebOrderGridDataDTO {
  Id: number;
  OrderNumber: string;
  PrescriptionId: number;
  CreatedByStoreId: number;
  CreatedForStoreId: number;
  CreatedByStoreNumber: string;
  CreatedForStoreNumber: string;
  PatientId: number;
  PatientName: string;
  TotalAmountPaid: number;
  CreatedOn: string;
  OrderGroupId: number;
  OnlineRxStatusCode: string;
}

export interface contactHelpTexts {
  sphereHelpText: string;
  cylinderHelpText: string;
  addHelpText: string;
  axisHelpText: string;
  baseCurveHelpText: string;
  diameterHelpText: string;
  brandHelpText: string;
}

export interface rxBrandDataDTO {
  MasterProductId: number;
  ItemNumber: string;
  BrandId: number;
  BrandCode: string;
  BrandName: string;
  ImageUrl: string;
  IsActive: boolean;
  Sphere: number[];
  BaseCurve: number[];
  Diameter: number[];
  Axis: number[];
  AddPower: number[];
  Cylinder: number[];
  MonoVisionTypes: string[];
  RxHelpingTexts: {
    ConfigCode: string;
    ConfigValue: string;
  }[];
}
export interface rxHeadersBasedOnBrandDTO {
  leftBrand: rxBrandDataDTO | null;
  rightBrand: rxBrandDataDTO | null;
}

export interface RxApprovalRejectPopupModalContentDTO {
  setModalOpen: Dispatch<SetStateAction<boolean>>;
  selectedOrder: PendingWebOrderGridDataDTO;
  contactFormValues: any;
  contactHelpTexts: contactHelpTexts;
  rxHeadersBasedOnBrand: rxHeadersBasedOnBrandDTO;
  isPdfFile: boolean;
  pdfSrc: string;
  storeId: string | null;
  getPendingWebOrdersGridData: () => void;
  page: number;
  setPage: Dispatch<SetStateAction<number>>;
  pendingWebOrderDataLength: number;
}
