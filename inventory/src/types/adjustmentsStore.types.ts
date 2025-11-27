export interface AdjustmentsTableHeaderDTO {
  name: string;
  sorting: boolean;
  isFilter: boolean;
  type: string;
  id: string;
  width?: number;
}

export interface AdjustmentsTableDTO {
  Id: number;
  productName: string;
  productCode: string;
  quantity: number;
}

export interface AdjustmentsHistoryTableDTO {
  Id: number;
  StoreNumber: string;
  ProductType: string;
  ProductName: string;
  ProductCode: string;
  CreatedOn: string;
  CreatedBy: string;
  Quantity: number;
  AdjustmentReason: string;
  AdjustmentType: string;
  Remarks: string;
}

export interface AdjustmentHistoryDTO {
  data: {
    Result: {
      Results: AdjustmentsHistoryTableDTO[];
      CurrentPage: number;
      PageCount: number;
      PageSize: number;
      RowCount: number;
    };
  };
}

export interface SelectOptions {
  label: string;
  value: string;
}

export interface AdjustmentProductTypeDTO {
  Id: number;
  Code: string;
  Description: string;
}

export interface AdjustmentProductTypeDropdownDTO {
  data: {
    Result: AdjustmentProductTypeDTO[];
  };
}

export interface AdjustmentProductSearch {
  Id: number;
  ProductName: string;
  VariantNumber: string;
  ProductTypeId: number;
  Color: string;
}

export interface AdjustmentProductSearchDTO {
  data: {
    Result: {
      Data: AdjustmentProductSearch[];
    };
  };
}

export interface AdjustmentReason {
  AdjustmentId: number;
  AdjustmentReason: string;
}

export interface AdjustmentReasonDTO {
  data: {
    Result: AdjustmentReason[];
  };
}

export interface AdjustmentQuantityDTO {
  data: {
    Result: {
      Quantity: number;
      Name: string;
      Description: string;
    };
  };
}
