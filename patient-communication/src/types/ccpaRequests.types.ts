import { SelectChangeEvent } from "@mui/material";

export type BaseApiResponse<T> = {
  Error: {
    Description: string;
    Code: string;
    Message: string;
    ResolvingHelpText: string;
  } | null;
  Result: T;
  SuccessMessage: string;
};

export type ErrorResponseType = {
  status: number;
  data: BaseApiResponse<null>;
};

export type GenericErrorResponseType<T> = {
  status: number;
  data: BaseApiResponse<T>;
};

export type GetCCPADataRequest = {};

export type GetCCPADataResult = {
  Results: {
    Id: number;
    FirstName: string;
    LastName: string;
    Telephone: string;
    DateOfBirth: string;
    Email: string;
    SendCopy: boolean;
    DeleteCopy: boolean;
    Website: string;
    PatientId?: number;
    StatusId: number;
    DateOfRequest: string;
    CcpaStatus: string;
    PromotionalCommunication: boolean;
  }[];
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  RowCount: number;
};

export type GetCCPADataSortFields = keyof GetCCPADataResult["Results"][0];

export type GetCCPADataResponse = BaseApiResponse<GetCCPADataResult>;

export type GetGridQueryFields<SortFields> = {
  pageSize: number;
  sortDescending: boolean;
  sortField: SortFields;
  pageNumber: number;
  filters: string;
};

export type SelectOptions = {
  value: string | number;
  label: string | number;
};

export type SelectInputProps = {
  id: string;
  className?: string;
  placeholder?: string;
  disabled?: boolean;
  options: SelectOptions[];
  value: string | number | undefined;
  onChange?: (event: SelectChangeEvent<string | number>) => void;
  readOnly?: boolean;
  fullWidth?: boolean;
  displayEmpty?: boolean;
  renderValue?: (selected: string | number) => React.ReactNode;
};

export type GetCCPAStatusResult = {
  Id: number;
  Code: string;
  Description: string;
};

export type GetCCPAStatusResponse = BaseApiResponse<GetCCPAStatusResult[]>;

export type UpdateCCPAStatusRequest = {
  CcpaId: number;
  StatusId: number;
  Note?: string;
};

export type UpdateCCPAStatusResult = {};

export type UpdateCCPAStatusResponse = BaseApiResponse<UpdateCCPAStatusResult>;

export type GetCCPAStatusGridRequest = {};

export type GetCCPAStatusGridResult = {
  Results: {
    Id: number;
    CcpaId: number;
    Status: string;
    Note: string;
    CreatedOn: string;
    ModifiedOn: string;
    UpdatedBy: string;
    PatientId: number | null;
  }[];
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  RowCount: number;
};

export type GetCCPAStatusSortFields = keyof GetCCPAStatusGridResult["Results"][0];


export type GetCCPAStatusGridResponse =
  BaseApiResponse<GetCCPAStatusGridResult>;

export type AddNoteRequest = {
  CcpaId: number;
  Note: string;
};

export type AddNoteResult = {};

export type AddNoteResponse = BaseApiResponse<AddNoteResult>;
