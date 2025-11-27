import { SelectChangeEvent } from "@mui/material/Select";

export interface TableHeaderDTO {
  id: string;
  name: string;
  isSort: boolean;
  isFilter: boolean;
  type: string;
  width: number;
}

export interface CountyTypesDTO {
  Id: number;
  StateId: number;
  Name: string;
  StateName: string;
  CountryName: string;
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

export interface DropdownProps {
  label?: string;
  value?: string;
  showLabel: boolean;
  list: SelectOption[];
  handleChange(event: SelectChangeEvent<string>): void;
  width?: string;
  firstItem?: string;
  selectedData: (data: SelectOption) => void;
  error?: boolean;
  isRequired?: boolean;
}

export interface SelectOption {
  Id: number;
  Code: string;
  Description: string;
}
export interface AddNewCountyDTO {
  StateId: number;
  Name: string;
  countryId: number;
}

export interface countyModalDTO {
  name: string;
  country: string;
  state: string;
}

export interface updateCountyDTO {
  stateId: number;
  name: string;
  id: number;
  countryId: number;
}

export interface CityGridDTO {
  Id: number;
  CountyId: number;
  Name: string;
  CountryId: number;
  StateId: number;
  Country: string;
  State: string;
  County: string;
}

export interface CityGridAPI {
  data: {
    Result: {
      Results: CityGridDTO[];
      CurrentPage: number;
      PageCount: number;
      PageSize: number;
      RowCount: number;
    };
  };
}

export interface ZipGridDTO {
  Id: number;
  CityId: number;
  PostalCode: string;
  PostalTypeId: number;
  TimezoneId: number;
  CityName: string;
  CountyName: string;
  StateName: string;
  CountryName: string;
  postalType?: string;
  timezone?: string;
  Timezone: string;
}
export interface AddNewCityDTO {
  name: string;
  countyId: number;
}

export interface UpdateCityDTO {
  id: string;
  name: string;
  countyId: number;
}

export interface DropdownDTO {
  Id: number;
  Code: string;
  Description: string;
}

export interface ZipAddAndEditFromDataDTO {
  id: number;
  cityId: number;
  postalCode: string;
  postalTypeId: number;
  timezoneId: number;
}

export interface AddNewZipModalDTO {
  handleCloseModal: (reload: boolean) => void;
  formData: ZipGridDTO;
  editMode: boolean;
  postalTypesList: SelectOption[];
  timezoneTypesList: SelectOption[];
}

export interface UpdateZipDTO {
  id: number;
  cityId: number;
  postalCode: string;
  postalTypeId: number;
  timezoneId: number;
}
export interface MasterLookupDTO {
  Id: number;
  MasterLookupTypeId: number;
  Code: string;
  Description: string;
  SequenceNumber: number;
  MasterLookUpType: string;
  IsEditableFromUI: boolean;
}

export interface MasterLookupAPI {
  data: {
    Result: {
      Results: MasterLookupDTO[];
      CurrentPage: number;
      PageCount: number;
      PageSize: number;
      RowCount: number;
    };
  };
}

export interface AddMasterLookupDTO {
  MasterLookupTypeId: number;
  Code: string;
  Description: string;
}

export interface EditMasterLookupDTO {
  id: number;
  MasterLookupTypeId: number;
  Code: string;
  Description: string;
}

export interface AddNewZipDTO {
  CityId: number;
  PostalCode: string;
  PostalTypeId: number;
  TimezoneId: number;
}

export interface RelationshipTypeGridDTO {
  data: {
    Result: {
      Results: RelationshipTypeDTO[];
      CurrentPage: number;
      PageCount: number;
      PageSize: number;
      RowCount: number;
    };
  };
}

export interface RelationshipTypeDTO {
  Id: number;
  Name: string;
  ReverseRelationship: string;
}

export interface AddRelationshipTypeDTO {
  Name: string;
  ReverseRelationship: string;
}

export interface ConfigurationGridDTO {
  Id: number;
  ConfigType: string;
  ConfigCode: string;
  ConfigText: string;
  ConfigValue: string;
  IsEditableFromUi: boolean;
}

export interface MessageDTO {
  Id: number;
  Module: number;
  SubModule: string;
  Code: string;
  Description: string;
  ErrorCode: string;
  Message: string;
  ErrorResolvingHelpText: number;
}

export interface MessageFormDTO {
  id: number;
  module: string;
  subModule: string;
  code: string;
  description: string;
  message: string;
  errorResolvingHelpText: string;
}

export interface EditConfigModalDTO {
  handleCloseModal: (reload: boolean) => void;
  id: number;
}

export interface UpdateConfigDTO {
  Id: number;
  ConfigValue: string;
}

export interface ConfigurationFormDTO {
  configType: string;
  configCode: string;
  configText: string;
  configValue: string;
}

export interface PatientNoteCategoryDTO {
  Id: number;
  Name: string;
  SetAlert: boolean;
  AutoArchiveAfterOrder: boolean;
  ArchiveAutomatically: boolean;
  CreatedAutomatically: boolean;
  ArchiveManually: boolean;
  AutoArchiveAfterOrderDispensed: boolean;
}

export interface PatientNoteCategoryFormDTO {
  id: number;
  name: string;
  setAlert: boolean;
  autoArchiveAfterOrder: boolean;
  archiveAutomatically: boolean;
  createdAutomatically: boolean;
  archiveManually: boolean;
  autoArchiveAfterOrderDispensed: boolean;
}

export interface PaperCaptureSubcategoryDTO {
  Id: number;
  PaperCategoryName: string;
  Name: string;
  IsPhotoId: boolean;
  IsInsuranceVerification: boolean;
  IsAdvancedBeneficiaryNotice: boolean;
  PaperCaptureCategoryId: number;
}

export interface AddNewPaperCaptureSubcategoryDTOModalDTO {
  handleCloseModal: (reload: boolean) => void;
  formData: PaperCaptureSubcategoryDTO;
  editMode: boolean;
}

export interface AddNewPaperCaptureSubcategoryDTO {
  name: string;
  isPhotoId: boolean;
  isInsuranceVerification: boolean;
  isAdvancedBeneficiaryNotice: boolean;
  paperCaptureCategoryId: string | number;
}

export interface UpdatePaperCaptureSubcategoryDTO {
  PaperCategoryName: string;
  Name: string;
  IsPhotoId: boolean;
  IsInsuranceVerification: boolean;
  IsAdvancedBeneficiaryNotice: boolean;
  PaperCaptureCategoryId: number;
}

export interface TaxEntityDTO {
  Id: number;
  Code: string;
  Name: string;
  Ein: string;
  NpiNumber: string;
}

export interface TaxEntityFormDTO {
  taxEntity: {
    id: number;
    code: string;
    name: string;
    ein: string;
    npiNumber: string;
  };
  address: {
    id: number;
    addressLine1: string;
    addressLine2: string;
    addressLine3: string;
    zipCode: string;
  };
}

export interface CompanyTypeTableDataResultDTO {
  Id: number;
  Code: string;
  Description: string;
  StatusHotLineReceipt: string;
  ReceiptMessage: string;
  RemoteEdgeLimit: number;
  CanTraceFrame: boolean;
  CanAcceptJob: boolean;
  CanOnlyAcceptFinishLens: boolean;
  CanAcceptNonFinishLensWithArc: boolean;
  MaximumPartialRefundPercentage: number;
  LensReplenishmentMinCost: number;
  LensReplenishmentMinQuantity: number;
  NumberOfStoreExamRooms: number;
  TimeSlotIntervalInMinutes: number;
  ApptOpeningThresholdTimeInMinutes: number;
  ApptClosingThresholdTimeInMinutes: number;
  DefaultSoreExamRoomTypeId: 21;
  DefaultSoreExamRoomType: string;
  TimeForLastDoubleBooking: string | null;
}

export interface FormDataCompanyTypeDTO {
  Id: number;
  Code: string;
  Description: string;
  StatusHotLineReceipt?: string;
  ReceiptMessage?: string;
  CanTraceFrame: boolean;
  CanAcceptJob: boolean;
  CanOnlyAcceptFinishLens: boolean;
  CanAcceptNonFinishLensWithArc: boolean;
  RemoteEdgeLimit: number;
  MaximumPartialRefundPercentage: number;
  // Not in Modal UI
  LensReplenishmentMinCost: number | string;
  LensReplenishmentMinQuantity: number | string;
  NumberOfStoreExamRooms: number | string;
  TimeSlotIntervalInMinutes: number | string;
  ApptOpeningThresholdTimeInMinutes: number | string;
  ApptClosingThresholdTimeInMinutes: number | string;
  DefaultSoreExamRoomTypeId: number | string;
  DefaultSoreExamRoomType: string;
  TimeForLastDoubleBooking: string;
}

export interface FailedQueueResultDTO {
  Id: number;
  QueueName: string;
  RequestData: string;
  FailureReason: string;
  CreatedOn: string;
  IsProcessed: boolean;
  ProcessedOn: string;
  ProcessedBy: string;
  ProcessedByName?: string;
}

export interface TrackingInfoDTO {
  Id: number;
  EntityTypeDescription: string;
  EntityId: number;
  TrackingNumber: string;
  IsDelivered: boolean;
  DeliveryDate: string;
  ApproxDeliveryDate: string;
  CreatedOn: string;
}
