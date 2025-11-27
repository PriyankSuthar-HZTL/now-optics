import { cartDataType, orderDataType } from "@/types/Cart.types";

export const FORM_ERROR_MESSAGES = {
  INVALID_NAME: "Please enter name",
  INVALID_DOB: "Please enter valid date of birth",
  INVALID_ADDRESS1: "Please enter address",
  INVALID_ADDRESS2: "Please enter address",
  INVALID_NUMBER: "Please enter valid number",
  INVALID_APARTMENTNUMBER: "Please enter apartment number",
  INVALID_EMAIL: "Please enter valid Email",
  INVALID_ZIPCODE: "Please enter valid Zip code",
  INVALID_CITY: "Please enter city",
  INVALID_FIRSTNAME: "Please enter first name",
  INVALID_LASTNAME: "Please enter last name",
  INVALID_CREDIT_AVAILABLE: "Please enter amount less than credit available",
  INVALID_GENDER: "Please select gender"
};

export const ASSOCIATE_PAYMENT_METHOD_TYPE = {
  COLLECT_BALANCE: "COLLECT_BALANCE",
  OVERRIDE_TERMINAL: "OVERRIDE_TERMINAL",
};

export const PATIENT_PAYMENT_METHOD_TYPE = {
  CARD: "CARD",
  PAYPAL: "PAYPAL",
};

export const monthOptions = [
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "10",
  "11",
  "12",
];

export const orderData: orderDataType = {
  Id: "",
  CartId: "",
  PatientId: null,
  CreatedByStoreId: 0,
  CreatedForStoreId: 0,
  OrderCategoryId: null,
  RemakeReasonId: null,
  AppointmentId: null,
  IsTaxExempted: false,
  //TODO: Update total amount on Cart API integration
  TotalAmount: 100,
  paymentMethodNonce: "",
  Orders: [],
};

export const orderDataFormat: cartDataType = {
  Id: null,
  OrderTypeId: 0,
  ParentOrderId: null,
  ShippingModeId: 0,
  LensTypeId: null,
  LensSubTypeId: null,
  RXOverrideTypeId: null,
  PatientInsurancePlanId: null,
  Prescription: {
    PrescriptionId: null,
    RightSphere: null,
    LeftSphere: null,
    RightCylinder: null,
    LeftCylinder: null,
    RightAxis: null,
    LeftAxis: null,
    RightAdd: null,
    LeftAdd: null,
    RightMonoPd: null,
    LeftMonoPd: null,
    RightPin: null,
    LeftPin: null,
    RightPup: null,
    LeftPup: null,
  },
  //Not present on FE right noe
  POF: {
    Id: null,
    ManufacturerId: null,
    ProductName: null,
    EyeSize: 0,
    FrameTypeId: 0,
    Bridge: 0,
    VerticalLensHeight: null,
    EffectiveDiameter: 0,
    FrameMaterialId: 0,
    Temple: 0,
    FrameMountId: 0,
    FrameId: 0,
    Color: null,
    POFImageFileId: null,
    IsHoldPOF: null,
  },
  LineItems: [
    {
      Id: null,
      MasterProductId: null,
      ProductVariantId: 0,
      Eye: null,
      CopayAmount: null,
      Quantity: 0,
    },
  ],
  CartPromotions: [1, 2, 3, 4],
  LoyaltyClubs: [101, 102, 103],
};
