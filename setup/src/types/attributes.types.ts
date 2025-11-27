import { Dayjs } from "dayjs";

export interface FormField {
  value: string;
  error: boolean;
  errorMessage: string;
  required?: boolean;
}

export interface DateField {
  value: Dayjs | null;
  error: boolean;
  errorMessage: string;
  required?: boolean;
}

export interface AttributesSectionInitialFormValues {
  [key: string]: FormField | DateField;
  storeTier: FormField;
  region: FormField;
  companyId: FormField;
  companyName: FormField;
  vintage: FormField;
  volume: FormField;
  squareFt: FormField;
  population: FormField;
  realEstateProfile: FormField;
  originalBrand: FormField;
  brandTransitionType: FormField;
  brandTransitionDate: DateField;
  labConversionDate: DateField;
  signageFinalDate: DateField;
  dateOwnershipTransferred: DateField;
  odStatus: FormField;
  ownedLease: FormField;
  leaseExecutionDate: DateField;
  leaseExpirationDate: DateField;
  landlordType: FormField;
  constructionType: FormField;
  labType: FormField;
}

export interface storeAttribute {
  StoreId: number;
  TierId: number;
  RegionId: number;
  CompanyId: number;
  CompanyNameId: number;
  VintageId: number;
  SquareFtId: number;
  RealEstateProfileId: number;
  PopulationId: number;
  BrandTransitionTypeId: number;
  OriginalBrandId: number;
  ODStatusId: number;
  OwnedOrLeasedId: number;
  LeaseExecutionDate: string | null;
  LeaseExpirationDate: string | null;
  LandlordTypeId: number;
  ConstructionTypeId: number;
  BrandTransitionDate: string | null;
  LabConversionDate: string | null;
  SignageFinalDate: string | null;
  DateOwnershipTransferred: string | null;
  LabTypeId: number;
  VolumeId: number;
}
