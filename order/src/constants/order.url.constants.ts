export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";
const UNBXD_SITE_KEY = process.env.NEXT_PUBLIC_UNBXD_SITE_KEY;
const UNBXD_BASE_URL = process.env.NEXT_PUBLIC_UNBXD_BASE_URL;
const UNBXD_API_KEY = process.env.NEXT_PUBLIC_UNBXD_API_KEY;

export const OrderUrlConstants = {
  GET_PRODUCT_DETAIL: BASE_URL_REST_API + "inventory/products/{0}",
  GET_PRODUCT_DETAIL_ASSOCIATE:
    BASE_URL_REST_API + "inventory/user/products/{0}",
  GET_ORDER_PAYMENT_TOKEN: BASE_URL_REST_API + "order/payment/clientToken",
  GET_PATIENT_ORDER_PAYMENT_TOKEN:
    BASE_URL_REST_API + "order/customer/payment/clientToken",
  SUBMIT_ORDER: BASE_URL_REST_API + "order/submit",
  SUBMIT_PATIENT_ORDER: BASE_URL_REST_API + "order/customer/submit",
  SUBMIT_GUEST_ORDER: BASE_URL_REST_API + "order/submit",
  SUBMIT_ORDER_ASSOCIATE: BASE_URL_REST_API + "order/user/submit",
  GET_QR_CODE_URL_AGENT_VIEW: BASE_URL_REST_API + "order/invoices/payment/sms",
  GET_CURRENT_STORE_STOCK_QUANTITY:
    BASE_URL_REST_API + "inventory/products/stockQuantity/{0}/currentStore/{1}",
  GET_ALL_STORE_STOCK_QUANTITY:
    BASE_URL_REST_API +
    "inventory/products/stockQuantity/{0}/selectedStore/{1}",
  GET_PROXIMITY_STORE_STOCK_QUANTITY:
    BASE_URL_REST_API +
    "inventory/products/stockQuantity/{0}/proximityStore/{1}",

  GET_LENS_SELECTION_URL: BASE_URL_REST_API + "inventory/products/lens/{0}",

  GET_PRESCRIPTIONS:
    BASE_URL_REST_API + "patient/{0}/prescriptions/{1}/{2}/Grid",
  GET_PRESCRIPTIONS_BY_ID: BASE_URL_REST_API + "patient/prescriptions/{0}",
  GET_PRESCRIPTIONS_BY_ID_CUSTOMER:
    BASE_URL_REST_API + "patient/Customer/prescriptions/{0}",

  GET_CONTACT_LENS_PRESCRIPTION:
    BASE_URL_REST_API + "patient/Customer/{0}/prescriptions/Grid",

  GET_CONTACT_LENS_PRESCRIPTION_DETAILS:
    BASE_URL_REST_API + "patient/Customer/prescriptions/{0}",

  //lens selection
  FETCH_STEPPER_DATA:
    BASE_URL_REST_API + "inventory/lensSelection/fetch/steps?storeId={0}",
  FETCH_LENS_STEP_DATA: BASE_URL_REST_API + "inventory/lensSelection/{0}",
  GET_ALL_AVAILABLE_PROMOTION:
    BASE_URL_REST_API + "order/promotions/available/view",
  ADD_FAVOURITE_PRODUCT:
    BASE_URL_REST_API +
    "patient/Customer/{0}/PatientFavouriteProductMapping/{1}/{2}",
  DELETE_FAVOURITE_PRODUCT:
    BASE_URL_REST_API + "patient/Customer/PatientFavouriteProduct/{0}",
  GET_PATIENT: BASE_URL_REST_API + "patient/demographic/{0}",
  GET_PATIENT_PROFILE: BASE_URL_REST_API + "patient/Customer/{0}",
  GET_ADDRESS_BY_ZIP: BASE_URL_REST_API + "mastersetup/zip/address",
  GET_PAYMENT_TYPE: BASE_URL_REST_API + "orderSetup/store/{0}/paymenttype",
  TOGGLE_TAX_EXEMPTION: BASE_URL_REST_API + "order/checkout/toggletaxexemption",
  GET_RELATED_PRODUCTS:
    UNBXD_BASE_URL +
    "/" +
    UNBXD_API_KEY +
    "/" +
    UNBXD_SITE_KEY +
    "/search?q=*&page={{page}}&row={{rowPerPage}}&variants={{isVariant}}&variants.count=50",

  //insurance url
  FETCH_INSURANCE_GRID: BASE_URL_REST_API + "managedCare/insuranceData/{0}",
  FETCH_INSURANCE_BY_PATIENT_ID:
    BASE_URL_REST_API + "managedCare/insurancePlan/{0}",
  DELETE_INSURANCE: BASE_URL_REST_API + "managedCare/insuranceData",
  UPDATE_COPAY: BASE_URL_REST_API + "managedCare/insuranceData",
  GET_BENEFIT_SHEET_BY_INSURANCE_PLAN_ID:
    BASE_URL_REST_API + "managedcaresetup/benefitSheet/insurancePlan/{0}",
  GET_RX_OPTIONS:
    BASE_URL_REST_API + "mastersetup/configuration/rxrange/rxrangevalues",
  ADD_OVERRIDE_TERMINAL: BASE_URL_REST_API + "order/cart/overrideterminal",
  DELETE_OVERRIDE_TERMINAL:
    BASE_URL_REST_API + "order/cart/overrideterminal/{0}/{1}",
  CHECKOUT_CONFIRMATION_RECEIPT: BASE_URL_REST_API + "order/user/receipts/{0}",
  CHECKOUT_CONFIRMATION_RECEIPT_PATIENT:
    BASE_URL_REST_API + "order/customer/receipts/{0}",
  CHECKOUT_CONFIRMATION_GUEST:
    BASE_URL_REST_API + "order/customer/receipts?orderGroupId={0}",
  GET_STORE_PRICES:
    BASE_URL_REST_API + "inventory/productPriceCost/storePrices",
  GET_STORE_CLOSING_STATUS: BASE_URL_REST_API + "order/closing/user/isDone/{0}",
  GET_CART_PAYMENT_STATUS: BASE_URL_REST_API + "order/cartPayment/{0}",
  ADD_PROMOTION: BASE_URL_REST_API + "order/promotions/apply",
  ADD_PROMOTION_ASSOCIATE: BASE_URL_REST_API + "order/promotions/user/apply",
  GET_TERMINAL_STATUS_BY_STORE_ID:
    BASE_URL_REST_API + "storesetup/store/terminalIntegrated/{0}",
  SAVE_SHIPPING_MODE_FOR_ASSOCIATE:
    BASE_URL_REST_API + "order/checkout/SaveShippingMode",
  SAVE_SHIPPING_MODE_FOR_PATIENT:
    BASE_URL_REST_API + "order/customer/checkout/SaveShippingMode",
  SAVE_SHIPPING_MODE_FOR_GUEST:
    BASE_URL_REST_API + "order/guest/checkout/SaveShippingMode",
  GET_ALL_APPLICABLE_PROMOTIONS_ASSOCIATE:
    BASE_URL_REST_API + "order/promotions/applicable/user/{0}?isForStore={1}",
  GET_ALL_APPLICABLE_PROMOTIONS:
    BASE_URL_REST_API + "order/promotions/applicable/{0}?isForStore={1}",
  REMOVE_PROMOTIONS: BASE_URL_REST_API + "order/promotions/remove",
  TOGGLE_STOCK_CHOICE: BASE_URL_REST_API + "order/cart/{0}/{1}",
  UPDATE_ISRECURRING_ORDER:
    BASE_URL_REST_API + "order/cart/updateIsRecurring/{0}/{1}",
  GET_APPLIED_PROMOTIONS_ON_CART_FOR_PATIENT:
    BASE_URL_REST_API + "order/promotions/applied/{0}",
  ADD_CREDIT_FOR_CART: BASE_URL_REST_API + "order/checkout/ApplyCredit",
  REMOVE_CREDIT: BASE_URL_REST_API + "order/checkout/RemoveCredit/{0}/{1}",
  ADD_LENS_WARRANTY: BASE_URL_REST_API + "order/cart/addItemsToOrder/{0}/{1}",
  GET_LOYALTY_CLUBS: BASE_URL_REST_API + "inventory/products/loyalty/{0}",
  GET_MANAGER_DICOUNT_CONFIG:
    BASE_URL_REST_API + "order/promotions/manager/config",
  CREATE_PATIENT_WHILE_CHECKOUT:
    BASE_URL_REST_API + "Patient/GuestOrderPatient/Create",
  SAVE_RX_OVERRIDE_TYPE_OPTION_PATIENT:
    BASE_URL_REST_API + "order/customer/cart/saveRxOverride",
  SAVE_RX_OVERRIDE_TYPE_OPTION_ASSOCIATE:
    BASE_URL_REST_API + "order/cart/saveRxOverride",
  GET_RX_OVERRIDE_TYPE_OPTION_GUEST:
    BASE_URL_REST_API + "order/guest/cart/saveRxOverride",
  UPDATE_COPAY_AS_PLAN_SETUP:
    BASE_URL_REST_API + "managedcare/insuranceData/patientResponsibility",

  GET_CART_RX_LIST_FOR_GUEST:
    BASE_URL_REST_API +
    "order/guest/{cartId}/prescriptions/{isSpectacleRx}/Grid",
  UPDATE_PATIENT_DETAILS: BASE_URL_REST_API + "patient/Customer",
};

export const availableRebatesUrlConstants = {
  GET_AVAILABLE_REBATES:
    BASE_URL_REST_API + "ordersetup/clRebate/availableRebates",
};

export const contactLensRebatesUrls = {
  GET_PRODUCT_LIST:
    BASE_URL_REST_API +
    "orderSetup/clRebate/masterProductSubBrand/{filterText}",
  GET_REBATE_DETAILS: BASE_URL_REST_API + "orderSetup/clRebate/calculate",
};
