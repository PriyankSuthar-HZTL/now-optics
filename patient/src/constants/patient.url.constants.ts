export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const PatientUrlConstants = {
  // My Account URLs
  GET_MY_ACCOUNT_PROFILE: BASE_URL_REST_API + "patient/Customer/{0}",
  GET_PROFILE_PICTURE:
    BASE_URL_REST_API + "patient/Customer/{0}/ProfilePicture",
  GET_MY_ACCOUNT_PATIENT_RELATIONSHIPS:
    BASE_URL_REST_API + "patient/Customer/{0}/MyAccountPatientRelationship",
  GET_MY_ACOOUNT_COMMUNICATION_PREFERENCES:
    BASE_URL_REST_API + "patient/Customer/{0}/CommunicationPreferences",
  DELETE_PROFILE_PICTURE:
    BASE_URL_REST_API + "patient/Customer/{0}/ProfilePicture",
  UPDATE_PROFILE_PICTURE:
    BASE_URL_REST_API + "patient/Customer/{0}/ProfilePicture",
  GET_MY_ACCOUNT_APPOINTMENTS:
    BASE_URL_REST_API + "Appointment/Customer/Patient/{0}",
  CANCEL_MY_ACCOUNT_APPOINTMENT:
    BASE_URL_REST_API + "Appointment/Customer/{0}/CancelAppointment",
  UPDATE_MY_ACCOUNT_PROFILE: BASE_URL_REST_API + "patient/Customer",
  SAVE_UPDATE_MY_ACCOUNT_ADDRESS:
    BASE_URL_REST_API + "patient/Customer/Address",
  MY_ACCOUNT_VERIFY_OTP: BASE_URL_REST_API + "patient/Customer/PatientOTP",
  MY_ACCOUNT_RESEND_OTP:
    BASE_URL_REST_API + "patient/Customer/PatientOTP/resend",
  MY_ACCOUNT_FAVORITES:
    BASE_URL_REST_API +
    "patient/Customer/{0}/PatientFavouriteProducts/Store/{1}",
  MY_ACCOUNT_ORDER_HISTORY:
    BASE_URL_REST_API + "Order/Customer/Patient/{0}/OrderGroup/Grid",
  GET_MY_ACCOUNT_PRESCRIPTIONS:
    BASE_URL_REST_API + "patient/Customer/{0}/prescriptions/Grid",
  UPDATE_MY_ACCOUNT_COMMUNICATION_PREFERENCES:
    BASE_URL_REST_API +
    "patient/Customer/{0}/UpdateMarketMessageCommunicationPreference",
  DELETE_MY_ACCOUNT_PRESCRIPTION:
    BASE_URL_REST_API + "patient/Customer/prescriptions/{0}",
  VIEW_MY_ACCOUNT_PRESCRIPTION:
    BASE_URL_REST_API + "patient/Customer/PatientPaperCapture/{0}",
  DELETE_MY_ACCOUNT_FAVORITE:
    BASE_URL_REST_API + "patient/Customer/PatientFavouriteProduct/{0}",
  GET_ORDER_RECEIPT: BASE_URL_REST_API + "order/customer/receipts/{0}",
  GET_RX_OPTIONS:
    BASE_URL_REST_API + "mastersetup/configuration/rxrange/rxrangevalues",
  GET_BASE_CURVE_OPTIONS:
    BASE_URL_REST_API + "patient/prescriptions/BaseCurveDiameterContactRx",
  ADD_MY_ACCOUNT_PRESCRIPTION:
    BASE_URL_REST_API + "patient/Customer/prescriptions",
  GET_MY_ACCOUNT_EXAMINATION_SUMMARY:
    BASE_URL_REST_API +
    "patient/Customer/PatientPaperCapture/AfterVisitSummary/{0}/Grid",
  GET_MY_ACCOUNT_EXAMINATION_SUMMARY_PDF:
    BASE_URL_REST_API +
    "patient/Customer/PatientPaperCapture/AfterVisitSummary/{0}",
  ADD_PRESCRIPTION_PAPER_CAPTURE:
    BASE_URL_REST_API + "patient/Customer/PatientPaperCapture/rx",
  GET_MY_ACCOUNT_LOYALTY_CLUB_DETAILS:
    BASE_URL_REST_API + "order/myAccount/LoyaltyClubDetails/{0}",
  GET_PAST_REDEEMED_FRAME_CLUB_DETAILS:
    BASE_URL_REST_API + "order/myAccount/pastRedeemedFrameClubDetails/{0}",
  GET_PAST_REDEEMED_CONTACT_CLUB_DETAILS:
    BASE_URL_REST_API + "order/myAccount/pastRedeemedContactsClubDetails/{0}",
  GET_CUSTOMER_PRESCRIPTIONS_BY_ID:
    BASE_URL_REST_API + "patient/Customer/prescriptions/{0}",
  REPEAT_MY_ACCOUNT_ORDER: BASE_URL_REST_API + "order/customer/repeatorder",
  UNLINK_MY_ACCOUNT_PATIENT_RELATIONSHIP:
    BASE_URL_REST_API + "patient/Customer/UnlinkPatientRelationship",
  GET_MY_ACCOUNT_EYEWEAR_PROTECTION_PLAN:
    BASE_URL_REST_API + "order/myAccount/EyeWearProtectionPlans/grid",
  SAVE_GUEST_RX_PAPER_CAPTURE:
    BASE_URL_REST_API + "patient/Anonymous/PatientPaperCapture/rx",

  // Patient Notes URLs
  GET_NOTES: BASE_URL_REST_API + "patient/{0}/Note/FilterView/{1}/Grid",
  GET_COMMENTS: BASE_URL_REST_API + "patient/Note/{0}/Comments",
  DELETE_NOTE: BASE_URL_REST_API + "patient/Note/{0}",
  ADD_NEW_NOTE: BASE_URL_REST_API + "patient/Note",
  ARCHIVE_NOTE: BASE_URL_REST_API + "patient/Note/{0}/{1}",
  ADD_NOTES_COMMENTS: BASE_URL_REST_API + "patient/NoteComment",
  GET_NOTES_CATEGORY: BASE_URL_REST_API + "mastersetup/patientnotecategory",
  GET_DOCTOR_CONSULTATION_PATIENT_NOTES:
    BASE_URL_REST_API + "patient/patientdrconsultation/grid",

  //Patient Relationship URLs
  GET_PATIENT_RELATIONSHIPS:
    BASE_URL_REST_API + "patient/PatientRelationship/Grid?patientId={0}",
  UNLINK_PATIENT_RELATIONSHIP:
    BASE_URL_REST_API + "patient/UnlinkPatientRelationship",
  VALIDATE_UNLINK_PATIENT_RELATIONSHIP:
    BASE_URL_REST_API + "patient/ValidateUnlinkRelationship",
  BASIC_SEARCH: BASE_URL_REST_API + "patient/Search/{0}",
  ADD_RELATIONSHIP: BASE_URL_REST_API + "patient/PatientRelationship",
  PATIENT_RELATIONSHIP_SEND_OTP:
    BASE_URL_REST_API + "patient/PatientRelationship/RelationSendOtp",
  PATIENT_RELATIONSHIP_VALIDATE_OTP:
    BASE_URL_REST_API + "patient/RelationshipValidateOtp",
  GET_PATIENT_RELATIONSHIP_BY_ID:
    BASE_URL_REST_API + "patient/{0}/PatientRelationship/{1}",
  UPDATE_PATIENT_RELATIONSHIP:
    BASE_URL_REST_API + "patient/PatientRelationship",
  VALIDATE_OTP_UPDATE_RELATIONSHIP_CONSENT:
    BASE_URL_REST_API + "patient/ValidateOtpUpdateRelationshipConsent",

  // Patient Demographics URLs
  GET_PATIENT: BASE_URL_REST_API + "patient/demographic/{0}",
  SAVE_PATIENT_INFORMATION: BASE_URL_REST_API + "patient/Update",
  SAVE_PATIENT_ADDRESS: BASE_URL_REST_API + "patient/Address",
  GET_ADDRESS_BY_ZIP: BASE_URL_REST_API + "mastersetup/zip/address",
  VERIFY_OTP: BASE_URL_REST_API + "patient/patientOTP",
  RESEND_OTP: BASE_URL_REST_API + "patient/patientOTP/resend",

  // Patient Communication URLs
  GET_PREFERENCE: BASE_URL_REST_API + "patient/{0}/CommunicationPreference",
  UPDATE_MARKET_MESSAGE:
    BASE_URL_REST_API +
    "patient/{0}/updateMarketMessageCommunicationPreference",
  GET_MARKET_MESSAGES:
    BASE_URL_REST_API + "patient/{0}/CommunicationPreferenceJournal/{1}",
  GET_ACTIVITY: BASE_URL_REST_API + "patient/{0}/CommunicationLog/Grid",

  // Patient Insurance URLs
  GET_ALL_INURANCE: BASE_URL_REST_API + "patient/{0}/Insurance/{1}/Grid",
  GET_INSURANCE_CARRIERS_BY_STORE_ID:
    BASE_URL_REST_API + "ManagedCareSetup/insuranceCarrier/store/{0}?type={1}",
  GET_INSURANCE_PLANS_BY_CARRIER_ID:
    BASE_URL_REST_API + "ManagedCareSetup/insurancePlan/{0}/{1}",
  GET_INSURANCE_CARRIER_CREDENTIAL_BY_INSURANCE_CARRIER_AND_STORE:
    BASE_URL_REST_API + "ManagedCareSetup/insuranceCarrierCredential/{0}/{1}",
  GET_ALL_MASTER_LOOKUP_BY_LOOKUP_TYPE:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/{0}",
  GET_ALL_ACTIVE_PAPER_CAPTURE_SUB_CATEGORIES:
    BASE_URL_REST_API + "mastersetup/paperCaptureSubcategory/grid/{0}",
  ADD_PAPER_CAPTURE: BASE_URL_REST_API + "patient/{0}/PatientPaperCapture",
  GET_SCANNED_FILES:
    BASE_URL_REST_API + "patient/Store/{0}/PatientPaperCapture/ScannedFile",
  ADD_INSURANCE: BASE_URL_REST_API + "patient/Insurance",
  GET_INSURANCE_BY_ID: BASE_URL_REST_API + "patient/Insurance/{0}",
  UPDATE_INSURANCE: BASE_URL_REST_API + "patient/Insurance",
  DELETE_INSURANCE: BASE_URL_REST_API + "patient/Insurance/{0}",
  GET_BENEFIT_SHEET_BY_INSURANCE_PLAN_ID:
    BASE_URL_REST_API + "managedcaresetup/benefitSheet/insurancePlan/{0}",
  GET_INSURANCE_CARRIER_EXPIRATION_DATE:
    BASE_URL_REST_API +
    "patient/Insurance/InsuranceCarrierExpirationDate/{0}/{1}",

  // Patient Appointments URLs
  GET_APPOINTMENTS: BASE_URL_REST_API + "Appointment/patient/{0}/grid",
  GET_APPOINTMENT_HISTORY: BASE_URL_REST_API + "Appointment/{0}/Journal/grid",

  // Paper Capture URLs
  GET_PAPER_CAPTURE: BASE_URL_REST_API + "patient/{0}/PatientPaperCapture",
  GET_PAPER_CAPTURE_DETAILS:
    BASE_URL_REST_API + "patient/{0}/PatientPaperCapture/{1}",
  DELETE_PAPER_CAPTURE:
    BASE_URL_REST_API + "patient/{0}/PatientPaperCapture/{1}",
  UPDATE_PAPER_CAPTURE: BASE_URL_REST_API + "patient/{0}/PatientPaperCapture",

  //Order URLs
  GET_ORDER_GROUP: BASE_URL_REST_API + "Order/Patient/{0}/OrderGroup/Grid",
  GET_PRODUCT_ORDER: BASE_URL_REST_API + "order/Patient/{0}/ProductOrder/Grid",

  // Cart URLs
  GET_CART_ITEMS: BASE_URL_REST_API + "order/cart/{0}/{1}",
  DELETE_CART_ITEM: BASE_URL_REST_API + "order/cart/{0}",
  GET_ORDER_GROUP_RECEIPT: BASE_URL_REST_API + "order/user/receipts/{0}",
  GET_JOBSHEET_PRODUCT_ORDER: BASE_URL_REST_API + "order/OrderJobSheet/{0}",

  //associate URls
  GET_LOYALTY_CLUBS: BASE_URL_REST_API + "inventory/products/loyalty/{0}",
  GET_LOYALTY_CLUB_ORDER:
    BASE_URL_REST_API + "order/Patient/{0}/lensWarranty/Grid",
  GET_LOYALTY_CLUB_ORDER_GROUP:
    BASE_URL_REST_API + "order/Patient/{0}/OrderGroup/frameClub/Grid",
  GET_LOYALTY_CONCACT_CLUB:
    BASE_URL_REST_API + "order/Patient/{0}/OrderGroup/contactClub/Grid",

  // Receipt URLs
  GET_RECEIPTS: BASE_URL_REST_API + "order/receipts/{0}",
  EMAIL_RECEIPT:
    BASE_URL_REST_API + "patCommSetup/MyAccount/OrderGroupReceiptEmail",
  GET_RECEIPT: BASE_URL_REST_API + "order/user/receipts/{0}",

  // RX URLs
  GET_PRESCRIPTIONS:
    BASE_URL_REST_API + "patient/{0}/prescriptions/{1}/{2}/Grid",
  DELETE_PRESCRIPTIONS: BASE_URL_REST_API + "patient/prescriptions/{0}",
  GET_PRESCRIPTIONS_BY_ID: BASE_URL_REST_API + "patient/prescriptions/{0}",
  ADD_PRESCRIPTION: BASE_URL_REST_API + "patient/prescriptions",
  UPDATE_PRESCRIPTION: BASE_URL_REST_API + "patient/prescriptions",
  ADD_PATIENT_PRESCRIPTION_PAPER_CAPTURE:
    BASE_URL_REST_API + "patient/prescriptions",
  ADD_PATIENT_RX_PAPER_CAPTURE:
    BASE_URL_REST_API + "patient/{0}/PatientPaperCapture/rx",
  EMAIL_RX: BASE_URL_REST_API + "patCommSetup/MyAccount/RxEmail",
  GET_ALL_BRAND_LIST: BASE_URL_REST_API + "inventory/RxRanges",
  GET_RX_RANGE_BASED_ON_BRANDID_ITEMNUMBER:
    BASE_URL_REST_API + "inventory/RxRange/{0}/{1}/{2}/{3}",
  VERIFY_USER_HAS_IN_HOUSE_PX:
    BASE_URL_REST_API + "patient/Customer/prescriptions/ehr/{0}",

  // Patient Overview URLs
  GET_PATIENT_OVERVIEW: BASE_URL_REST_API + "patient/{0}/Overview",
  PATIENT_COMM_ACTIVATE_ACCOUNT:
    BASE_URL_REST_API + "patCommSetup/MyAccount/ActivateAccount/{0}/{1}",
  GET_LOYALTY_CLUB_DETAILS:
    BASE_URL_REST_API + "order/patientOverview/LoyaltyClubDetails/{0}",
  GET_PAST_REDEEMED_FRAME_DETAILS:
    BASE_URL_REST_API +
    "order/patientOverview/pastRedeemedFrameClubDetails/{0}",
  GET_PAST_REDEEMED_CONTACTS_DETAILS:
    BASE_URL_REST_API +
    "order/patientOverview/pastRedeemedContactsClubDetails/{0}",
  GET_PATIENT_ALERTS: BASE_URL_REST_API + "patient/{0}/Note/Alerts",
  GET_FAVORITES_CART_ITEMS:
    BASE_URL_REST_API + "patient/{0}/PatientFavouriteProducts/Store/{1}",
  GET_PRODUCT_RECOMMENDATIONS:
    BASE_URL_REST_API + "patient/{0}/ProductRecommendations/Store/{1}",
  GET_PATIENT_CREDIT_GRID: BASE_URL_REST_API + "patient/{0}/patientCredit/Grid",
  ADD_PATIENT_CREDIT: BASE_URL_REST_API + "patient/patientCredit",
  GET_PATIENT_ORDERS: BASE_URL_REST_API + "order/patient/{0}/search/{1}",
  ADD_TRANSFER_LOYALTY_CLUB: BASE_URL_REST_API + "order/transferLoyaltyClub",
  ADD_TO_FAVORITES:
    BASE_URL_REST_API +
    "patient/Customer/{0}/PatientFavouriteProductMapping/{1}/{2}",
  GET_OVERVIEW_FRAMECLUB_DETAILS:
    BASE_URL_REST_API + "order/patientOverview/FrameClubDetails/{0}",
  GET_PATIENT_EYEWEAR_PROTECTION_PLAN:
    BASE_URL_REST_API + "order/patientOverview/EyeWearProtectionPlans/{0}/grid",

  // jobsheets
  GET_ALL_JOBSHEETS: BASE_URL_REST_API + "Order/OrderJobSheet",
  GET_REFUND_TYPE_WITH_AMOUNT:
    BASE_URL_REST_API + "orderSetup/refundtype/refunds/",
  PROCESS_WRITEOFF: BASE_URL_REST_API + "order/WriteOff/",
  OVERRIDE_TERMINAL: BASE_URL_REST_API + "order/overrideTerminal/",
  GET_PAYMENT_BY_ORDER_GROUP: BASE_URL_REST_API + "order/orderGroupPayment/",
  GET_PAYMENT_DETAILS:
    BASE_URL_REST_API + "order/OrderGroup/{0}/payment/details",
  UPDATE_PAYMENT_TYPE: BASE_URL_REST_API + "order/OrderGroupPayment/{0}/{1}",
  GET_PAYMENT_TYPE: BASE_URL_REST_API + "orderSetup/store/{0}/paymenttype",
  COLLECT_BALANCE: BASE_URL_REST_API + "order/user/submit",
  GET_REFUND_BY_ORDER_GROUP: BASE_URL_REST_API + "order/Refund/",
  PROCESS_REFUND: BASE_URL_REST_API + "order/Refund/",
  OVERRIDE_TERMINAL_REFUND: BASE_URL_REST_API + "order/refund/overrideterminal",
  REFUND_REASON: BASE_URL_REST_API + "orderSetup/refundreason",
  REFUND_DETAILS: BASE_URL_REST_API + "order/refundDetails/",
  REFUND_HISTORY: BASE_URL_REST_API + "order/refund/grid/",
  PROCESS_PAYMENT:
    BASE_URL_REST_API + "order/UpdateOrderGroupStatusToProcessed/",
  UNLOCK_PATIENT_ACCOUNT: BASE_URL_REST_API + "patient/UnlockAccount/{0}",

  GET_PATIENT_LIST_CONFIG_FOR_PAPER_CAPTURE_REQUIRED:
    BASE_URL_REST_API + "mastersetup/configuration/code/{0}",
  GET_PAYMENT_REFUND_STATUS:
    BASE_URL_REST_API + "order/ordergroup/paymentrefund/status/{0}/{1}",

  // Easy reorder urls
  GET_EASY_REORDER_MY_ACCOUNT:
    BASE_URL_REST_API + "order/easyReOrder/subscriptions/patient/{0}/grid",
  GET_EASY_REORDER_ASSOCIATE:
    BASE_URL_REST_API + "order/easyReOrder/subscriptions/{0}/grid",
  GET_EASY_REORDER_DETAILS_BY_ID_CUSTOMER:
    BASE_URL_REST_API + "order/easyReOrder/subscription/patient/{0}/{1}",
  GET_EASY_REORDER_DETAILS_BY_ID_ASSOCIATE:
    BASE_URL_REST_API + "order/easyReOrder/subscription/{0}",
  GET_AUTOSHIP_FREQUENCIES:
    BASE_URL_REST_API + "inventory/easyReOrder/frequency",
  GET_EASY_REORDER_PAYMENT_TOKEN:
    BASE_URL_REST_API + "order/payment/clientToken",
  GET_CUSTOMER_EASY_REORDER_PAYMENT_TOKEN:
    BASE_URL_REST_API + "order/customer/payment/clientToken",
  CANCEL_EASY_REORDER_SUBSCRIPTION_ASSOCIATE:
    BASE_URL_REST_API + "order/easyReOrder/subscription/cancel",
  CANCEL_EASY_REORDER_SUBSCRIPTION_CUSTOMER:
    BASE_URL_REST_API + "order/patient/easyReOrder/subscription/cancel",
  UPDATE_EASY_REORDER_RX_CUSTOMER:
    BASE_URL_REST_API +
    "order/patient/easyReOrder/subscription/prescription/update",
  UPDATE_EASY_REORDER_RX_ASSOCIATE:
    BASE_URL_REST_API + "order/easyReOrder/subscription/prescription/update",
  UPDATE_EASY_REORDER_FREQUENCY_ASSOCIATE:
    BASE_URL_REST_API + "order/easyReOrder/subscription/frequency/update",
  UPDATE_EASY_REORDER_FREQUENCY_CUSTOMER:
    BASE_URL_REST_API +
    "order/patient/easyReOrder/subscription/frequency/update",
  UPDATE_EASY_REORDER_SHIPPING_ADDRESS_CUSTOMER:
    BASE_URL_REST_API + "order/patient/easyReOrder/subscription/address/update",
  UPDATE_EASY_REORDER_SHIPPING_ADDRESS_ASSOCIATE:
    BASE_URL_REST_API + "order/easyReOrder/subscription/address/update",
  UPDATE_EASY_REORDER_SUBSCRIPTION_QUANTITY_CUSTOMER:
    BASE_URL_REST_API +
    "order/patient/easyReOrder/subscription/quantity/update",
  UPDATE_EASY_REORDER_SUBSCRIPTION_QUANTITY_ASSOCIATE:
    BASE_URL_REST_API + "order/easyReOrder/subscription/quantity/update",
  UPDATE_EASY_REORDER_SUBSCRIPTION_PACKSIZE_CUSTOMER:
    BASE_URL_REST_API +
    "order/patient/easyReOrder/subscription/packSize/update",
  UPDATE_EASY_REORDER_SUBSCRIPTION_PACKSIZE_ASSOCIATE:
    BASE_URL_REST_API + "order/easyReOrder/subscription/packsize/update",
  UPDATE_EASY_REORDER_SUBSCRIPTION_PAYMENT_METHOD_CUSTOMER:
    BASE_URL_REST_API +
    "order/patient/easyReOrder/subscription/paymentMethod/update",
  GET_EASY_REORDER_ORDER_GROUP_DETAILS: BASE_URL_REST_API + "order/patient/easyreorder/subscriptions/{orderGroupId}",
  EASY_REORDER_SUBMIT : BASE_URL_REST_API + "order/patient/easyreorder/subscriptions"
};
