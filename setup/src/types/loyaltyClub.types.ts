export interface TableHeaderDTO {
  id: string;
  name: string;
  isSort: boolean;
  isFilter: boolean;
  type: string;
  width: number;
}

export interface LoyaltyClubGridDTO {
  MasterProductId: number;
  ProductCode: string;
  ProductName: string;
  RetailPrice: number;
  ValidityPeriodInDays: number;
  MaxNoOfTransferAllowed: number;
  CanBeRedeemedWithPromotion: boolean;
}

export interface LoyaltyClubGridAPI {
  data: {
    Result: {
      Results: LoyaltyClubGridDTO[];
      CurrentPage: number;
      PageCount: number;
      PageSize: number;
      RowCount: number;
    };
  };
}

export interface LoyaltyClubHistoryGridDTO {
  ProductCode: string;
  ProductName: string;
  UpdateDate: string;
  VersionNumber: number;
}

export interface LoyaltyClubHistoryGridAPI {
  data: {
    Result: {
      Results: LoyaltyClubHistoryGridDTO[];
      CurrentPage: number;
      PageCount: number;
      PageSize: number;
      RowCount: number;
    };
  };
}

export interface PurchaseConditionGridDTO {
  Id: number;
  LoyaltyClubDetailId: number;
  ProductType: string;
  MinQty: number;
  MaxQty: number;
  MasterProductName: string;
}

export interface PurchaseConditionGridAPI {
  data: {
    Result: {
      Results: PurchaseConditionGridDTO[];
      CurrentPage: number;
      PageCount: number;
      PageSize: number;
      RowCount: number;
    };
  };
}

export interface PurchaseConditionDetailsDTO {
  Id: number;
  LoyaltyClubDetailId: number;
  ProductTypeId: number;
  MinQty: number;
  MaxQty: number;
  IsActive: boolean;
  CreatedBy: number;
  CreatedOn: string;
  ModifiedBy: number;
  LoyaltyClubDetail: string;
  ProductType: string;
  MasterProductId: number | null;
  MasterProductName: string;
}

export interface PurchaseConditionAPI {
  data: {
    Result: PurchaseConditionDetailsDTO;
  };
}

export interface AddPurchaseConditionDTO {
  LoyaltyClubDetailId: number;
  ProductTypeId: number;
  MinQty: number;
  MaxQty: number | null;
  MasterProductId: number | null;
}

export interface EditPurchaseConditionDTO {
  Id: number;
  ProductTypeId: number;
  MinQty: number;
  MaxQty: number | null;
  ApplyToPastLc: boolean;
  MasterProductId: number | null;
}

export interface LoyaltyClubDetailsDTO {
  MasterProductId: number;
  AvailableDate: string;
  DiscontinuedDate: string;
  CanBeRedeemedWithPromotion: boolean;
  CanBeRedeemedWithDiscount: boolean;
  ValidityPeriodInDays: number;
  IsPurchaseAllowed: boolean;
  MaxNoOfTransferAllowed: number;
  CanBeTransferredWithBalanceDue: boolean;
  CanBePurchasedAndAttachToExistingOrderGroup: boolean;
  CanBeRedeemedDuringSale: boolean;
  CanBeRedeemedWithBalanceDue: boolean;
  MaxSaleQtyPerOrdergroup: number;
  IsActive: boolean;
  CreatedBy: number;
  CreatedOn: string;
  ModifiedBy: number;
  LoyaltyClubDetailPurchaseConditions: [];
  LoyaltyClubDetailRedemptionRules: [];
  MasterProduct: DropdownDTO;
  CartPopupMessageConfiguration: string;
}

export interface LoyaltyClubDetailsAPI {
  data: {
    Result: LoyaltyClubDetailsDTO;
  };
}

export interface SpecficationsFormData {
  code: string;
  name: string;
  validityPeriodInDays: number;
  isPurchaseAllowed: boolean;
  maxNoOfTransferAllowed: number;
  canBeTransferredWithBalanceDue: boolean;
  maxSaleQtyPerOrdergroup: number;
  cartPopupMessageConfiguration: string;
  applyToPastLc: boolean;
}

export interface SpecficationErrors {
  maxNoOfTransferAllowed: boolean;
  maxSaleQtyPerOrdergroup: boolean;
  validityPeriodInDays: boolean;
}

export interface PurchaseConditionHeaderFormData {
  canBePurchasedAndAttachToExistingOrderGroup: boolean;
}

export interface PurchaseConditionFormData {
  productTypeId: number;
  masterProductId: number | null;
  maxQty: number | null;
  minQty: number;
}

export interface RedemptionRulesHeaderFormData {
  canBeRedeemedDuringSale: boolean;
  canBeRedeemedWithBalanceDue: boolean;
}

export interface RedemptionRulesFormData {
  productTypeId: number;
  orderTypeId: number;
  productGroupId: number;
  productVariantId: number;
  discountTypeId: number;
  masterProduct: number;
  isSunGlass: boolean;
  mustExistToRedeem: boolean;
  validityPeriodInDays: number;
  waitingPeriodInDays: number;
  mustBeAppliedOnOrderGroupPurchasePrice: boolean;
  minQty: number;
  maxQty: number | null;
  discountValue: number;
  frameCategoryId: number;
  clSupplyTypeId: number;
  mustRedeemWithRuleIdInSameOrder: number;
}

export interface SpecficationsFormDataAPI {
  MasterProductId: number;
  CanBeRedeemedWithPromotion: boolean;
  CanBeRedeemedWithDiscount: boolean;
  ValidityPeriodInDays: number;
  IsPurchaseAllowed: boolean;
  MaxNoOfTransferAllowed: number;
  CanBeTransferredWithBalanceDue: boolean;
  MaxSaleQtyPerOrdergroup: number;
  CanBePurchasedAndAttachToExistingOrderGroup: boolean;
  CanBeRedeemedDuringSale: boolean;
  CanBeRedeemedWithBalanceDue: boolean;
  CartPopupMessageConfiguration: string;
  ApplyToPastLc: boolean;
}

export interface PurchaseConditionTableDTO {
  ProductType: string;
  MaxQty: number;
  MinQty: number;
}

export interface ProductTypeDTO {
  Id: number;
  Code: string;
  Description: string;
}

export interface ProductTypeDropdownAPI {
  data: {
    Result: ProductTypeDTO[];
  };
}

export interface RedemptionRulesGridDTO {
  RuleId: number;
  ProductType: string;
  OrderType: string;
  IsSunGlass: boolean;
  ClSupplyType: string;
  LoyaltyClubDetailId: number;
  MinQty: number;
  MaxQty: number;
  DiscountValue: number;
  IsMandatory: boolean;
  ValidityPeriodInDays: number;
  WaitingPeriodInDays: number;
}

export interface RedemptionRulesGridAPI {
  data: {
    Result: {
      Results: RedemptionRulesGridDTO[];
      CurrentPage: number;
      PageCount: number;
      PageSize: number;
      RowCount: number;
    };
  };
}

interface AddEditRedemptionRuleDTO {
  OrderTypeId: number;
  ProductTypeId: number;
  IsSunGlass: boolean;
  MasterProductId: number | null;
  ProductVariantId: number | null;
  ProductGroupId?: number;
  FrameCategoryId?: number;
  ClSupplyTypeId?: number;
  MustExistToRedeem: boolean;
  ValidityPeriodInDays: number;
  WaitingPeriodInDays: number;
  MustBeAppliedOnOrderGroupPurchasePrice: boolean;
  MustRedeemWithRuleIdInSameOrder?: number;
  MinQty?: number;
  MaxQty: number | null;
  DiscountTypeId: number;
  DiscountValue: number;
}

export interface AddRedemptionRuleDTO extends AddEditRedemptionRuleDTO {
  LoyaltyClubDetailId: number;
}

export interface EditRedemptionRuleDTO extends AddEditRedemptionRuleDTO {
  Id: number;
  ApplyToPastLc: boolean;
}

export interface RedemptionRuleDetailDTO {
  Id: number;
  LoyaltyClubDetailId: number;
  OrderTypeId: number;
  ProductTypeId: number;
  IsSunGlass: boolean;
  MasterProductId: number;
  ProductVariantId: number;
  ProductGroupId: number;
  FrameCategoryId: number;
  ClSupplyTypeId: number;
  MustExistToRedeem: boolean;
  ValidityPeriodInDays: number;
  WaitingPeriodInDays: number;
  MustBeAppliedOnOrderGroupPurchasePrice: boolean;
  MustRedeemWithRuleIdInSameOrder: number;
  MinQty: number;
  MaxQty: number;
  DiscountTypeId: number;
  DiscountValue: number;
  IsActive: boolean;
  CreatedBy: number;
  CreatedOn: string;
  ModifiedBy: number;
  ClSupplyType: string;
  DiscountType: string;
  LoyaltyClubDetail: string;
  MasterProduct: string;
  OrderType: string;
  ProductGroup: string;
  ProductType: string;
  ProductVariant: string;
}

export interface RedemptionRuleDetailAPI {
  data: {
    Result: RedemptionRuleDetailDTO;
  };
}

export interface OrderTypeDTO {
  Id: number;
  Code: string;
  Description: string;
}

export interface OrderTypeDropdownAPI {
  data: {
    Result: OrderTypeDTO[];
  };
}

export interface ProductGroup {
  ProductTypeCode: string;
  ProductTypeDescription: string;
  ProductTypeId: number;
  ProductGroupCode: string;
  ProductGroupDescription: string;
  ProductGroupId: number;
}

export interface ProductGroupAPI {
  data: {
    Error: null | string;
    Result: ProductGroup[];
  };
}

export interface ProductSearch {
  Id: number;
  ProductName: string;
  VariantNumber: string;
  ProductTypeId: number;
  Color: string;
}

export interface DropdownDTO {
  Id: number;
  Code: string;
  Description: string;
}

export interface DropdownAPI {
  data: {
    Result: DropdownDTO[];
  };
}

export interface ProductSearchDTO {
  Id: number;
  ProductName: string;
  VariantNumber: string;
  ProductTypeId: number;
  MasterProductId: number;
  Color: string;
}

export interface ProductSearchAPI {
  data: {
    Result: {
      Data: ProductSearchDTO[];
    };
  };
}
