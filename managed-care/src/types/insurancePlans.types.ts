import { SelectOption } from "./common.types";

export interface InsurancePlansTableHeaderDTO {
  label: string;
  sorting: boolean;
  dataKey: string;
  type: string;
  isFilter: boolean;
}

export interface InsurancePlanDataDTO {
  Id: number;
  Description: string;
  Code: string;
  InsuranceCarrier: string;
  IsDiscounted: boolean;
  MemberIdMask: string;
  GroupIdMask: string;
  PreAuthorization: boolean;
  IsExamAuthorizationRequired: boolean;
  IsMaterialAuthorizationRequired: boolean;
  IsGroupIdMandatory: boolean;
  IsEmployerNameMandatory: boolean;
  IsWebExport: boolean;
  WebName: string;
}

export interface AddNewPlansFormDTO {
  description: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  code: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  webName: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  imageUrl: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  isStantonAccess: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  isWebExport: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  allowMoreThanOnePair: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  isDiscounted: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  isGroupIdMandatory: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  IsBillingAddressRequired: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  isMemberIdMandatory: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  isExamAuthorizationRequired: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  isMaterialAuthorizationRequired: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  isEmployerNameMandatory: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  memberIdMinLength: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  memberIdMaxLength: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  memberIdMask: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  groupIdMinLength: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  groupIdMaxLength: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  preAuthorizationNumberMask: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  preAuthorizationNumberMinLength: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  preAuthorizationNumberMaxLength: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  groupIdMask: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  isReferringPhysicianNameMandatory: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  isReferringPhysicianNpiMandatory: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  isAdvancedBeneficiaryNoticeMandatory: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  isSurgeryDateMandatory: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  companyCategoryIds: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  storeIds: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  taxEntityIds: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  dmaIds: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  planPatientResponsibility: {
    id: {
      value: number;
    };
    isNew: {
      value: boolean;
    };
    productTypeId: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    discountTypeId: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    discountValue: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    productGroupId: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    masterProductId: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
  }[];
}

export interface InsurancePlanData {
  id: number;
  description: string;
  code: string;
  webName: string;
  isWebExport: boolean;
  isExamAuthorizationRequired: boolean;
  isMaterialAuthorizationRequired: boolean;
  insuranceCarrierId: number;
  allowMoreThanOnePair: boolean;
  isDiscounted: boolean;
  isGroupIdMandatory: boolean;
  isMemberIdMandatory: boolean;
  IsBillingAddressRequired: boolean;
  isEmployerNameMandatory: boolean;
  memberIdMinLength: number | null;
  memberIdMaxLength: number | null;
  memberIdMask: string | null;
  groupIdMinLength: number | null;
  groupIdMaxLength: number | null;
  preAuthorizationNumberMask: string | null;
  preAuthorizationNumberMinLength: number | null;
  preAuthorizationNumberMaxLength: number | null;
  groupIdMask: string | null;
  isReferringPhysicianNameMandatory: boolean;
  isReferringPhysicianNpiMandatory: boolean;
  isAdvancedBeneficiaryNoticeMandatory: boolean;
  isSurgeryDateMandatory: boolean;
  companyCategoryIds: number[];
  storeIds: number[];
  taxEntityIds: number[];
  dmaIds: number[];
  PlanPatientResponsibilities: PlanPatientRespPayloadDTO[];
  isStantonAccess: boolean;
  imageUrl: string | null;
}

export interface AddNewPlanFormSelectOption {
  value: string;
  label: string;
}

export interface AddNewPlanFormSelectOptionData {
  INSURANCE_CARRIER: AddNewPlanFormSelectOption[];
  COMPANY_CATEGORY: AddNewPlanFormSelectOption[];
  STORE_GROUP: AddNewPlanFormSelectOption[];
  STORE: AddNewPlanFormSelectOption[];
  TAX_ENTITY: AddNewPlanFormSelectOption[];
}

export interface InsurancePlanDetailsDTO {
  Id: number;
  Code: string;
  Description: string;
  WebName: string;
  IsWebExport: boolean;
  AllowMoreThanOnePair: boolean;
  IsDiscounted: boolean;
  IsGroupIdMandatory: boolean;
  IsMemberIdMandatory: boolean;
  IsBillingAddressRequired: boolean;
  IsEmployerNameMandatory: boolean;
  IsExamAuthorizationRequired: boolean;
  IsMaterialAuthorizationRequired: boolean;
  MemberIdMinLength: number | null;
  MemberIdMaxLength: number | null;
  MemberIdMask: string | null;
  GroupIdMinLength: number | null;
  GroupIdMaxLength: number | null;
  GroupIdMask: string | null;
  PreAuthorizationNumberMinLength: number | null;
  PreAuthorizationNumberMaxLength: number | null;
  PreAuthorizationNumberMask: string | null;
  IsReferringPhysicianNameMandatory: boolean;
  IsReferringPhysicianNpiMandatory: boolean;
  IsAdvancedBeneficiaryNoticeMandatory: boolean;
  IsSurgeryDateMandatory: boolean;
  IsVisionCarrier: boolean;
  InsuranceCarrier: {
    Id: number;
    Code: string;
    Description: string;
  };
  InsurancePlanCompanyCategoryAvailabilities: SelectOption[];
  InsurancePlanStoreAvailabilities: SelectOption[];
  InsurancePlanTaxEntityAvailabilities: SelectOption[];
  InsurancePlanDmaAvailabilities: SelectOption[];
  ImageUrl: string | null;
  IsStantonAccess: boolean;
  PlanPatientResponsibilities: PlanPatientResponsibilitiesDTO[];
}

export interface PlanPatientResponsibilitiesDTO {
  Id: number;
  ProductType: SelectOption | null;
  MasterProduct: SelectOption | null;
  ProductGroup: SelectOption | null;
  DiscountType: SelectOption;
  DiscountValue: number | null;
}

export interface PlanPatientRespPayloadDTO {
  Id: number;
  ProductGroupId: number | null;
  MasterProductId: number | null;
  ProductTypeId: number | null;
  DiscountTypeId: number;
  DiscountValue: number;
}
