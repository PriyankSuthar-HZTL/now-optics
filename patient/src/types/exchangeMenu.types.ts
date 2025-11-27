import { Dayjs } from "dayjs";
export interface RemakeExchangeStep2TableDataResultDTO {
  Code: string | null;
  Description: string | null;
  Color: string | null;
  FrameType: string | null;
  Material: string | null;
  RetailPrice: string | null;
  FinalPrice: string | null;
}

export interface RemakeExchangeStep3TableDataResultDTO {
  CreationDate: string | null;
  ExpirationDate: string | null;
  RXType: string | null;
  SourceType: string | null;
}

export type addPOFFormDTO = {
  frameName: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  eyeSize: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  mount: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  temple: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  color: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  bridge: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  holdPOF: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  verticalLensHeight: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  id?: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
};

export type SelectOption = {
  Id: number;
  Code: string;
  Description: string;
};

export type remakeReasonDTO = {
  Code: string | null;
  Description: string | null;
  RemakeReasonCategoryId: number;
  RemakeReasonId: number;
  RemakeTypeId: number;
};

export type remakeExchangeTypeStep1DTO = {
  remakeType: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  remakeReason: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
};
export type remakeExchangeDTO = {
  remakeExchangeTypeStep1?: remakeExchangeTypeStep1DTO;
  productSelectionStep2?: productSelectionStep2DTO;
  selectPerceptions?: SelectPerceptionsDTO;
};

export type productSelectionStep2DTO = {
  barcode: {
    value: string | null | number;
    error: boolean;
    errorMessage: string;
    valueObject: any;
  };
  searchProduct: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  purchaseOriginalFrame: {
    value: boolean;
    error: boolean;
    errorMessage: string;
    valueObject?: any;
  };
  continueWithOriginalFrame: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  addPOF: {
    value: string | null;
    error: boolean;
    errorMessage: string;
    valueObject: null | any;
    isSearchPOF: boolean;
  };
};
export type SelectPerceptionsDTO = {
  value: boolean | number | null;
  error: boolean;
  errorMessage: string;
  valueObject: null | any;
};

export interface ListDataProps {
  Id: number;
  Code: string;
  Description: string;
  value?: string;
  templateValue?: string;
  error?: string;
  templateError?: string;
  Color?: string;
  ProductName?: string;
  ProductTypeId?: number;
  VariantNumber?: number;
}

export interface SingleSelectProps {
  label?: string | React.ReactNode;
  list: ListDataProps[];
  value: ListDataProps;
  changeHandler(newValue: ListDataProps, keyName: string): void;
  keyName: string;
  required?: boolean;
  disabled?: boolean;
  placeHolderText?: string;
  onChange?: React.Dispatch<React.SetStateAction<string>>;
  err?: {
    error?: boolean;
    errorMessage?: string;
  };
  loading?: boolean;
}

export interface PrecriptionDataDTO {
  CanBeEdited: boolean;
  Date: Dayjs | null;
  ExpirationDate: string;
  Id: number;
  PatientPaperCaptureId: number;
  RxType: string;
  SourceType: string;
  IsSpectacleRx: boolean;
}
export type Order = "asc" | "desc" | null;

export interface ProductSelectionStep2TableDataResultDTO {
  Bridge: number;
  EffectiveDiameter: number;
  EyeSize: number;
  Id: number;
  ItemNumber: string | null;
  ManufacturerColor: string | null;
  MasterProductId: number;
  OrderDate: Dayjs | null;
  OrderNumber: string | null;
  ProductName: string | null;
  ProductVariantId: number;
  Temple: number;
  VariantNumber: string | null;
  VerticalLensHeight: number;
}
export interface FrameTableDTO {
  ProductName: string | null;
  Price: number;
  ListPrice: number;
}
export interface UpHoldTableDataResultDTO {
  OrderNumber: string | null;
  OrderDate: Dayjs | null;
  PatientID: string | null;
  PatientName: string | null;
  Type: string | null;
  FrameInfo: string | null;
  HoldDate: Dayjs | null;
}

export interface SearchProductDTO {
  Color?: string;
  ListPrice?: number;
  Price?: number;
  ProductName?: string;
  ProductType: string;
  MasterProductId?: string;
  VariantId?: string;
  VariantNumber?: string;
}
