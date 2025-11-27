import { AlertColor } from "@mui/material";
import { MeasurementsDTO } from "./Cart.types";

export interface CustomSelectDTO {
  label?: string;
  items: MenuItemDTO[];
  placeHolder?: string;
  defaultValue?: string;
  clasName?: string;
  type?: string;
  disabled?: boolean;
  labelStyle?: string;
  outerStyle?: string;
  customselectclass?: string;
  custommenuliststyle?: string;
  [x: string]: any;
}

export interface MenuItemDTO {
  name: number | string;
  value: string | number;
}

export interface VOOrdersDTO {
  PatientId: number;
  OrderNumber: number;
  StoreNumber: number;
  OrderType: string;
  OrderStatus: string;
  CreatedOn: string;
}

export type ListItem = {
  id: number;
  value: number;
};

export type UsedInComponent =
  | "MesaurementVer"
  | "PendingDispenseVer"
  | "CompletedVer";

export interface VerificationModalContentDTO {
  handleClose: () => void;
  modalHeading: string;
  patientId: number;
  handleNext: () => void;
  isSingleVision: boolean;
  ifFromCart?: boolean;
  measurements?: MeasurementsDTO;
  isContinueWithOriginalFrame?: boolean;
  parentOrderId?: number;
  getAllMasterProductIds?: () => number[]
  handleDisplaySnackbar?: (message: string, type: AlertColor) => void;
  
}

export interface VerificationFormDTO {
  RightOCHt?: number | string;
  LeftOCHt?: number | string;
  RightSegHt?: number | string;
  LeftSegHt?: number | string;
  RightMonoPd: number | string;
  LeftMonoPd: number | string;
}

export interface ErrorDTO {
  Description: string;
  Code: string;
  Message: string;
  ResolvingHelpText: string;
}

export interface DispensedVoOrdersResponseDTO {
  Error: ErrorDTO;
  Result: Result;
  SuccessMessage: string;
}

export interface Result {
  Results: DispensedVoOrderDTO[];
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  RowCount: number;
}

export interface DispensedVoOrderDTO {
  Id: number;
  PatientId: number;
  OrderNumber: string;
  StoreNumber: string;
  OrderType: string;
  OrderStatus: any;
  VirtualOpticianStatusId: number;
  OrderCreatedOn: string;
  CreatedOn: string;
  CurrentView: number;
  RightSegHt: any;
  LeftSegHt: any;
  RowColor: null;
  NeedsRowColor: false;
}

export interface VOCompletedOrderResponseDTO {
  Error: ErrorDTO;
  Result: VOCompletedOrderResultDTO;
  SuccessMessage: string;
}

export interface VOCompletedOrderResultDTO {
  Results: VOCompletedOrderDTO[];
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  RowCount: number;
}

export interface VOCompletedOrderDTO {
  Id: number;
  PatientId: number;
  OrderNumber: string;
  StoreNumber: string;
  OrderType: string;
  OrderStatus: any;
  VirtualOpticianStatusId: number;
  OrderCreatedOn: string;
  CreatedOn: string;
  CurrentView: number;
  RightSegHt: number;
  LeftSegHt: number;
  RowColor: null;
  NeedsRowColor: false;
}

export interface UpdateVtoFlagResponseDTO {
  Error: any;
  Result: UpdateVtoFlagResultDTO;
  SuccessMessage: string;
}

export interface UpdateVtoFlagResultDTO {
  Description: string;
  Code: string;
  Message: string;
  ResolvingHelpText: string;
}

export interface GetVoOrderDetailsResponseDTO {
  Error: ErrorDTO;
  Result: GetVoOrderDetailsResultDTO;
  SuccessMessage: string;
}

export interface GetVoOrderDetailsResultDTO {
  Id: number;
  TestNotes: string;
  TestNotesDispensed: string;
  RightSegHt: number;
  LeftSegHt: number;
  RightMonoPd: number;
  LeftMonoPd: number;
  AdminVo: boolean;
  ImagesList: ImagesListDTO[];
}

export interface ImagesListDTO {
  Id: number;
  Category: string;
  SubCategory: string;
  CategoryId: number;
  SubCategoryId: number;
  Remark: string;
  BlobFile: BlobFileDTO;
  OrderGroupId: any;
  OrderCartGroupId: any;
}

export interface BlobFileDTO {
  FileContents: string;
  ContentType: string;
  FileDownloadName: string;
  LastModified: any;
  EntityTag: any;
  EnableRangeProcessing: boolean;
}

export interface UpdateMeasurementBodyDTO {
  Id: number;
  TestNotes: string;
  TestNotesDispensed?: string;
  RightSegHt: number;
  LeftSegHt: number;
  RightMonoPd: number;
  LeftMonoPd: number;
  AdminVo: boolean;
}

export interface UpdateMeasurementsResponseDTO {
  Error: ErrorDTO;
  Result: UpdateMeasurementsResultDTO;
  SuccessMessage: string;
}

export interface UpdateMeasurementsResultDTO {
  Id: number;
  TestNotes: string;
  TestNotesDispensed: string;
  RightSegHt: number;
  LeftSegHt: number;
  RightMonoPd: number;
  LeftMonoPd: number;
  AdminVo: boolean;
  ImagesList: any[];
}

export interface MeasurementVerficationTableDataDTO {
  Error: ErrorDTO;
  Result: MeasurementVerficationResultDTO;
  SuccessMessage: string;
}

export interface MeasurementVerficationResultDTO {
  Results: MeasurementVerficationOrderDTO[];
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  RowCount: number;
}

export interface MeasurementVerficationOrderDTO {
  Id: number;
  PatientId: number;
  OrderNumber: string;
  StoreNumber: string;
  OrderType: string;
  OrderStatus?: string;
  VirtualOpticianStatusId: number;
  OrderCreatedOn: string;
  CreatedOn: string;
  CurrentView: number;
  RightSegHt?: number;
  LeftSegHt?: number;
  RowColor: null;
  NeedsRowColor: false;
}

export interface PaperCapturePayload {
  SubCategoryCode: string;
  Remark: string;
  SmbFile: string;
  StoreId: string;
  CartId: any;
  OrderId: string | null;
}

export interface ValidateMeasurementPayload {
  leftSegHt: number;
  rightSegHt: number;
  selectedMasterProductIdsCsv: string;
  selectedProductVariantIdsCsv: string;
  pofFrameVariantId: string | null;
  pofVerticalLensHeight: string | null;
  isContinueWithOriginalFrame: boolean;
  parentOrderId: number | null;
}
