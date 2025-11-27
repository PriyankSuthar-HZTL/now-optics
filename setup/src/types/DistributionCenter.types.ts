import { TableHeaderOptions } from "./BaseInput.types";

export interface Distribution {
  Id: number;
  DistributionNumber: string;
  Name: string;
  IsCorporate: boolean;
  AddressId: number;
  InnovationsUrl: string;
  LabId: number;
  D365siteId: number | null;
  LensSelectionRank: number | null;
  StockSelectionRank: number | null;
  InnovationLabNumber: string;
  InventoryTypeId: number | null;
  Email: string | null;
  PhoneNumber: string | null;
  CountryId: number | null;
  CanShipToPatient: boolean;
  LabNumber: number | null;
}

export interface DistributionCenterGridResponse {
  Results: Distribution[];
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  RowCount: number;
}

export type DistributionTableProp = {
  data: Distribution[];
  handleSort: (param: string) => void;
  handleDeleteDC: (data: Distribution) => void;
  deletedDC: boolean;
  selectedDeletedDC: Distribution | null;
  activateDeletedDC: (data: Distribution) => void;
  setSelectedDeletedDC: (data: Distribution | null) => void;
  openEditDC: (data: Distribution) => void;
  handleFilterClick: (
    event: React.MouseEvent<HTMLElement>,
    header: TableHeaderOptions,
    index: number
  ) => void;
  shouldEditBasicDetails: boolean;
  shouldEditLabDetails: boolean;
  shouldDeleteDC: boolean;
  shouldActivateDC: boolean;
  order: "asc" | "desc";
  orderBy: string | null;
};

export interface LabType {
  Id: number;
  Code: string;
  Description: string;
}

export interface CountryCode {
  IsdCode: string;
  Id: number;
  Code: string;
  Description: string;
}

export interface InventoryType {
  Id: number;
  Code: string;
  Description: string;
}

export interface LabForm {
  Id?: number;
  LabTypeId: number | null;
  CanShipToPatient: boolean;
  InnovationUrl: string;
  Rxifolder: string;
  IsOperational: boolean;
  CanAcceptSafetyJob: boolean;
}

export interface LabData {
  DistributionCenterId: number;
  Id: number;
  LabTypeId: number;
  CanShipToPatient: true;
  InnovationUrl: string;
  Rxifolder: string;
  IsOperational: boolean;
  CanAcceptSafetyJob: boolean;
}

export interface Address {
  CountryCode: string;
  AddressLine1: string;
  AddressLine2: string;
  AddressLine3: string;
  ZipCode: string;
  Country: string;
  State: string;
  City: string;
  County: string;
  CountryId?: number;
  StateId?: number;
}

export interface BasicDetailsForm {
  DistributionNumber: string;
  Name: string;
  LensSelectionRank: string;
  StockSelectionRank: string;
  InnovationLabNumber: string;
  InventoryTypeId: number | null;
  Address: Address;
  Email: string;
  PhoneNumber: string;
}

export interface BasicDetailsData {
  DistributionNumber: string;
  Name: string;
  IsCorporate: boolean;
  AddressId: number;
  InnovationsUrl: string;
  LabId: number;
  D365siteId: string;
  Address: Address;
  LensSelectionRank: string;
  StockSelectionRank: string;
  InnovationLabNumber: string;
  InventoryTypeId: number;
  Email: string;
  PhoneNumber: string;
  CountryId: string;
  id: number;
}

export interface DistributionForm {
  DistributionNumber: string;
  Name: string;
  LensSelectionRank: number | null;
  StockSelectionRank: number | null;
  InnovationLabNumber: string;
  InventoryTypeId: number | null;
  Address: Address;
  Email: string;
  PhoneNumber: string;
  Lab: LabForm;
  CanSupportEcomInventory: boolean;
  IsMountingAtStoreAllowed: boolean;
  HoyaCustomerNumber: string;
}

export interface PostalCodeResponse {
  CountyId: number;
  CountyName: string;
  StateId: number;
  StateName: string;
  CountryId: number;
  CountryName: string;
  AddressCityZip: {
    CitiesIdList: number[];
    CitiesNameList: string[];
    ZipIdList: number[];
  };
}

export interface DistributionModel {
  handleCloseModal: (reload?: boolean) => void;
  editMode: boolean;
  editData: EditDCModalData | null;
  id?: number;
  labId?: number;
  shouldEditBasicDetails: boolean;
  shouldEditLabDetails: boolean;
}

export interface DistributionDetailResponse {
  DistributionNumber: string;
  Name: string;
  IsCorporate: boolean;
  AddressId: number;
  InnovationsUrl: string;
  LabId: number;
  D365siteId: string;
  Lab: LabData;
  Address: Address;
  LensSelectionRank: number | null;
  StockSelectionRank: number | null;
  InnovationLabNumber: string;
  InventoryTypeId: number;
  Email: string;
  PhoneNumber: string;
  CountryId: string;
}

export interface EditDCModalData {
  id: number;
  labId: number;
  formData: DistributionForm;
}
