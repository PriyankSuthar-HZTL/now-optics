export interface CptCodeMappingDataDTO {
  carrier: string;
  plan: string;
  productType: string;
  cptCode: string;
  billingCptCode: string;
  billingModifier: string;
  action: boolean;
}

export interface CptCodeMappingTableHeaderDTO {
  label: string;
  sorting: boolean;
}

export interface AddNewCptCodeMappingFormDTO {
  carrier: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  plan: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  productType: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  cptCode: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  billingModifier: {
    value: string[];
    error: boolean;
    errorMessage: string;
  };
  allowanceType: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  allowance: {
    value: number;
    error: boolean;
    errorMessage: string;
  };
  additionalAllowance: {
    value: number;
    error: boolean;
    errorMessage: string;
  };
  patientOutOfPocket: {
    value: number;
    error: boolean;
    errorMessage: string;
  };
  patientOutOfPocketPercentage: {
    value: number;
    error: boolean;
    errorMessage: string;
  };
  insurancePayment: {
    value: number;
    error: boolean;
    errorMessage: string;
  };
  insurancePaymentPercentage: {
    value: number;
    error: boolean;
    errorMessage: string;
  };
  contractualWriteoff: {
    value: number;
    error: boolean;
    errorMessage: string;
  };
  percentageOff: {
    value: number;
    error: boolean;
    errorMessage: string;
  };
  promptToEnterAllowance: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  doNotBillElectronically: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  remainingContractualWriteOff: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  applicableForAndAboveAge: {
    value: number;
    error: boolean;
    errorMessage: string;
  };
  contactLensGroup: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  noOfClBoxes: {
    value: number;
    error: boolean;
    errorMessage: string;
  };
  forStandAloneExam: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
}

export interface AddNewCptCodeMappingFormSelectOptionDTO {
  value: string;
  label: string;
}

export interface AddNewCptCodeMappingFormSelectOptionsDTO {
  carrier: AddNewCptCodeMappingFormSelectOptionDTO[];
  plan: AddNewCptCodeMappingFormSelectOptionDTO[];
  productType: AddNewCptCodeMappingFormSelectOptionDTO[];
  cptCode: AddNewCptCodeMappingFormSelectOptionDTO[];
  billingModifier: AddNewCptCodeMappingFormSelectOptionDTO[];
  allowanceType: AddNewCptCodeMappingFormSelectOptionDTO[];
  contactLensGroup: AddNewCptCodeMappingFormSelectOptionDTO[];
}
