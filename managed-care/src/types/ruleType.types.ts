export interface RuleTypeDataDTO {
  Id: number;
  Name: string;
  EyeExamRenderingNpi: string;
  EyeExamTax: string;
  EyeExamBillingNpi: string;
  MaterialRenderingNpi: string;
  MaterialTax: string;
  MaterialBillingNpi: string;
  action: boolean;
}

export interface RuleTypeTableHeader {
  label: string;
  sorting: boolean;
  dataKey: string;
  type: string;
  isFilter: boolean;
}

export interface RuleTypeFormDTO {
  name: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  examRenderingNPI: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  examTaxID: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  examBillingNPI: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  materialRenderingNPI: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  materialTaxID: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  materialBillingNPI: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
}

export interface RuleTypePayload {
  id: number;
  name: string;
  eyeExamRenderingNpiId: number;
  eyeExamTaxId: number;
  eyeExamBillingNpiId: number;
  materialRenderingNpiId: number;
  materialTaxId: number;
  materialBillingNpiId: number;
}
