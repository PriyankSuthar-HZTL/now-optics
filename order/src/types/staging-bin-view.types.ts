export interface Order {
  StagingBinId: number;
  OrderNumber: string;
  ColorCode: string;
  TrayNumber: number;
  Remarks: string;
  binName?: string;
}

interface Bin {
  BinName: string;
  BinAlphabet: string;
  BinNumber: number;
  BinAlphabetId: number;
  Orders: Order[];
}

export interface StagingBinViewPayload {
  TrayNumber: number[] | [] | string[];
  OrderNumber: number[] | [] | string[];
  Remarks?: string;
}

interface Categories {
  [key: string]: string;
}
export interface BinTrayNumbers {
  [key: string]: Order[];
}

export interface Result {
  Alphabets: string[];
  Numbers: number[];
  Categories: Categories;
  CdcStagingBinOrderCapacity: number;
  CdcStagingBinRowCapacityPerAlphabet: number;
  Bins: Bin[];
}

export interface ListDataProps {
  Id: number;
  Code: string;
  Description: string;
  value?: string;
  templateValue?: string;
  error?: string;
  templateError?: string;
}

export interface SelectOption {
  Id: number;
  Code: string;
  Description: string;
}

export interface MultiSelectProps {
  label: string | React.ReactNode;
  list: ListDataProps[];
  value: ListDataProps[];
  changeHandler(newValue: ListDataProps[], keyName: string): void;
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
  open?: boolean;
  isTextValueDisabled?: boolean;
}
export interface orderResponse {
  Bin: string;
  IsSuccess: boolean;
  Message: string;
  OrderNumber: string;
  TrayNumber: number;
}

export interface Message {
  id: string;
  message: string;
  open: boolean;
}
