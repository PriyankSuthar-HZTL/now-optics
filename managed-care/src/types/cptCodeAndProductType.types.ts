export interface CptCodeAndProductTypeDataDTO {
  Id: number;
  CptCode: string;
  ProductType: string;
  Action: boolean;
}

export interface CptCodeAndProductTypeTableHeaderDTO {
  label: string;
  sorting: boolean;
  dataKey: string;
  type:string;
  isFilter:boolean;
}

export interface AddNewCptCodeAndProductTypeFormDTO {
  cptCode: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  productType: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
}

export interface AddNewCptCodeAndProductTypeFormSelectOptionDTO {
  value: string;
  label: string;
}

export interface AddNewCptCodeAndProductTypeFormSelectOptionsDTO {
  productType: AddNewCptCodeAndProductTypeFormSelectOptionDTO[];
}

export interface CPTCodeData {
  id: number;
  code: string;
  productTypeId: number;
}
