import { Dayjs } from "dayjs";

export interface WarrantyOrderStep3TableDataResultDTO {
  CreationDate: string | null;
  ExpirationDate: string | null;
  RXType: string | null;
  SourceType: string | null;
}

export type SelectOption = {
  Id: number;
  Code: string;
  Description: string;
};

export type warrantyOrderDTO = {
  productSelectionStep2?: productSelectionStep2DTO;
  selectPerceptions?: SelectPerceptionsDTO;
};

export type productSelectionStep2DTO = {
  barcode: {
    value: string | null | number;
    error: boolean;
    errorMessage: string;
    valueObject: null | any;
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
  selectedOptions: {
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
  warrantyDetails: {
    id: string | number;
    code: string;
    description: string;
    frameWarrantyClick: boolean;
    lensWarrantyClick: boolean;
    frameAndLensWarrantyClick: boolean;
  };
  continueWithOriginalPackage: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
};
export type SelectPerceptionsDTO = {
  value: string | null;
  error: boolean;
  errorMessage: string;
  valueObject: any;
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
}

export interface WarrantyState {
  frameWarrantyClick: boolean;
  lensWarrantyClick: boolean;
  frameAndLensWarrantyClick: boolean;
  id: number;
  code: string;
}

interface FrameDetails {
  ProductName: string;
  ProductPrice: number | null;
  VariantNumber: string;
}

export interface ProductDataState {
  FrameDetail: FrameDetails;
}

export interface FrameTableDTO {
  ProductName: string | null;
  Price: number;
  ListPrice: number;
}
