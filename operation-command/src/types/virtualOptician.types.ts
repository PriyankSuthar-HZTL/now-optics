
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
  usedInComp: UsedInComponent;
  modalHeading: string;
  orderId: number;
}

export interface RxInfoViewDetailsDTO {
  handleClose: () => void;
  orderId: number;
}

export interface VerificationFormDTO {
  RightSegHt: number;
  LeftSegHt: number;
  RightMonoPd: number;
  LeftMonoPd: number;
  Notes: string;
  DispensedNotes: string;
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
  VerifiedBy: string;
  ApprovedBy: string;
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
  FileContent?: string;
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
  OrderId: string;
}

export interface RxInfoResponseDTO {
  Error?: ErrorDTO;
  Result: RxInfoDataDTO;
  SuccessMessage: string;
}
export interface RxInfoDataDTO {
  RequestedRx: RxEyeDTO[];
  LabRx: RxEyeDTO[];
}
export interface RxEyeDTO {
  Eye: "Left" | "Right" | string;
  EyeId: number;
  Sphere: number;
  Cylinder: any;
  Axis: any;
  Add: any;
  Pin: any;
  Pout: any;
  Pup: any;
  Pdown: any;
  MonoPd: any;
}

export interface ParsedRxDataDTO {
  RequestedRx: ParsedRxDTO | null;
  LabRx: ParsedRxDTO | null;
}

export interface ParsedRxDTO {
  leftEye: RxEyeDTO | null;
  rightEye: RxEyeDTO | null;
}
