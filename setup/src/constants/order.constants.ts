import { TableHeaderOptions } from "@/types/BaseInput.types";
import { SelectOption } from "@/types/Store.types";

export const orderSetupTab = [
  {
    tabLabel: "Job Hub Rule",
    tabIndex: 0,
    permissionKey: "jobHubRuleTab",
  },
  {
    tabLabel: "Lab Type",
    tabIndex: 1,
    permissionKey: "labTypeTab",
  },
  {
    tabLabel: "Tender Type",
    tabIndex: 2,
    permissionKey: "tenderTypeTab",
  },
  {
    tabLabel: "Refund Payment Type",
    tabIndex: 3,
    permissionKey: "refundPaymentTypeTab",
  },
  {
    tabLabel: "Courier Service Provider",
    tabIndex: 4,
    permissionKey: "courierServiceProviderTab",
  },
  {
    tabLabel: "Remake Reason",
    tabIndex: 5,
    permissionKey: "remakeReasonTab",
  },
  {
    tabLabel: "Lab Cut Out Formula",
    tabIndex: 6,
    permissionKey: "labCutOutFormulaTab",
  },
  {
    tabLabel: "Rx Range Setup",
    tabIndex: 7,
    permissionKey: "rxRangeTab",
  },
  {
    tabLabel: "Order Status",
    tabIndex: 8,
    permissionKey: "orderStatusTab",
  },
  {
    tabLabel: "Payment Limit",
    tabIndex: 9,
    permissionKey: "paymentLimitTab",
  },
  {
    tabLabel: "Order Status Code Sequencing",
    tabIndex: 10,
    permissionKey: "orderStatusCodeSequencingTab",
  },
  {
    tabLabel: "Order Group Status Code",
    tabIndex: 11,
    permissionKey: "orderGroupStatusCodeTab",
  },
  {
    tabLabel: "Refund Reason",
    tabIndex: 12,
    permissionKey: "orderGroupStatusCodeTab",
  },
  {
    tabLabel: "Product Type",
    tabIndex: 13,
    permissionKey: "productTypeTab",
  },
  {
    tabLabel: "Promise Day",
    tabIndex: 14,
    permissionKey: "promiseDayTab",
  },
];

export const LINKS = [
  { label: "Home", href: "/" },
  { label: "Order setup", href: "/" },
];

export const OrderSetupJobHubRuleHeader: TableHeaderOptions[] = [
  {
    id: "Name",
    name: "Rule Name",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "ConditionType",
    name: "Condition Type",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const JobHubRuleConditionsHeader: TableHeaderOptions[] = [
  {
    id: "Condition",
    name: "Condition",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "Operator",
    name: "Operator",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "Value",
    name: "Value",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const JobHubRuleErrorConstants = {
  ERROR: {
    RULE_NAME: "Please enter rule name.",
    CONDITION_TYPE: "Please select condition type.",
  },
};

export const DefaultJobHubRuleFormData = {
  Name: "",
  ConditionTypeId: "",
  IsRxLimitDefined: false,
  SphereMin: "",
  SphereMax: "",
  CylMax: "",
  CylMin: "",
  AddMax: "",
  AddMin: "",
  EffectiveDiameterMax: "",
  EffectiveDiameterMin: "",
  PrismMin: "",
  PrismMax: "",
  SegmentHeightMax: "",
  SegmentHeightMin: "",
  JobHubRuleLabMappings: [],
  JobHubRuleLabTypeMappings: [],
  JobHubRuleConditions: [],
};

export const DefaultJobHubRuleConditionFormData = {
  EntityName: "",
  FieldName: "",
  OperatorTypeId: "",
  Value: "",
  Remark: "",
};

export const JobHubRuleConditionErrorConstants = {
  ERROR: {
    ENTITY_NAME: "Please select source table.",
    FIELD_NAME: "Please select field name.",
    OPERATOR: "Please select operator.",
    VALUE_DROPDOWN: "Please select value.",
    VALUE_INPUT: "Please enter value.",
  },
};

export const OrderSetupLabTypesHeader: TableHeaderOptions[] = [
  {
    id: "Code",
    name: "Code",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Description",
    name: "Description",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Ranking",
    name: "Ranking",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "RxidelayInMinutes",
    name: "RXI Delay In Minutes",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "IsSameDayServiceEnabled",
    name: "Is Same Day Service Enabled",
    isSort: true,
    isFilter: true,
    type: "boolean",
  },
  {
    id: "IsStoreMappingEnabled",
    name: "Is Store Mapping Enabled",
    isSort: true,
    isFilter: true,
    type: "boolean",
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const DefaultLabTypeSetupFormData = {
  Code: "",
  Description: "",
  Ranking: "",
  RxidelayInMinutes: "",
  IsSameDayServiceEnabled: false,
  isEditableFromUi: true,
  IsStoreMappingEnabled: false,
  CanTraceFrame: false,
  RemoteEdgeLimit: "",
};

export const LabTypeSetupErrorConstants = {
  ERROR: {
    CODE: "Please enter code.",
    CODE_MAX_LENGTH: "Code should be less than or equal to 50 characters.",
    CODE_ALPHABET: "Code should be alphabets only.",
    RANKING: "Please enter ranking.",
    RANKING_MAX_LENGTH: "Ranking should be less than or equal to 9 digits.",
    RX_DELAY_IN_MINUTES: "Please enter rxi delay in minutes.",
    RX_DELAY_IN_MINUTES_MAX_LENGTH: "Rxi delay in minutes should be less than or equal to 9 digits.",
    REMOTE_EDGE_LIMIT_MAX_LENGTH: "Remote edge limit should be less than or equal to 9 digits.",
  },
};

export const rxRangeSetupMessageConstants = {
  MESSAGE: {
    DELETE_RX_RANGE: "Are you sure you want to delete this RX range?",
    REACTIVATE_RX_RANGE: "Are you sure you want to reactivate this RX range setup?",
  },
};

export const OrderSetupTenderTypesHeader: TableHeaderOptions[] = [
  {
    id: "Code",
    name: "Code",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Description",
    name: "Description",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "PaymentCategory",
    name: "Category",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const DefaultTenderTypeSetupFormData = {
  Code: "",
  Description: "",
  IsClosing: false,
  PaymentCategoryId: "",
  D365reference: "",
  Posreference: "",
  OnLineReference: "",
  IsOnlineAccepted: false,
};

export const TenderTypeSetupErrorConstants = {
  ERROR: {
    CODE: "Please enter code.",
    CODE_MAX_LENGTH: "Code should be less than or equal to 4 characters.",
    CODE_ALPHABET: "Code should be alphabets only.",
    DESCRIPTION: "Please enter description.",
    DESCRIPTION_MAX_LENGTH: "Description should be less than or equal to 30 characters.",
    PAYMENT_CATEGORY: "Please select payment category.",
    D365_MAPPING: "Please enter d365 mapping.",
    D365_MAPPING_MAX_LENGTH: "D265 mapping should be less than or equal to 100 characters.",
    CLOVER_MAPPING: "Please enter clover mapping.",
    CLOVER_MAPPING_MAX_LENGTH: "Clover mapping should be less than or equal to 100 characters.",
    BRAIN_TREE_MAPPING: "Please enter brain tree mapping.",
    BRAIN_TREE_MAPPING_MAX_LENGTH: "Brain tree mapping should be less than or equal to 100 characters.",
  },
};

export const OrderSetupRefundPaymentTypesHeader: TableHeaderOptions[] = [
  {
    id: "PaymentType",
    name: "Original Payment Type",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "RefundType",
    name: "Refund Type",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "RequiresOverride",
    name: "Requires Override",
    isSort: true,
    isFilter: true,
    type: "boolean",
  },
  {
    id: "IsValidForTerminal",
    name: "Valid For Terminal",
    isSort: true,
    isFilter: true,
    type: "boolean",
  },
  {
    id: "IsValidOnlyForSameDay",
    name: "Valid Only For Same Day",
    isSort: true,
    isFilter: true,
    type: "boolean",
  },
  {
    id: "CompanyCategories",
    name: "Company Categories",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const DefaultRefundPaymentTypeSetupFormData = {
  PaymentTypeId: "",
  RefundTypeId: "",
  RequiresOverride: false,
  IsValidForTerminal: false,
  IsValidOnlyForSameDay: false,
  CompanyCategories: [],
};

export const RefundPaymentTypeSetupErrorConstants = {
  ERROR: {
    PAYMENT_TYPE: "Please select payment type.",
    REFUND_TYPE: "Please select refund type.",
    COMPANY_CATEGORIES: "Please select company categories.",
  },
};

export const OrderSetupCourierServiceProviderTypesHeader: TableHeaderOptions[] = [
  {
    id: "Code",
    name: "Code",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Description",
    name: "Description Type",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "TrackingNumberMinLength",
    name: "Tracking Number Min Length",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "TrackingNumberMaxLength",
    name: "Tracking Number Max Length",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "TrackingNumberMask",
    name: "Tracking Number Mask",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Remark",
    name: "Remark",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const DefaultCourierServiceProviderSetupFormData = {
  Code: "",
  Description: "",
  Remark: "",
  TrackingNumberMinLength: "",
  TrackingNumberMaxLength: "",
  TrackingNumberMask: "",
};

export const CourierServiceProviderErrorConstants = {
  ERROR: {
    CODE: "Please enter code.",
    CODE_MAX_LENGTH: "Code should be less than or equal to 10 characters.",
    DESCRIPTION: "Please enter description.",
    DESCRIPTION_MAX_LENGTH: "Description should be less than or equal to 30 characters.",
    TRACKING_NUMBER_MASK_MAX_LENGTH: "Tracking number mask should be less than or equal to 500 characters.",
    COMPANY_AVAILABILITY: "Please select company availability.",
  },
};

export const OrderSetupRemakeReasonHeader: TableHeaderOptions[] = [
  {
    id: "Code",
    name: "Code",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Description",
    name: "Description",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "RemakeType",
    name: "Remake Type",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "RemakeReasonCategory",
    name: "Remake Reason Category",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const DefaultRemakeReasonSetupFormData = {
  Code: "",
  Description: "",
  RemakeTypeId: "",
  RemakeReasonCategoryId: "",
  RemakeReasonOrderTypeMappings: [],
};

export const RemakeReasonErrorConstants = {
  ERROR: {
    CODE: "Please enter code.",
    CODE_MAX_LENGTH: "Code should be less than or equal to 10 characters.",
    DESCRIPTION: "Please enter description.",
    DESCRIPTION_MAX_LENGTH: "Description should be less than or equal to 100 characters.",
    REMAKE_TYPE: "Please select remake type.",
    REMAKE_REASON_CATEGORY: "Please select remake reason category.",
    ORDER_TYPE: "Please select order type.",
  },
};

export const OrderSetupLabCutOutFormulaHeader: TableHeaderOptions[] = [
  {
    id: "LabGroup",
    name: "Lab Group",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Lab",
    name: "Lab",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "SequenceNo",
    name: "Sequence Number",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "CutOutFormula1",
    name: "Cut Out Formula",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const DefaultLabCutOutFormData = {
  LabGroupId: "",
  LabId: "",
  SequenceNo: "",
  CutOutFormula1: "",
};

export const LabCutOutFormulaErrorConstants = {
  ERROR: {
    LAB_GROUP: "Please select lab group.",
    SEQUENCE_NUMBER: "Please enter sequence number.",
    SEQUENCE_NUMBER_MAX_LENGTH: "Sequence number should be less than or equal to 9 digits.",
    CUT_OUT_FORMULA: "Please enter cut out formula.",
    CUT_OUT_FORMULA_MAX_LENGTH: "Cut out formula should be less than or equal to 200 characters.",
    INVALID_CUT_OUT_FORMULA: "Please enter valid cut out formula.",
  },
};

export const AllowedLabCutOutFormulaKeywords = [
  "EyeSize",
  "Bridge",
  "VerticalLensHeight",
  "EffectiveDiameter",
  "LeftMonoPD",
  "RightMonoPD",
  "LeftOCH",
  "RightOCH",
  "LeftSegHT",
  "RightSegHT",
  "SmallestPD",
  "LargestPD",
  "SmallestOCH",
  "LargestOCH",
  "SmallestSegHT",
  "LargestSegHT",
];

export const OrderSetupRxRangeTypesHeader: TableHeaderOptions[] = [
  {
    id: "LabGroup",
    name: "Lab Group",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Lab",
    name: "Lab",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "SpectacleLensDetail",
    name: "RXI/Lens",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "ProductName",
    name: "Product Name",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "LensType",
    name: "Lens Type",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "LensSubType",
    name: "Lens Sub Type",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "LensMaterial",
    name: "Material",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "SphereMin",
    name: "Sph Min",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "SphereMax",
    name: "Sph Max",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "CylMin",
    name: "Cyl Min",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "CylMax",
    name: "Cyl Max",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "AddMin",
    name: "Add Min",
    isSort: true,
    isFilter: true,
    type: "float",
  },
  {
    id: "AddMax",
    name: "Add Max",
    isSort: true,
    isFilter: true,
    type: "float",
  },
  {
    id: "EffectiveDiameterMin",
    name: "ED Min",
    isSort: true,
    isFilter: true,
    type: "float",
  },
  {
    id: "EffectiveDiameterMax",
    name: "ED Max",
    isSort: true,
    isFilter: true,
    type: "float",
  },
  {
    id: "PrismMin",
    name: "Prism Min",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "PrismMax",
    name: "Prism Max",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "SegmentHeightMin",
    name: "Seg HT Min",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "SegmentHeightMax",
    name: "Seg HT Max",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const DefaultRxRangeFormData = {
  LabGroupId: "",
  LabId: "",
  SpectacleLensDetailId: "",
  SphereMax: "",
  SphereMin: "",
  CylMax: "",
  CylMin: "",
  AddMax: "",
  AddMin: "",
  EffectiveDiameterMax: "",
  EffectiveDiameterMin: "",
  PrismMin: "",
  PrismMax: "",
  SegmentHeightMax: "",
  SegmentHeightMin: "",
};

export const RxrangeSetupErrorConstants = {
  ERROR: {
    LAB_GROUP_OR_LAB: "Please select either lab group or lab.",
    RXI_LENS: "Please select rxi/lens.",

  },
};

export const OrderSetupOrderStatusCodeSeqHeader: TableHeaderOptions[] = [
  {
    id: "OrderStatusCodeGroupDescription",
    name: "Order Status Code Group",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "FromOrderStatusCodeDescription",
    name: "From Status",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "ToOrderStatusCodeDescription",
    name: "Order Status",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "SequenceNumber",
    name: "Sequence",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "OrderStatusTransitionTypeDescription",
    name: "Mode",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const DefaultOrderStatusCodeSeqFormData = {
  OrderStatusCodeGroupId: "",
  FromOrderStatusCodeId: "",
  ToOrderStatusCodeId: "",
  IsParallelTerminatingStatus: false,
  IsPopOutStatus: false,
  OrderStatusTransitionTypeId: "",
  SequenceNumber: "",
};

export const OrderStatusCodeSeqErrorConstants = {
  ERROR: {
    ORDER_STATUS_CODE_GROUP: "Please select order status code group",
    FROM_ORDER_STATUS_CODE: "Please select from order status code",
    TO_ORDER_STATUS_CODE: "Please select to order status code",
    ORDER_STATUS_TRANSITION_TYPE: "Please select order status transition type",
  },
};

export const OrderSetupPaymentLimitHeader: TableHeaderOptions[] = [
  {
    id: "Name",
    name: "Name",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "MaximumNumberOfPayment",
    name: "Max No. of Payments",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "PercentOfCostNewOrder",
    name: "%age Cost of New Order",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "PercentOfPriceNewOrder",
    name: "%age Price of New Order",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "PercentOfCostRemakeExchangeOrder",
    name: "% of Cost Remake/Exchange Order",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "PercentOfPriceRemakeExchangeOrder",
    name: "% of Price Remake/Exchange Order",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "PercentOfCostWarrantyOrder",
    name: "%age Cost of Warranty Order",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "Stores",
    name: "Store(s)",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "CompanyCategories",
    name: "Company Type",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const DefaultPaymentLimitFormData = {
  Name: "",
  MaximumNumberOfPayment: "",
  PercentOfCostNewOrder: "",
  PercentOfPriceNewOrder: "",
  PercentOfCostRemakeExchangeOrder: "",
  PercentOfPriceRemakeExchangeOrder: "",
  PercentOfCostWarrantyOrder: "",
  PercentOfPriceWarrantyOrder: "",
  CompanyCategories: [],
  Stores: [],
};

export const PaymentLimitErrorConstants = {
  ERROR: {
    NAME: "Please enter name.",
    MAX_NO_OF_PAYMENT: "Please enter maximum no. of payment.",
    PERCENT_OF_COST_NEW_ORDER: "Please enter %age cost of new order.",
    PERCENT_OF_PRICE_NEW_ORDER: "Please enter %age price of new order.",
    PERCENT_OF_COST_REMAKE_EXCHANGE_ORDER: "Please enter %age of cost remake/exchange order.",
    PERCENT_OF_PRICE_REMAKE_EXCHANGE_ORDER: "Please enter %age of price remake/exchange order.",
    PERCENT_OF_COST_WARRANTY_ORDER: "Please enter %age cost of warranty order.",
    PERCENT_OF_PRICE_WARRANTY_ORDER: "Please enter %age price of warranty order.",
    COMPANY_TYPE_OR_STORE: "Please select either company type or store.",
  },
};

export const OrderSetupOrderGroupStatusCodeHeader: TableHeaderOptions[] = [
  {
    id: "Name",
    name: "Name",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "orderType",
    name: "Order Type",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "OrderJobType",
    name: "Job Type",
    isSort: true,
    isFilter: true,
    type: "string",
  },

  {
    id: "OrderServiceType",
    name: "Order Service Type",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "ShippingMode",
    name: "Internal Shipping Mode",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const OrderGroupStatusCodeErrorConstants = {
  ERROR: {
    ORDER_TYPE_DROPDOWN: "Please select order type",
    SHIPPING_MODE_DROPDOWN: "Please select internal shipping mode",
    ORDER_SERVICE_DROPDOWN: "Please select order service type",
    ORDER_JOB_TYPE_DROPDOWN: "Please select job type",
    NAME_VALIDATION: "Please enter name",
    NAME_MAXLENGTH: "Please enter name less than 100",
  },
};

export const ORDER_GROUP_STATUS_CODE_ORDER_TYPE = "SP";
export const PROMISE_DAY_ORDER_TYPE_CL = "CL";
export const PROMISE_DAY_ORDER_TYPE_OTC = "OC";

export const DefaultOrderGroupStatusCodeFormData = {
  Name: "",
  OrderTypeId: "",
  OrderJobTypeId: "",
  OrderServiceTypeId: "",
  ShippingModeId: "",
};

export const OrderSetupOrderStatusHeader = [
  {
    id: "Code",
    name: "Code",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 200,
  },
  {
    id: "description",
    name: "Description",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 500,
  },
  {
    id: "orderJourneyGroup",
    name: "Order Journey Group",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 500,
  },
  {
    id: "webStatus",
    name: "Web Status",
    isSort: true,
    isFilter: true,
    type: "string",
    width: 500,
  },
  {
    id: "isRevertAllowed",
    name: "Is Revert Allowed",
    isSort: true,
    isFilter: true,
    type: "boolean",
    width: 500,
  },
  {
    id: "isCourierTrackingMandatory",
    name: "Is Courier Tracking Mandatory",
    isSort: true,
    isFilter: true,
    type: "boolean",
    width: 500,
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
    width: 100,
  },
];

export const OrderStatusHeaderErrorConstants = {
  ERROR: {
    CODE: "Please enter code.",
    INVALID_CODE: "Please enter valid code.",
    CODE_MAX_LENGTH: "Code should be less than 50 characters.",
    DESCRIPTION: "Please enter description.",
    INVALID_DESCRIPTION: "Please enter valid description.",
    DESCRIPTION_MAX_LENGTH: "Description should be less than 100 characters.",
    ORDER_JOURNEY_GROUP: "Please select order journey group.",
    WEB_STATUS: "Please enter web status.",
    INVALID_WEB_STATUS: "Please enter valid web status.",
    WEB_STATUS_MAX_LENGTH: "Web status should be less than 100 characters.",
    ORDER_STATUS_CODE_DCMAPPINGS: "Please select dc lab status.",
  },
};

export const OrderStatusHeaderMessageConstants = {
  MESSAGE: {
    DELETE_ORDER_STATUS: "Are you sure you want to delete this order status?",
    REACTIVATE_ORDER_STATUS: "Are you sure you want to reactivate this order status?",
  },
};

export const RefundReasonErrorConstants = {
  ERROR: {
    CODE: "Please enter code.",
    CODE_MAX_LENGTH: "Code should be less than or equal to 100 characters.",
    DESCRIPTION: "Please enter description.",
    DESCRIPTION_MAX_LENGTH: "Description should be less than or equal to 100 characters.",
    IS_FREE_TEXT_ALLOWED: "Please select is free text allowed.",
    IS_ELIGIBLE_FOR_FULL_REFUND: "Please select is eligible for full refund.",
    IS_ELIGIBLE_FOR_PARTIAL_REFUND: "Please select is eligible for partial refund.",
    POST_ORDER_HOUR_LIMIT: "Please enter post order hour limit.",
  },
};

export const DefaultRefundReasonSetupFormData = {
  Code: "",
  Description: "",
  IsFreeTextAllowed: false,
  EligibleForFullRefund: false,
  EligibleForPartialRefund: false,
  PostOrderHourLimit: null,
};

export const OrderSetupRefundReasonHeader: TableHeaderOptions[] = [
  {
    id: "Code",
    name: "Code",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Description",
    name: "Description",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "IsFreeTextAllowed",
    name: "Is Free Text Allowed",
    isSort: true,
    isFilter: true,
    type: "boolean",
  },
  {
    id: "EligibleForFullRefund",
    name: "Eligible For Full Refund",
    isSort: true,
    isFilter: true,
    type: "boolean",
  },
  {
    id: "EligibleForPartialRefund",
    name: "Eligible For Partial Refund",
    isSort: true,
    isFilter: true,
    type: "boolean",
  },
  {
    id: "PostOrderHourLimit",
    name: "Post Order Hour Limit",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const OrderSetupProductTypeHeader: TableHeaderOptions[] = [
  {
    id: "Code",
    name: "Code",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Description",
    name: "Description",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "PaymentLimitPercentAboveCost",
    name: "Payment Limit Percent Above Cost",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "PaymentLimitPercentOfPrice",
    name: "Payment Limit Percent Of Price",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "DefaultPromiseDays",
    name: "Default Promise Days",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const ProductTypeErrorConstants = {
  ERROR: {
    DEFAULT_PROMISE_DAYS: "Please enter default promise days.",
  },
};

export const OrderSetupPromiseDayHeader: TableHeaderOptions[] = [
  {
    id: "OrderType",
    name: "Order Type",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Manufacturer",
    name: "Manufacturer",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "ClsubBrand",
    name: "CL Brand",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "OrderServiceType",
    name: "Spectacle Service Type",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "DistributionCenter",
    name: "DC",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "ProductType",
    name: "Product Type",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "ProductVariant",
    name: "Product",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "PromiseDays",
    name: "Days",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const DefaultPromiseDayData = {
  Id: null,
  OrderTypeId: null,
  ManufacturerId: null,
  ClsubBrandId: null,
  OrderServiceTypeId: null,
  DistributionCenterId: null,
  ProductTypeId: null,
  ProductGroupId: null,
  MasterProductId: null,
  ProductVariantId: null,
  PromiseDays: null,
};

export const PromiseDayErrorConstants = {
  ERROR: {
    DEFAULT_PROMISE_DAYS: "Please enter default promise days.",
  },
};

export const PromiseDayMessageConstants = {
  MESSAGE: {
    DELETE_PROMISE_DAY: "Are you sure you want to delete this promise day?",
    REACTIVATE_PROMISE_DAY: "Are you sure you want to reactivate this promise day?",
  },
};

export const orderHeaders = [
  OrderSetupJobHubRuleHeader,
  OrderSetupLabTypesHeader,
  OrderSetupTenderTypesHeader,
  OrderSetupRefundPaymentTypesHeader,
  OrderSetupCourierServiceProviderTypesHeader,
  OrderSetupRemakeReasonHeader,
  OrderSetupLabCutOutFormulaHeader,
  OrderSetupRxRangeTypesHeader,
  OrderSetupOrderStatusHeader,
  OrderSetupPaymentLimitHeader,
  OrderSetupOrderStatusCodeSeqHeader,
  OrderSetupOrderGroupStatusCodeHeader,
  OrderSetupRefundReasonHeader,
  OrderSetupProductTypeHeader,
  OrderSetupPromiseDayHeader,
];

export const NO_SELECTION_OPTION: SelectOption = {
  Id: 0,
  Code: "Select equivalent cancelled order status",
  Description: "Select equivalent cancelled order status",
};

export const ORDER_JOURNEY_GROUP_CANCELLED_CODE = "Cancelled";
