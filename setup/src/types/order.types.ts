export interface JobHubRuleTableDataResultDTO {
  Id: number;
  ConditionTypeId: string;
  ConditionType: string;
  Name: string;
}

export interface SelectOption {
  Id: number;
  Code: string;
  Description: string;
}

export interface RxConfig {
  ConfigCode: string;
  ConfigValue: string;
}

export interface JobHubRuleConditionsTableDataResultDTO {
  Id: number;
  EntityName: string;
  FieldName: string;
  OperatorTypeId: number | string;
  OperatorType?: string;
  Value: string;
  Remark?: string;
}

export interface FormDataJobHubRuleConditionsDTO {
  JobHubRuleId: number | string;
  EntityName: string;
  FieldName: string;
  OperatorTypeId: number | string;
  Value: string;
  Remark?: string;
}

export interface FormDataJobHubRuleDTO {
  Id?: number | string;
  Name: string;
  ConditionTypeId: number | string;
  IsRxLimitDefined: boolean;
  SphereMin?: number | string;
  SphereMax?: number | string;
  CylMax?: number | string;
  CylMin?: number | string;
  AddMax?: number | string;
  AddMin?: number | string;
  EffectiveDiameterMax?: number | string;
  EffectiveDiameterMin?: number | string;
  PrismMin?: number | string;
  PrismMax?: number | string;
  SegmentHeightMax?: number | string;
  SegmentHeightMin?: number | string;
  JobHubRuleLabMappings?: number[] | [] | string[];
  JobHubRuleLabTypeMappings?: number[] | [] | string[];
  JobHubRuleConditions: JobHubRuleConditionsTableDataResultDTO[];
}

export interface labTypeTableDataResultDTO {
  Id: number;
  Code: string;
  Description: string;
  Ranking: number;
  RxidelayInMinutes: number;
  IsSameDayServiceEnabled: boolean;
  IsStoreMappingEnabled: boolean;
  CanTraceFrame: boolean;
  RemoteEdgeLimit: number;
}

export interface FormDataLabTypeSetupDTO {
  Id?: number;
  Code: string;
  Description?: string;
  Ranking: number;
  RxidelayInMinutes: number;
  IsSameDayServiceEnabled?: boolean;
  IsStoreMappingEnabled?: boolean;
  CanTraceFrame?: boolean;
  RemoteEdgeLimit?: number;
}

export interface TenderTypeTableDataResultDTO {
  Id: number;
  Code: string;
  Description: string;
  IsClosing: true;
  PaymentCategory: string;
}

export interface FormDataTenderTypeSetupDTO {
  Id?: number;
  Code: string;
  Description?: string;
  IsClosing: boolean;
  PaymentCategoryId?: number | string;
  D365reference?: string;
  Posreference?: string;
  OnLineReference?: string;
  IsOnlineAccepted?: boolean;
}
export interface RefundPaymentTypeTableDataResultDTO {
  Id: number;
  PaymentTypeId: number;
  RefundTypeId: number;
  RequiresOverride: boolean;
  IsValidForTerminal: boolean;
  IsValidOnlyForSameDay: boolean;
  PaymentType: string;
  RefundType: string;
  CompanyCategoryMappings: number[] | [] | string[];
}

export interface FormDataRefundPaymentTypeSetupDTO {
  Id?: number;
  PaymentTypeId: number | string;
  RefundTypeId: number | string;
  RequiresOverride: boolean;
  IsValidForTerminal: boolean;
  IsValidOnlyForSameDay: boolean;
  CompanyCategoryMappings: number[] | [] | string[];
}

export interface CourierServiceProviderTableDataResultDTO {
  Id: number;
  Code: string;
  Description: string;
  Remark: string;
  TrackingNumberMinLength: number;
  TrackingNumberMaxLength: number;
  TrackingNumberMask: string;
}

export interface FormDataCourierServiceProviderSetupDTO {
  Id?: number;
  Code: string;
  Description: string;
  Remark: string;
  TrackingNumberMinLength: number | string;
  TrackingNumberMaxLength: number | string;
  TrackingNumberMask: string;
  CourierServiceProviderCompanyCategoryMappings?: number[] | [] | string[];
}

export interface RemakeReasonTableDataResultDTO {
  Id: number;
  Code: string;
  Description: string;
  RemakeType: string;
  RemakeReasonCategory: number;
  IsEditOpen: boolean;
}

export interface FormDataRemakeReasonSetupDTO {
  Id?: number;
  Code: string;
  Description: string;
  RemakeTypeId: string | number;
  RemakeReasonCategoryId: string | number;
  RemakeReasonOrderTypeMappings: number[] | [] | string[];
}

export interface LabCutOutTableDataResultDTO {
  Id: number;
  LabGroupId: number;
  LabId: number;
  SequenceNo: number;
  CutOutFormula1: string;
  Lab: string;
  LabGroup: string;
}
export interface FormDataLabCutOutFormulaDTO {
  Id?: number;
  LabGroupId: string | number;
  LabId: string | number;
  SequenceNo: string | number;
  CutOutFormula1: string;
}

export interface PaymentLimitTableDataResultDTO {
  Id: number;
  Name: string;
  MaximumNumberOfPayment: number;
  PercentOfCostNewOrder: number;
  PercentOfPriceNewOrder: number;
  PercentOfCostRemakeExchangeOrder: number;
  PercentOfPriceRemakeExchangeOrder: number;
  PercentOfCostWarrantyOrder: number;
  PercentOfPriceWarrantyOrder: number;
  CompanyCategories: string;
  Stores: string;
}

export interface FormDataPaymentLimitDTO {
  Id?: number;
  Name: string;
  MaximumNumberOfPayment: string | number;
  PercentOfCostNewOrder: string | number;
  PercentOfPriceNewOrder: string | number;
  PercentOfCostRemakeExchangeOrder: string | number;
  PercentOfPriceRemakeExchangeOrder: string | number;
  PercentOfCostWarrantyOrder: string | number;
  PercentOfPriceWarrantyOrder: string | number;
  CompanyCategoryIds: number[] | [] | string[];
  StoreIds: number[] | [] | string[];
}

export interface RxRangeTableDataResultDTO {
  Id: number;
  LabId: number;
  Lab: string;
  SpectacleLensDetailId: number;
  SpectacleLensDetail: string;
  ProductName: string;
  LensType: string;
  LensSubType: string;
  LensMaterial: string;
  SphereMax: number;
  SphereMin: number;
  CylMax: number;
  CylMin: number;
  AddMax: number;
  AddMin: number;
  EffectiveDiameterMax: number;
  EffectiveDiameterMin: number;
  PrismMin: number;
  PrismMax: number;
  SegmentHeightMax: number;
  SegmentHeightMin: number;
  LabGroupNumber: string;
  RxiLabNumber: string;
  LabGroupId: number | null;
  LabGroup: string | null;
}

export interface FormDataRxRangeSetup {
  LabGroupId: string;
  LabId: string | number | undefined;
  SpectacleLensDetailId: string | number | undefined;
  SphereMax: string;
  SphereMin: string;
  CylMax: string;
  CylMin: string;
  AddMax: string;
  AddMin: string;
  EffectiveDiameterMax: string;
  EffectiveDiameterMin: string;
  PrismMin: string;
  PrismMax: string;
  SegmentHeightMax: string;
  SegmentHeightMin: string;
}

export interface OrderStatusGridDTO {
  Id: number;
  Code: string;
  Description: string;
  OrderJourneyGroupId: number;
  WebStatus: string;
  IsRevertAllowed: boolean;
  IsCourierTrackingMandatory: boolean;
  OrderJourneyGroup: string;
}

export interface OrderStatusFormDTO {
  code: string;
  description: string;
  orderJourneyGroup: string;
  webStatus: string;
  isRevertAllowed: boolean;
  isCourierTrackingMandatory: boolean;
  shouldRemoveFrameFromStagingBin: boolean;
  orderStatusCodeDcmappings: any[];
}

export interface OrderStatusAddNewDTO {
  code: string;
  description: string;
  orderJourneyGroupId: number;
  webStatus: string;
  isRevertAllowed: boolean;
  isCourierTrackingMandatory: boolean;
  shouldRemoveFrameFromStagingBin: boolean;
  orderStatusCodeDcmappings: any[];
  isOverride: boolean;
  equivalentCancelledOrderStatusCodeId: number | null;
}
export interface OrderStatusUpdateDTO {
  id: number;
  code: string;
  description: string;
  orderJourneyGroupId: number;
  webStatus: string;
  isRevertAllowed: boolean;
  isCourierTrackingMandatory: boolean;
  shouldRemoveFrameFromStagingBin: boolean;
  orderStatusCodeDcmappings: any[];
  isOverride: boolean;
  equivalentCancelledOrderStatusCodeId: number | null;
}

export interface OrderStatusEditFormDTO {
  Id: number;
  Code: string;
  Description: string;
  OrderJourneyGroupId: number;
  WebStatus: string;
  IsRevertAllowed: boolean;
  IsCourierTrackingMandatory: boolean;
  ShouldRemoveFrameFromStagingBin: boolean;
  OrderStatusCodeDcmappings: any[];
  EquivalentCancelledOrderStatusCodeId: number | null;
}

// Todo :: CHECK WHEN API IS READY.
export interface OrderStatusCodeSeqDTO {
  Id: number;
  Sequence: number;
  OrderStatus: string;
  IsEditOpen: boolean;
}

export interface OrderStatusCodeSeqResultDTO {
  Id: number;
  OrderStatusCodeGroupId: number;
  OrderStatusCodeGroupDescription: string;
  FromOrderStatusCodeId: number;
  FromOrderStatusCodeDescription: string;
  ToOrderStatusCodeId: number;
  ToOrderStatusCodeDescription: string;
  IsParallelTerminatingStatus: boolean;
  OrderStatusTransitionTypeId: number;
  OrderStatusTransitionTypeDescription: string;
  OrderJourneyStatus?: string;
  OrderJourneyGroupStatusId?: string;
  SequenceNumber: number | string;
  IsPopOutStatus: boolean;
}

export interface FormDataOrderStatusCodeSeqDTO {
  Id?: number;
  OrderStatusCodeGroupId: number | string;
  FromOrderStatusCodeId: number | string;
  ToOrderStatusCodeId: number | string;
  IsParallelTerminatingStatus: boolean;
  OrderStatusTransitionTypeId: number | string;
  OrderJourneyGroupStatusId?: string;
  SequenceNumber: number | string;
  IsPopOutStatus: boolean;
}

export interface OrderGroupStatusCodeResultDTO {
  Id: number;
  Name: string;
  OrderTypeId: number;
  OrderJobTypeId: number;
  OrderServiceTypeId: number;
  ShippingModeId: number;
  OrderJobType: string;
  OrderServiceType: string;
  ShippingMode: string;
  OrderType: string;
}

export interface FormDataOrderGroupStatusCodeDTO {
  Id: number;
  Name: string;
  OrderTypeId: number | string;
  OrderJobTypeId: number | string;
  OrderServiceTypeId: number | string;
  ShippingModeId: number | string;
}

export interface RefundReasonTableDataResultDTO {
  Id: number;
  Code: string;
  Description: string;
  IsFreeTextAllowed: boolean;
  EligibleForFullRefund: boolean;
  EligibleForPartialRefund: boolean;
  PostOrderHourLimit: number;
}

export interface FormDataRefundReasonSetupDTO {
  Id?: number;
  Code: string;
  Description: string;
  IsFreeTextAllowed: boolean;
  EligibleForFullRefund: boolean;
  EligibleForPartialRefund: boolean;
  PostOrderHourLimit: number | null;
}

export interface productTypeTableDataResultDTO {
  Id: number;
  Code: string;
  Description: string;
  PaymentLimitPercentAboveCost: number;
  PaymentLimitPercentOfPrice: number;
  DefaultPromiseDays: number;
}

export interface FormDataProductTypeSetupDTO {
  Id: number;
  Code: string;
  Description: string;
  PaymentLimitPercentAboveCost: number;
  PaymentLimitPercentOfPrice: number;
  DefaultPromiseDays: number;
}

export interface PromiseDayTableDataResultDTO {
  Id: number;
  OrderType: string;
  Manufacturer?: string;
  ClsubBrand?: string;
  OrderServiceType: string;
  DistributionCenter: string;
  ProductType: string;
  ProductVariant: string;
  PromiseDays: number;
}

export interface FormDataPromiseDaySetupDTO {
  Id?: number | null;
  OrderTypeId: number | null;
  ManufacturerId: number | null;
  ClsubBrandId: number | null;
  OrderServiceTypeId: number | null;
  DistributionCenterId: number | null;
  ProductTypeId: number | null;
  ProductGroupId: number | null;
  MasterProductId: number | null;
  ProductVariantId: number | null;
  PromiseDays: number | null;
}

export interface DCSelectionOption {
  Id: number;
  DistributionNumber: string;
  DistributionName: string;
  IsOperational: boolean;
  IsActive: boolean;
}
