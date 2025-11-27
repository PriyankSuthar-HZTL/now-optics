import { AddPayInformationArrayDTO, FormDTO } from "./PayInformation.types";
import { CommonDropdownDTO } from "./userSetup.types";
import {
  AutocompleteInputChangeReason,
} from "@mui/material";
import { SyntheticEvent } from "react";

export interface GetQueryParamsType {
  email?: string;
  filters?: string;
  pageNumber?: number;
  pageSize?: number;
  sortDescending?: boolean;
  sortField?: string;
}
export interface SelectOption {
  Id: number;
  Code: string;
  Description: string;
}
export type Order = "asc" | "desc";
export interface TableColumn {
  id: string;
  label: string;
  sorting: boolean;
  minWidth?: number;
  align?: "right" | "center" | "left";
}
export interface TableRow {
  [key: string]: any;
}

export interface BasicTableProps {
  columns: TableColumn[];
  rows: TableRow[];
  showTableAction: boolean;
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  rowsPerPage: number;
  setRowsPerPage: (rowsPerPage: number) => void;
  dataCount: number;
  handleRequestSort: (
    event: React.MouseEvent<unknown>,
    property: string
  ) => void;
  action: string;
  actionOnEdit?(Id: number): void;
  actionOnDelete?(Id: number): void;
  orderBy?: string | null;
  order?: string | null;
}

export interface AddUserTabPanelProps {
  payinformationArray: AddPayInformationArrayDTO[];
  setPayinformationArray: React.Dispatch<
    React.SetStateAction<AddPayInformationArrayDTO[]>
  >;
  setTabStatus: React.Dispatch<React.SetStateAction<number>>;
  getAddUpdateStatus: string;
  doctorId: number;
}

export interface AutocompleteCompProps {
  loading: boolean;
  storeInputValue: string;
  store: CommonDropdownDTO | null;
  gridSize: number;
  handleChangeMultiselectDropDown(
    newValue: CommonDropdownDTO,
    keyName: string
  ): void;
  handleStoreInputChange(
    _event: SyntheticEvent<Element, Event>,
    value: string,
    _reason: AutocompleteInputChangeReason
  ): void;
  options: CommonDropdownDTO[];
  hasError: boolean;
  setStore: React.Dispatch<React.SetStateAction<CommonDropdownDTO | null>>;
}

export interface inputFormFields {
  label: string;
  id: string;
  name: string;
  placeholder: string;
  type: string;
}

export interface AddBrandModalProps {
  handleClose: () => void;
  fetchData?: () => void;
  Id: number;
}

export interface BrandFormProps {
  description: FormDTO;
  code: FormDTO;
  logoPath: FormDTO;
  smallLogoPath: FormDTO;
  email: FormDTO;
  websiteUrl: FormDTO;
  facebookUrl: FormDTO;
  instagramUrl: FormDTO;
  youtubeUrl: FormDTO;
  receiptHeaderUrl: FormDTO;
  receiptFooterUrl: FormDTO;
  emailUsername: FormDTO;
}

export interface BrandPayload {
  Code: string;
  Description: string;
  LogoPath: string;
  SmallLogoPath: string;
  EmailId: string;
  EmailUsername: string;
  receiptHeader: string;
  receiptFooter: string;
  webSiteUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
}

export interface BrandFormResponse {
  Id: number;
  Code: string;
  Description: string;
  LogoPath: string;
  SmallLogoPath: string;
  EmailId: string;
  EmailUsername: string;
  ReceiptHeader: string;
  ReceiptFooter: string;
  WebSiteUrl: string;
  FacebookUrl: string;
  InstagramUrl: string;
  YoutubeUrl: string;
}

