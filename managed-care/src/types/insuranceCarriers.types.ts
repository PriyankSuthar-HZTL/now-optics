export interface AddNewCarrierFormDTO {
  id: {
    value: number;
  };
  code: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  description: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  taxEntityId: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  payerId: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  isGroupIdMandatory: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  isEmployerNameMandatory: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  IsBillingAddressRequired: {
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
  billingCptCodeIdForNewPatient: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  billingCptCodeIdForExistingPatient: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  isVisionCarrier: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  processModeId: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  address: {
    id: {
      value: number;
    };
    addressLine1: {
      value: string;
      error: boolean;
      errorMessage: string;
    };
    addressLine2: {
      value: string;
      error: boolean;
      errorMessage: string;
    };
    zipCode: {
      value: string;
      error: boolean;
      errorMessage: string;
    };
    city: {
      value: string;
      error: boolean;
      errorMessage: string;
    };
    state: {
      value: string;
      error: boolean;
      errorMessage: string;
    };
    county: {
      value: string;
      error: boolean;
      errorMessage: string;
    };
    country: {
      value: string;
      error: boolean;
      errorMessage: string;
    };
  };

  website: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  phones: {
    id: {
      value: number;
    };
    isdCode: {
      value: string;
      error: boolean;
      errorMessage: string;
    };
    phoneNumber: {
      value: string;
      error: boolean;
      errorMessage: string;
    };
    isPreferred: {
      value: boolean;
      error: boolean;
      errorMessage: string;
    };
  }[];
  storeIds: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  companyCategoryIds: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  taxEntityAvailabilityIds: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  dmaIds: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  expirationTypeId: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  expirationValue: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
}

export interface InsuranceCarrierTableHeaderDTO {
  label: string;
  sorting: boolean;
  dataKey: string;
  isFilter: boolean;
  type: string;
}

export interface InsuranceCarrierDataDTO {
  Id: number;
  Code: string;
  CarrierType: string;
  Description: string;
  IsGroupIdMandatory: boolean;
  IsEmployerNameMandatory: boolean;
  IsBillingAddressRequired: boolean;
  IsMemberIdMandatory: boolean;
  IsExamAuthorizationRequired: boolean;
  IsMaterialAuthorizationRequired: boolean;
  ProcessMode: string;
  BillingCptCodeIdForExistingPatient: string;
  BillingCptCodeIdForNewPatient: string;
  DeactivatedOn: string;
  CreatedOn: string;
}

export interface CountryCodeSelectOption {
  IsdCode: string;
  Id: number;
  Code: string;
  Description: string;
}

export interface InsuranceCarrierData {
  id: number;
  code: string;
  description: string;
  isGroupIdMandatory: boolean;
  isEmployerNameMandatory: boolean;
  processModeId: number;
  billingCptCodeIdForNewPatient: number;
  billingCptCodeIdForExistingPatient: number;
  isVisionCarrier: boolean;
  address: {
    id: number;
    addressLine1: string;
    addressLine2: string;
    zipCode: string;
  } | null;
  website: string;
  phones: {
    id: number;
    isdCode: string;
    phoneNumber: string;
    isPreferred: boolean;
  }[];
  storeIds: number[];
  companyCategoryIds: number[];
  taxEntityAvailabilityIds: number[];
  expirationTypeId: number;
  expirationValue?: number;
  taxEntityId: number;
  payerId: string;
}

export type ZipDetailsType = {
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
};

export type ZipCodeDetails = {
  address?: ZipDetailsType | null;
};

export type SelectOptions = {
  value: string | number;
  label: string;
};

export type PhoneType = {
  Id: number;
  IsPreferred: boolean;
  IsPrimary: boolean;
  IsdCode: string;
  PhoneNumber: string;
  PhoneType: string;
};

export interface PhoneComp {
  id: string;
  name: string;
  placeholder: string;
  type: string;
  className: string;
  value: string;
  error: boolean;
  helperText: string | boolean;
  index: number;
  formValues: AddNewCarrierFormDTO;
  setFormValues: React.Dispatch<React.SetStateAction<AddNewCarrierFormDTO>>;
}
