export interface BenefitDataDTO {
  Id: number;
  InsuranceCarrier: string;
  InsurancePlan: string;
  IsAuthorizationRequired: boolean;
  MemberId: string;
  GroupId: string;
  PreAuthorizationNumber: string;
}

export interface BenefitSheetTableHeaderDTO {
  label: string;
  sorting: boolean;
  dataKey: string;
  type: string;
  isFilter: boolean;
}

export interface BenefitSheetFormData {
  insuranceCarrierId: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  insurancePlanIds: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  specialInstructions: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  benefitSheetDetails: {
    id: number;
    isNew: boolean;
    description: {
      value: string;
      error: boolean;
      errorMessage: string;
    };
    patientOutofPocket: {
      value: string;
      error: boolean;
      errorMessage: string;
    };
  }[];
}

export interface BenefitSheetPayload {
  id?: number;
  overwrite?: boolean;
  insuranceCarrierId: number;
  insurancePlanIds: number[];
  specialInstruction: string;
  billingBenefitSheetDetails: {
    id: number;
    description: string;
    copayText: string;
  }[];
}

export interface BenefitSheetDetailsData {
  Id: number;
  InsuranceCarrier: {
    Id: number;
    Code: string;
    Description: string;
  };
  InsurancePlan: {
    Id: number;
    Code: string;
    Description: string;
  };
  SpecialInstructions: string | null;
  ModifiedOn: string;
  BillingBenefitSheetDetails:
    | {
        Id: number;
        Description: string;
        CopayText: string;
      }[];
  MemberId: string;
  GroupId: string;
  PreAuthNumber: string;
  IsAuthRequired: boolean;
}

export interface BenefitSheetDetailsDTO {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  benefitSheetDetails: BenefitSheetDetailsData | null;
}
