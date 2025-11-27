export const productTypeConstants = {
  GLASS: "GLASS",
  CONTACT: "CONTACT",
  SUN_GLASS: "SUN_GLASS",
};

export const productTypeCode = {
  FRAME: "FR",
  OTC: "OTC",
  CONTACT: "CL",
  EXAM: "EX",
  LOYALTY: "LP",
  OC: "OC",
  POF: "POF",
  PSF: "PSF",
};

export const orderCategoryCode = {
  REMAKE: "R",
  EXCHANGE: "E"
};

export const imageViewType = {
  LEFT: "left",
  RIGHT: "right",
  FRONT: "front",
  BACK: "back",
};

export const otcProductType = "OC";

export const orderTypeCode = {
  EXAM: {
    id: 1,
    description: "Exam",
    code: "EX",
  },
  SPECTACLE: {
    id: 2,
    description: "Spectacle",
    code: "SP",
  },
  CONTACT: {
    id: 3,
    description: "Contact Lens",
    code: "CL",
  },
  OTC: {
    id: 4,
    description: "OTC",
    code: "OC",
  },
  LOYALTY_CLUB: {
    id: 5,
    description: "Loyalty Club",
    code: "LC",
  },
  WARRANTY: {
    id: 6,
    description: "Warranty",
    code: "WR",
  },
};

export const ShippingModeId = {
  PICKUP: 204,
  SHIPPING_TO_PATIENT: 205,
};

export const ShippingModeCode = {
  PICKUP: "Pickup",
  SHIPPING_TO_PATIENT: "ShippingToPatient",
};

export const EyeGlassRxHeader = [
  {
    id: "Select",
    name: "",
    isSort: false,
    isFilter: false,
  },
  {
    id: "Date",
    name: "Date",
    isSort: true,
    isFilter: false,
  },
  {
    id: "ExpirationDate",
    name: "Expiration Date",
    isSort: true,
    isFilter: false,
  },
  {
    id: "RxType",
    name: "RX Type",
    isSort: true,
    isFilter: true,
  },
  {
    id: "SourceType",
    name: "Type",
    isSort: true,
    isFilter: true,
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
  },
];

export const RxGridInGuestCart = [
  {
    id: "Select",
    name: "",
    isSort: false,
    isFilter: false,
  },
  {
    id: "pair",
    name: "Copy Rx",
    isSort: false,
    isFilter: false,
  },
  {
    id: "ExpirationDate",
    name: "Expiration Date",
    isSort: false,
    isFilter: false,
  },
  {
    id: "RxType",
    name: "RX Type",
    isSort: false,
    isFilter: false,
  },
  {
    id: "SourceType",
    name: "Type",
    isSort: false,
    isFilter: false,
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
  },
];

export const stockQuantityHeader = [
  {
    id: "StoreNumber",
    name: "Store No",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "StoreLocation",
    name: "Store Location",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "StoreQuantity",
    name: "Store Quantity",
    isSort: true,
    isFilter: true,
    type: "string",
  },
];

export const Product_Detail_Errors = {
  Select_Color: "Please select color",
  CLOSE_PRESCRIPTION_MODEL:
    "All unsaved changes will be lost if you exit. Are you sure?",
};

export const PRICE_BREAKUP_TABLE_HEADER = [
  {
    id: "retailPrice",
    name: "Retail Price",
    spaceSM: 2,
    spaceXS: 3,
  },
  {
    id: "savings",
    name: "Savings",
    spaceSM: 2,
    spaceXS: 2,
  },
  {
    id: "totalAfterSavings",
    name: "Total After Savings",
    spaceSM: 3,
    spaceXS: 3,
  },
];

export const ITEM_NUMBER = {
  STANTON_CASE: "1301145",
};
