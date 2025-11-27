export interface BillingClaimDataDTO {
  Description: string;
  Id: number;
  IsEditable: boolean;
  Name: string;
}

export interface BillingClaimTableHeaderDTO {
  label: string;
  sorting: boolean;
  dataKey: string;
  type:string;
  isFilter:boolean;
}

export interface AddNewBillingClaimStatusFormDTO {
  status: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  description: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
}

export interface BillingClaimPayload {
  id?:number;
  name: string;
  isEditable: boolean;
  isActive: boolean;
  description: string;
}
