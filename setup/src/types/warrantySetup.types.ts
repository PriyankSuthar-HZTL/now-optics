export interface WarrantySetupGridDTO {
  DiscountType: string;
  DiscountTypeId: number;
  DiscountValue: number;
  Id: number;
  ProductType: string;
  ProductTypeId: number;
  Remark: string;
  ValidityPeriodInDays: number;
  WarrantyMasterProduct: string;
  WarrantyMasterProductCode: string;
  WarrantyMasterProductId: number;
}

export interface WarrantySetupGridAPI {
  data: {
    Result: {
      Results: WarrantySetupGridDTO[];
      CurrentPage: number;
      PageCount: number;
      PageSize: number;
      RowCount: number;
    };
  };
}

export interface WarrantySetupDataDTO {
  Id: number;
  Plan: string;
  ProductType: string;
  Validity: number;
  DiscountType: string;
  DiscountValue: number;
  Remark: string;
}

export interface WarrantySetupPayload {
  Id?: number;
  WarrantyMasterProductId: string;
  ProductTypeId: string;
  DiscountTypeId: number;
  DiscountValue: number;
  ValidityPeriodInDays: number;
  Remark: string;
}
