export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";
export const SetupUrlConstants = {
  SETUP_GET_ALL_ROLES: BASE_URL_REST_API + "usersetup/role",
  SETUP_GET_ALL_ROLES_WITH_GRID: BASE_URL_REST_API + "usersetup/role/grid",
  DELETE_ROLE: BASE_URL_REST_API + "usersetup/role/",
  SETUP_ACTIVATE_ROLE: BASE_URL_REST_API + "usersetup/role/",
  SETUP_UPDATE_ROLE: BASE_URL_REST_API + "usersetup/role",
  SETUP_ADD_ROLE: BASE_URL_REST_API + "usersetup/role",
  SETUP_ALL_MENUS_BY_ROLE: BASE_URL_REST_API + "usersetup/role/{1}/menu",
  SETUP_ADD_MENU_TO_ROLE: BASE_URL_REST_API + "usersetup/menu",
  SETUP_SUBMENUS_BY_MENU_AND_ROLE:
    BASE_URL_REST_API + "usersetup/role/{1}/submenu/{0}",
  SETUP_GET_ALL_ACTIONS_BY_ROLE_AND_SUBMENU:
    BASE_URL_REST_API + "usersetup/role/{1}/submenu/{0}/actions",
  SETUP_ADD_ACTION_TO_ROLE: BASE_URL_REST_API + "usersetup/actions",
  SETUP_PERMISSION_URL: BASE_URL_REST_API + "usersetup/permissions",
  GET_FUTURE_DAY_RESTRICTION:
    BASE_URL_REST_API + "mastersetup/configuration/code/{0}", //Code
  GET_ALL_MASTER_LOOKUP_BY_TYPE:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/{0}", //type

  // Device Urls
  GET_ALL_STORE_DEVICE_WITH_GRID:
    BASE_URL_REST_API + "storesetup/storeDevice/grid",
  GET_STORE_DEVICE_BY_ID: BASE_URL_REST_API + "storesetup/storeDevice/{0}",
  UPDATE_STORE_DEVICE: BASE_URL_REST_API + "storesetup/storeDevice",
  ADD_NEW_STORE_DEVICE: BASE_URL_REST_API + "storesetup/storeDevice",
  REMOVE_ALL_DEFAULT_STORE_DEVICE:
    BASE_URL_REST_API + "storesetup/updatedefaultstoredevice/{id}",
  UPDATE_REFUND_STORE_DEVICE: BASE_URL_REST_API + "storesetup/storeDevice/{id}",
  UPDATE_DEFAULT_SERIAL_NUMBER:
    BASE_URL_REST_API + "storesetup/storeDevice/updateDefaultSerial/{id}",

  // User Setup Urls
  GET_ALL_USER_SETUP_USER_TABLE_WITH_GRID:
    BASE_URL_REST_API + "usersetup/user/grid",
  USER_SETUP_REMOVE_USER: BASE_URL_REST_API + "usersetup/user/{id}",

  // Store Urls
  GET_ALL_STORE_WITH_GRID: BASE_URL_REST_API + "storesetup/store/grid",
  STORE_REMOVE_STORE: BASE_URL_REST_API + "storesetup/store/{id}",
  GET_ALL_COMPANY_TYPE: BASE_URL_REST_API + "storesetup/companycategory",
  GET_ALL_STORE_BRAND: BASE_URL_REST_API + "storesetup/brand",
  GET_ALL_MARKETING_DMA: BASE_URL_REST_API + "storesetup/marketingdma",
  GET_ALL_TAX_ENTITY: BASE_URL_REST_API + "storesetup/taxEntity",
  GET_ALL_STORE_STATUS:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/StoreStatus",
  GET_ALL_STORE_TYPE:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/StoreType",
  GET_ALL_STORE_LANGUAGE:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/LanguageType",
  GET_ALL_ASSOCIATED_STORES: BASE_URL_REST_API + "storesetup/store/{id}",
  GET_ALL_STORE_DISTRICT: BASE_URL_REST_API + "storesetup/district",
  GET_ALL_STORE_ORDER_TYPE: BASE_URL_REST_API + "ordersetup/ordertype",
  GET_ALL_PROXIMITY_STORES_BY_TEXT:
    BASE_URL_REST_API + "storesetup/store/proximityStore/{inputText}",
  GET_USER_BY_USERNAME:
    BASE_URL_REST_API + "usersetup/user/dropdown/{username}",
  GET_ALL_PHONE_NUMBER_TYPE:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/PhoneType",
  GET_ALL_COUNTRY_ISD_CODE:
    BASE_URL_REST_API + "mastersetup/country/countryCode",
  GET_ALL_STORE_LAB_TYPE: BASE_URL_REST_API + "orderSetup/labtype",
  GET_ADDRESS_BY_ZIP: BASE_URL_REST_API + "mastersetup/zip/address",
  ADD_STORE: BASE_URL_REST_API + "storesetup/store",
  RESTORE_STORE: BASE_URL_REST_API + "storesetup/store/{id}",
  GET_TENDER_TYPE_DROPDOWN: BASE_URL_REST_API + "ordersetup/tendertype",
  GET_LAB_BY_TEXT: BASE_URL_REST_API + "storesetup/store/lab/{inputText}",
  GET_STORE_LOCATOR_BY_ID:
    BASE_URL_REST_API + "storesetup/storelocator/sections/{id}",
  GET_STORE_DETAILS_BY_ID:
    BASE_URL_REST_API + "storesetup/store/storedetail/{id}",
  GET_STORE_NOTES: BASE_URL_REST_API + "storesetup/store/storenote/",
  UPDATE_STORE_DETAILS: BASE_URL_REST_API + "storesetup/store",
  UPDATE_STORE_CONTACT_DETAILS:
    BASE_URL_REST_API + "storesetup/store/storeaddress",
  UPDATE_STORE_PHONE_DETAILS: BASE_URL_REST_API + "storesetup/store/storephone",
  GET_ALL_SERVICING_LABS:
    BASE_URL_REST_API + "storesetup/store/servicingLab/{id}/grid",
  GET_ALL_TENDER_TYPE: BASE_URL_REST_API + "storesetup/store/tendertype/grid",
  UPDATE_STORE_LAB: BASE_URL_REST_API + "storesetup/store/storeLab",
  ADD_STORE_TENDER_TYPE:
    BASE_URL_REST_API + "storesetup/store/tendertype/savetendertype",
  UPDATE_STORE_TENDER_TYPE:
    BASE_URL_REST_API + "storesetup/store/tendertype/updatetendertype",
  DELETE_TENDER_TYPE: BASE_URL_REST_API + "storesetup/store/tendertype/{id}",
  ADD_SERVICING_LAB: BASE_URL_REST_API + "storesetup/lab/servicinglab",
  DELETE_SERVICING_LAB: BASE_URL_REST_API + "storesetup/lab/servicingLab/{id}",
  //Store Details Setup Urls
  STORE_DETAILS_SETUP: BASE_URL_REST_API + "storesetup/storelocator/sections",
  REQUEST_LOGOUT_SINGLE_STORE:
    BASE_URL_REST_API + "storesetup/store/{0}/RequestToLogout",
  REQUEST_LOGOUT_All_STORE:
    BASE_URL_REST_API + "storesetup/store/RequestToLogout",

  //ScheduleR setup Urls
  //Appointment Types
  GET_ALL_SCHEDULER_SETUP_APPOINTMENT_TYPE:
    BASE_URL_REST_API + "SchedulerSetup/appointmenttype",
  GET_ALL_SCHEDULER_SETUP_APPOINTMENT_TYPE_GRID:
    BASE_URL_REST_API + "SchedulerSetup/appointmenttype/grid",
  Add_NEW_SCHEDULER_SETUP_APPOINTMENT_TYPE:
    BASE_URL_REST_API + "SchedulerSetup/appointmenttype",
  DELETE_APPOINTMENT_TYPE:
    BASE_URL_REST_API + "SchedulerSetup/appointmenttype/",
  UPDATE_APPOINTMENT_TYPE: BASE_URL_REST_API + "schedulersetup/appointmenttype",
  ACTIVATE_APPOINTMENT_TYPE:
    BASE_URL_REST_API + "schedulersetup/appointmentType/",
  GET_APPOINTMENT_TYPE: BASE_URL_REST_API + "SchedulerSetup/appointmenttype/",
  GET_APPOINTMENT_EXAM_TYPE:
    BASE_URL_REST_API + "inventory/products/examtypelookup",

  //Appointment Status
  GET_ALL_SCHEDULER_SETUP_APPOINTMENT_STATUS_GRID:
    BASE_URL_REST_API + "SchedulerSetup/appointmentstatus/grid",
  GET_APPOINTMENT_STATUS:
    BASE_URL_REST_API + "SchedulerSetup/appointmentstatus/",
  UPDATE_APPOINTMENT_STATUS:
    BASE_URL_REST_API + "SchedulerSetup/AppointmentStatus",
  //Working Hour
  GET_ALL_SETUP_WORKING_HOUR_GRID:
    BASE_URL_REST_API + "SchedulerSetup/workingHourConfig/grid",
  Add_NEW_SETUP_WORKING_HOUR:
    BASE_URL_REST_API + "SchedulerSetup/workingHourConfig",
  DELETE_SETUP_WORKING_HOUR:
    BASE_URL_REST_API + "SchedulerSetup/workingHourConfig/",
  UPDATE_SETUP_WORKING_HOUR:
    BASE_URL_REST_API + "SchedulerSetup/workingHourConfig/",
  GET_SETUP_WORKING_HOUR:
    BASE_URL_REST_API + "SchedulerSetup/workingHourConfig/",
  ACTIVATE_WORKING_HOURS:
    BASE_URL_REST_API + "SchedulerSetup/workingHourConfig/",
  GET_WORKING_HOURS_BY_ID:
    BASE_URL_REST_API + "SchedulerSetup/workingHourConfig/{0}",
  // Non Working Hour
  GET_ALL_SETUP_NON_WORKING_HOUR_GRID:
    BASE_URL_REST_API + "SchedulerSetup/nonworkinghourconfig/grid",
  DELETE_SETUP_NON_WORKING_HOUR:
    BASE_URL_REST_API + "SchedulerSetup/NonworkingHourConfig/",
  ACTIVATE_NON_WORKING_HOURS:
    BASE_URL_REST_API + "SchedulerSetup/nonworkingHourConfig/",
  GET_NON_WORKING_HOUR_BY_ID:
    BASE_URL_REST_API + "SchedulerSetup/nonworkinghourconfig/",
  ADD_NEW_NON_WORKING_HOUR:
    BASE_URL_REST_API + "SchedulerSetup/savenonworkingHourConfig",
  UPDATE_NON_WORKING_HOUR:
    BASE_URL_REST_API + "SchedulerSetup/savenonworkingHourConfig/",
  //Schedular Notes
  GET_ALL_SETUP_SCHEDULER_NOTES_GRID:
    BASE_URL_REST_API + "schedulersetup/storeNote/grid",
  Add_NEW_SETUP_SCHEDULER_NOTES: BASE_URL_REST_API + "schedulersetup/storeNote",
  DELETE_SETUP_SCHEDULER_NOTES: BASE_URL_REST_API + "schedulersetup/storeNote/",
  UPDATE_SETUP_SCHEDULER_NOTES: BASE_URL_REST_API + "schedulersetup/storeNote",
  GET_SETUP_SCHEDULER_NOTES: BASE_URL_REST_API + "schedulersetup/storeNote/",
  ACTIVATE_SCHEDULER_NOTES: BASE_URL_REST_API + "schedulersetup/storeNote/",
  //Scheduler notes category
  GET_ALL_SETUP_SCHEDULER_NOTES_CATEGORY_GRID:
    BASE_URL_REST_API + "schedulersetup/schedulerStoreNoteCategory/grid",
  GET_ALL_SETUP_SCHEDULER_NOTES_CATEGORY_LIST:
    BASE_URL_REST_API + "schedulersetup/schedulerStoreNoteCategory",
  Add_NEW_SETUP_SCHEDULER_NOTES_CATEGORY:
    BASE_URL_REST_API + "schedulersetup/schedulerStoreNoteCategory",
  DELETE_SETUP_SCHEDULER_NOTES_CATEGORY:
    BASE_URL_REST_API + "schedulersetup/schedulerStoreNoteCategory/",
  UPDATE_SETUP_SCHEDULER_NOTES_CATEGORY:
    BASE_URL_REST_API + "schedulersetup/schedulerStoreNoteCategory/",
  GET_SETUP_SCHEDULER_NOTES_CATEGORY:
    BASE_URL_REST_API + "schedulersetup/schedulerStoreNoteCategory/",
  ACTIVATE_SCHEDULER_NOTES_CATEGORY:
    BASE_URL_REST_API + "schedulersetup/schedulerStoreNoteCategory/",
  //Double Booking Rules
  GET_ALL_SETUP_DOUBLE_BOOKING_RULES_GRID:
    BASE_URL_REST_API + "schedulersetup/doublebookingrule/grid",
  GET_ALL_SETUP_DOUBLE_BOOKING_RULES_LIST:
    BASE_URL_REST_API + "schedulersetup/doublebookingrule",
  Add_NEW_DOUBLE_BOOKING_RULES:
    BASE_URL_REST_API + "schedulersetup/doublebookingrule",
  DELETE_SETUP_DOUBLE_BOOKING_RULES:
    BASE_URL_REST_API + "schedulersetup/doublebookingrule/",
  UPDATE_SETUP_DOUBLE_BOOKING_RULES:
    BASE_URL_REST_API + "schedulersetup/doublebookingrule/",
  GET_SETUP_DOUBLE_BOOKING_RULES:
    BASE_URL_REST_API + "schedulersetup/doublebookingrule/",
  ACTIVATE_DOUBLE_BOOKING_RULES:
    BASE_URL_REST_API + "schedulersetup/doublebookingrule/",
  //Age Registration Rules
  GET_ALL_SETUP_AGE_RESTRICTION_RULES_GRID:
    BASE_URL_REST_API + "schedulersetup/agerestriction/grid",
  GET_ALL_SETUP_AGE_RESTRICTION_RULES_LIST:
    BASE_URL_REST_API + "schedulersetup/agerestriction",
  Add_NEW_AGE_RESTRICTION_RULES:
    BASE_URL_REST_API + "schedulersetup/agerestriction",
  DELETE_SETUP_AGE_RESTRICTION_RULES:
    BASE_URL_REST_API + "schedulersetup/agerestriction/",
  UPDATE_SETUP_AGE_RESTRICTION_RULES:
    BASE_URL_REST_API + "schedulersetup/agerestriction",
  GET_SETUP_AGE_RESTRICTION_RULES:
    BASE_URL_REST_API + "schedulersetup/agerestriction/",
  ACTIVATE_AGE_RESTRICTION_RULES:
    BASE_URL_REST_API + "schedulersetup/agerestriction/",
  //General Settings
  GET_ALL_SETUP_GENERAL_SETTINGS_GRID:
    BASE_URL_REST_API + "schedulersetup/generalSettings/grid",
  GET_ALL_SETUP_GENERAL_SETTINGS_LIST:
    BASE_URL_REST_API + "schedulersetup/generalSettings",
  Add_NEW_GENERAL_SETTINGS:
    BASE_URL_REST_API + "schedulersetup/generalSettings",
  DELETE_SETUP_GENERAL_SETTINGS:
    BASE_URL_REST_API + "schedulersetup/generalSettings/",
  UPDATE_SETUP_GENERAL_SETTINGS:
    BASE_URL_REST_API + "schedulersetup/generalSettings",
  GET_SETUP_GENERAL_SETTINGS:
    BASE_URL_REST_API + "schedulersetup/generalSettings/",
  ACTIVATE_GENERAL_SETTINGS:
    BASE_URL_REST_API + "schedulersetup/generalSettings/",

  //Store Setup
  GET_DISTRICT: BASE_URL_REST_API + "storesetup/district",
  GET_BRAND: BASE_URL_REST_API + "storesetup/brand",
  GET_COMPANY_CATEGORY: BASE_URL_REST_API + "storesetup/companycategory",
  GET_STORE: BASE_URL_REST_API + "storesetup/Store/",
  GET_STATE: BASE_URL_REST_API + "mastersetup/states/country/",
  GET_LANE_TYPE:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/StoreExamRoomType",
  //Pay Information
  GET_ALL_PAY_INFORMATION_WITH_GRID:
    BASE_URL_REST_API + "userSetup/user/doctorStorePayInfo/grid",
  //Distribution Center
  GET_DISTRIBUTION_GRID:
    BASE_URL_REST_API + "ordersetup/distributionCenter/grid",
  GET_DISTRIBUTION: BASE_URL_REST_API + "ordersetup/distributionCenter/",
  DELETE_DISTRIBUTION: BASE_URL_REST_API + "ordersetup/distributionCenter/",
  UPDATE_DISTRIBUTION: BASE_URL_REST_API + "ordersetup/distributionCenter/",
  ADD_DISTRIBUTION: BASE_URL_REST_API + "ordersetup/distributionCenter/",
  UPDATE_BASIC_DETAILS:
    BASE_URL_REST_API + "ordersetup/distributionCenter/DcBasicDetails",

  GET_MASTER_LOOPUP_BY_TYPE:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/{0}",
  //Store dropdown
  GET_STORE_DROPDOWN: BASE_URL_REST_API + "storesetup/Store/{0}",

  //BRAND
  GET_ALL_BRAND_WITH_GRID: BASE_URL_REST_API + "storesetup/brand/grid",
  ADD_BRAND: BASE_URL_REST_API + "storesetup/brand",
  GET_BRAND_BY_ID: BASE_URL_REST_API + "storesetup/brand/{0}",
  UPDATE_BRAND: BASE_URL_REST_API + "storeSetup/brand",
  REMOVE_BRAND: BASE_URL_REST_API + "storeSetup/brand/{0}",

  //Marketing Dma
  GET_ALL_MARKETING_DMA_WITH_GRID:
    BASE_URL_REST_API + "storesetup/marketingdma/grid",
  REMOVE_MARKETING_DMA: BASE_URL_REST_API + "storesetup/marketingdma/",
  ADD_NEW_MARKETING_DMA: BASE_URL_REST_API + "storesetup/marketingdma",
  GET_MARKETING_DMA_BY_ID: BASE_URL_REST_API + "storesetup/marketingdma/",
  UPDATE_MARKETING_DMA: BASE_URL_REST_API + "storesetup/marketingdma",
  //Lab type
  GET_LAB_TYPE: BASE_URL_REST_API + "orderSetup/labtype",
  GET_ZIP_CODE_DETAILS: BASE_URL_REST_API + "mastersetup/zip/address",
  UPDATE_LAB_TYPE:
    BASE_URL_REST_API + "ordersetup/distributionCenter/DcLabDetails",

  //Store District
  GET_ALL_STORE_DISTRICT_WITH_GRID:
    BASE_URL_REST_API + "storesetup/district/grid",
  REMOVE_STORE_DISTRICT: BASE_URL_REST_API + "storesetup/district/",
  RESTORE_STORE_DISTRICT: BASE_URL_REST_API + "storesetup/district/",
  ADD_NEW_STORE_DISTRICT: BASE_URL_REST_API + "storesetup/district",
  GET_STORE_DISTRICT_BY_ID: BASE_URL_REST_API + "storesetup/district/",
  UPDATE_STORE_DISTRICT: BASE_URL_REST_API + "storesetup/district",

  // import setup
  GET_ALL_FILE_IMPORTS: BASE_URL_REST_API + "mastersetup/import/grid",
  GET_ALL_SHEET_HISTORY:
    BASE_URL_REST_API + "mastersetup/import/{0}/sheetHistory/grid",
  DOWNLOAD_IMPORT_FILE: BASE_URL_REST_API + "mastersetup/import/{0}",
  UPLOAD_IMPORT_FILE: BASE_URL_REST_API + "mastersetup/import",

  // Order Setup - Job Hub Rule
  GET_RX_OPTIONS:
    BASE_URL_REST_API + "/mastersetup/configuration/rxrange/rxrangevalues",
  GET_ALL_JOB_HUB_RULE_WITH_GRID:
    BASE_URL_REST_API + "orderSetup/jobHubRule/grid",
  ORDER_SETUP_REMOVE_JOB_HUB_RULE:
    BASE_URL_REST_API + "orderSetup/jobHubRule/{id}",
  GET_JOB_HUB_RULE_LAB_TYPE: BASE_URL_REST_API + "orderSetup/labtype",
  GET_JOB_HUB_RULE_LAB: BASE_URL_REST_API + "orderSetup/labGroup",
  ADD_JOB_HUB_RULE: BASE_URL_REST_API + "orderSetup/jobHubRule",
  UPDATE_JOB_HUB_RULE: BASE_URL_REST_API + "orderSetup/jobHubRule",
  GET_SOURCE_TABLE_DROPDOWN:
    BASE_URL_REST_API + "orderSetup/jobHubRule/sourceTable",
  GET_VALUE_DROPDOWN:
    BASE_URL_REST_API + "orderSetup/jobHubRule/values/{id}/{columnName}",
  GET_JOB_HUB_RULE_BY_ID: BASE_URL_REST_API + "orderSetup/jobHubRule/{id}",
  GET_JOB_HUB_RULE_CONDITION_BY_ID:
    BASE_URL_REST_API + "orderSetup/jobHubRule/condition/{id}",
  GET_JOB_JOB_RULE_CONDITION_GRID_BY_ID:
    BASE_URL_REST_API + "orderSetup/jobHubRule/condtion/grid",
  DELETE_JOB_HUB_RULE_CONDITION:
    BASE_URL_REST_API + "orderSetup/jobHubRule/condition/{id}",
  ADD_JOB_HUB_RULE_CONDITION:
    BASE_URL_REST_API + "orderSetup/jobHubRule/condition",
  UPDATE_JOB_HUB_RULE_CONDITION:
    BASE_URL_REST_API + "orderSetup/jobHubRule/condition",

  // Order Setup - Lab Type
  GET_ALL_LAB_TYPE_WITH_GRID: BASE_URL_REST_API + "orderSetup/labtype/grid",
  ORDER_SETUP_REMOVE_LAB_TYPE: BASE_URL_REST_API + "orderSetup/labtype/{id}",
  ORDER_SETUP_ACTIVATE_LAB_TYPE: BASE_URL_REST_API + "orderSetup/labtype/{id}",
  ADD_NEW_LAB_TYPE: BASE_URL_REST_API + "orderSetup/labtype",
  UPDATE_LAB_TYPE_SETUP: BASE_URL_REST_API + "orderSetup/labtype",

  // Order Setup - Tender Type
  GET_ALL_TENDER_TYPE_WITH_GRID:
    BASE_URL_REST_API + "orderSetup/tendertype/grid",
  ADD_NEW_TENDER_TYPE: BASE_URL_REST_API + "orderSetup/tendertype",
  UPDATE_TENDER_TYPE_SETUP: BASE_URL_REST_API + "orderSetup/tendertype",
  ORDER_SETUP_REMOVE_TENDER_TYPE:
    BASE_URL_REST_API + "orderSetup/tendertype/{id}",
  ORDER_SETUP_GET_TENDER_TYPE_BY_ID:
    BASE_URL_REST_API + "orderSetup/tendertype/{id}",

  //Order Setup - Refund Payment type
  GET_ALL_REFUND_PAYMENT_TYPE_WITH_GRID:
    BASE_URL_REST_API + "orderSetup/refundpaymenttype/grid",
  GET_REFUND_TYPE_DROPDOWN: BASE_URL_REST_API + "orderSetup/refundtype",
  GET_PAYMENT_TYPE_DROPDOWN: BASE_URL_REST_API + "orderSetup/tendertype",
  GET_COMPANY_CATEGORY_DROPDOWN:
    BASE_URL_REST_API + "storesetup/companycategory",
  ADD_NEW_REFUND_PAYMENT_TYPE:
    BASE_URL_REST_API + "orderSetup/refundpaymenttype",
  UPDATE_REFUND_PAYMENT_TYPE_SETUP:
    BASE_URL_REST_API + "orderSetup/refundpaymenttype",
  GET_REFUND_PAYMENT_TYPE_BY_ID:
    BASE_URL_REST_API + "orderSetup/refundpaymenttype/{id}",
  ORDER_SETUP_REMOVE_REFUND_PAYMENT_TYPE:
    BASE_URL_REST_API + "orderSetup/refundpaymenttype/{id}",
  ORDER_SETUP_ACTIVATE_REFUND_PAYMENT_TYPE:
    BASE_URL_REST_API + "orderSetup/refundpaymenttype/{id}",

  //Order Setup - Courier Service Provider
  GET_ALL_COURIER_SERVICE_PROVIDER_WITH_GRID:
    BASE_URL_REST_API + "orderSetup/courierServiceProvider/grid",
  ORDER_SETUP_ACTIVATE_COURIER_SERVICE_PROVIDER:
    BASE_URL_REST_API + "orderSetup/courierServiceProvider/{id}",
  ORDER_SETUP_REMOVE_COURIER_SERVICE_PROVIDER:
    BASE_URL_REST_API + "orderSetup/courierServiceProvider/{id}",
  GET_COURIER_SERVICE_PROVIDER_BY_ID:
    BASE_URL_REST_API + "orderSetup/courierServiceProvider/{id}",
  ADD_NEW_COURIER_SERVICE_PROVIDER:
    BASE_URL_REST_API + "orderSetup/courierServiceProvider",
  UPDATE_COURIER_SERVICE_PROVIDER:
    BASE_URL_REST_API + "orderSetup/courierServiceProvider",

  //Order Setup - Remake Reason
  GET_ALL_REMAKE_REASON_WITH_GRID:
    BASE_URL_REST_API + "orderSetup/remakereason/grid",
  ORDER_SETUP_REMOVE_REMAKE_REASON:
    BASE_URL_REST_API + "orderSetup/remakereason/{id}",
  ORDER_SETUP_ACTIVATE_REMAKE_REASON_PROVIDER:
    BASE_URL_REST_API + "orderSetup/remakereason/{id}",
  GET_ALL_ORDER_TYPE_DROPDOWN: BASE_URL_REST_API + "orderSetup/ordertype",
  ADD_NEW_REMAKE_REASON: BASE_URL_REST_API + "orderSetup/remakereason",
  UPDATE_REMAKE_REASON: BASE_URL_REST_API + "orderSetup/remakereason",
  GET_REMAKE_REASON_BY_ID: BASE_URL_REST_API + "orderSetup/remakereason/{id}",

  //Order Setup - Lab Cut Out Formula
  GET_ALL_LAB_CUT_OUT_FORMULA_WITH_GRID:
    BASE_URL_REST_API + "orderSetup/cutoutFormula/grid",
  ORDER_SETUP_REMOVE_LAB_CUT_OUT_FORMULA:
    BASE_URL_REST_API + "orderSetup/cutout/{id}",
  GET_LAB_CUT_OUT_LAB_GROUP_DROPDOWN: BASE_URL_REST_API + "orderSetup/labGroup",
  GET_LAB_DROPDOWN_BY_FILTER_TEXT: BASE_URL_REST_API + "storesetup/lab/",
  ADD_NEW_LAB_CUT_OUT_FORMULA: BASE_URL_REST_API + "orderSetup/cutout",
  UPDATE_LAB_CUT_OUT_FORMULA: BASE_URL_REST_API + "orderSetup/cutout",
  GET_LAB_CUT_OUT_FORMULA_BY_ID: BASE_URL_REST_API + "orderSetup/cutout/{id}",

  //Order Setup - PAYMENT LIMIT
  GET_ALL_PAYMENT_LIMIT_WITH_GRID:
    BASE_URL_REST_API + "orderSetup/paymentLimits/grid",
  ADD_NEW_PAYMENT_LIMIT: BASE_URL_REST_API + "orderSetup/paymentLimits",
  GET_PAYMENT_LIMIT_BY_ID: BASE_URL_REST_API + "orderSetup/paymentLimits/{id}",
  REMOVE_PAYMENT_LIMIT_BY_ID:
    BASE_URL_REST_API + "orderSetup/paymentLimits/{id}",
  UPDATE_PAYMENT_LIMIT: BASE_URL_REST_API + "orderSetup/paymentLimits",
  ORDER_SETUP_ACTIVATE_PAYMENT_LIMIT:
    BASE_URL_REST_API + "orderSetup/paymentLimits/{id}",

  //Order Setup - Rx Range Setup
  GET_ALL_RX_RANGE_WITH_GRID: BASE_URL_REST_API + "ordersetup/labRxRange/grid",
  REMOVE_RX_RANGE_BY_ID: BASE_URL_REST_API + "orderSetup/labRxRange/{id}",
  ADD_NEW_RX_RANGE: BASE_URL_REST_API + "orderSetup/labRxRange",
  UPDATE_RX_RANGE: BASE_URL_REST_API + "orderSetup/labRxRange",
  GET_RX_RANGE_BY_ID: BASE_URL_REST_API + "orderSetup/labRxRange/{id}",
  GET_RXI_DROPDOWN_BY_FILTER_TEXT:
    BASE_URL_REST_API + "/inventory/SpectacleLens/",

  //Order Setup - Order Status Code Sequencing
  GET_ALL_ORDER_STATUS_CODE_SEQ_WITH_GRID:
    BASE_URL_REST_API + "/ordersetup/orderStatusCodeSequencing/grid",
  GET_ALL_ORDER_STATUS_CODE_SEQ_BY_ID:
    BASE_URL_REST_API + "orderSetup/orderStatusCodeSequencing/",
  UPDATE_ORDER_STATUS_CODE_SEQ:
    BASE_URL_REST_API + "orderSetup/orderStatusCodeSequencing",
  ADD_NEW_ORDER_STATUS_CODE_SEQ:
    BASE_URL_REST_API + "orderSetup/orderStatusCodeSequencing",
  REMOVE_ORDER_STATUS_CODE_SEQ:
    BASE_URL_REST_API + "orderSetup/orderStatusCodeSequencing/",
  ACTIVATE_ORDER_STATUS_CODE_SEQ:
    BASE_URL_REST_API + "orderSetup/orderStatusCodeSequencing/",
  GET_ORDER_STATUS_CODE_GROUP_DROPDOWN:
    BASE_URL_REST_API + "orderSetup/orderStatusCodeGroup",
  GET_TO_ORDER_STATUS_CODE_DROPDOW:
    BASE_URL_REST_API + "orderSetup/orderStatusCode",
  GET_TRANSITION_TYPE_DROP_DOWN:
    BASE_URL_REST_API +
    "mastersetup/masterlookup/type/OrderStatusTransitionType",
  GET_JOURNEY_STATUS_DROP_DOWN:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/OrderJourneyStatus",

  // Order Group Status Code.
  GET_ALL_ORDER_GROUP_STATUS_CODE_WITH_GRID:
    BASE_URL_REST_API + "orderSetup/orderStatusCodeGroup/grid",
  UPDATE_ORDER_GROUP_STATUS_CODE:
    BASE_URL_REST_API + "orderSetup/orderStatusCodeGroup",
  ADD_NEW_ORDER_GROUP_STATUS_CODE:
    BASE_URL_REST_API + "orderSetup/orderStatusCodeGroup",
  REMOVE_ORDER_GROUP_STATUS_CODE:
    BASE_URL_REST_API + "orderSetup/orderStatusCodeGroup/",
  ACTIVATE_ORDER_GROUP_STATUS_CODE:
    BASE_URL_REST_API + "orderSetup/orderStatusCodeGroup/",
  GET_ORDER_GROUP_STATUS_CODE_BY_ID:
    BASE_URL_REST_API + "orderSetup/orderStatusCodeGroup/",
  ORDER_TYPE_DROPDOWN: BASE_URL_REST_API + "orderSetup/ordertype",
  SHIPPING_MODE_DROPDOWN:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/OrderGroupShippingMode",
  ORDER_JOB_TYPE_DROPDOWN:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/OrderJobType",
  ORDER_SERVICE_TYPE_DROPDOWN:
    BASE_URL_REST_API + "/mastersetup/masterlookup/type/OrderServiceType",

  // Master setup country tab
  GET_ALL_COUNTRIES_IN_MASTER_SETUP:
    BASE_URL_REST_API + "mastersetup/country/grid",
  DELETE_COUNTRY_IN_MASTER_SETUP: BASE_URL_REST_API + "mastersetup/country/",
  GET_COUNTRY_DETAIL: BASE_URL_REST_API + "mastersetup/country/",
  UPDATE_COUNTRY_DETAIL: BASE_URL_REST_API + "mastersetup/country",
  ACTIVATE_COUNTRY: BASE_URL_REST_API + "mastersetup/country/",
  CREATE_NEW_COUNTRY: BASE_URL_REST_API + "mastersetup/country",
  GET_ALL_LAYOUTFILE_DROPDOWN:
    BASE_URL_REST_API + "mastersetup/import/layoutFile",
  DOWNLOAD_LAYOUT_FILES:
    BASE_URL_REST_API + "mastersetup/import/downloadlayoutFile",
  CANCEL_IMPORT: BASE_URL_REST_API + "mastersetup/import/{0}",

  // master setup county tab
  GET_ALL_COUNTY: BASE_URL_REST_API + "mastersetup/county/grid",
  REMOVE_COUNTY: BASE_URL_REST_API + "mastersetup/county/{0}",
  ACTIVATE_COUNTY: BASE_URL_REST_API + "mastersetup/county/{0}",
  GET_ALL_COUNTRY: BASE_URL_REST_API + "mastersetup/country",
  ADD_NEW_COUNTY: BASE_URL_REST_API + "mastersetup/county",
  UPDATE_COUNTY: BASE_URL_REST_API + "mastersetup/county",

  GET_ALL_STATE: BASE_URL_REST_API + "mastersetup/state/grid",
  REMOVE_STATE: BASE_URL_REST_API + "mastersetup/state/",
  ACTIVATE_STATE: BASE_URL_REST_API + "mastersetup/state/",
  CREATE_NEW_STATE: BASE_URL_REST_API + "mastersetup/state",
  UPDATE_STATE: BASE_URL_REST_API + "mastersetup/state",

  GET_CITY_GRID: BASE_URL_REST_API + "mastersetup/city/grid",
  DELETE_CITY: BASE_URL_REST_API + "mastersetup/city/{0}",
  ADD_NEW_CITY: BASE_URL_REST_API + "mastersetup/city",
  GET_STATES_DROPDOWN: BASE_URL_REST_API + "mastersetup/states/country/{0}",
  GET_STATES_DROPDOWN_FROM_COUNTRY_ID:
    BASE_URL_REST_API + "mastersetup/country/{0}/state",
  GET_COUNTY_DROPDOWN: BASE_URL_REST_API + "mastersetup/state/{0}/county",
  GET_CITY_DETAILS: BASE_URL_REST_API + "mastersetup/city/{0}",
  ACTIVATE_CITY: BASE_URL_REST_API + "mastersetup/city/{0}",

  // master setup zip tab
  GET_ZIPCODE_GRID: BASE_URL_REST_API + "mastersetup/zip/grid",
  REMOVE_ZIP: BASE_URL_REST_API + "mastersetup/zip/{0}",
  ACTIVATE_ZIP: BASE_URL_REST_API + "mastersetup/zip/{0}",
  GET_POSTAL_TYPES_DROPDOWN:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/PostalType",
  GET_TIMEZONE_TYPES_DROPDOWN: BASE_URL_REST_API + "/mastersetup/timezone",
  GET_POSTAL_TYPE_BY_ID: BASE_URL_REST_API + "mastersetup/masterlookup/{0}",
  GET_TIMEZONE_BY_ID: BASE_URL_REST_API + "mastersetup/masterlookup/{0}",
  GET_CITIES_DROPDOWN: BASE_URL_REST_API + "mastersetup/county/{0}/city",
  UPDATE_ZIP: BASE_URL_REST_API + "mastersetup/zip",
  ADD_NEW_ZIP: BASE_URL_REST_API + "mastersetup/zip",

  GET_MASTERLOOKUP_GRID: BASE_URL_REST_API + "mastersetup/masterlookup/grid",
  GET_MASTERLOOKUP_DETAILS: BASE_URL_REST_API + "mastersetup/masterlookup/{0}",
  DELETE_MASTERLOOKUP: BASE_URL_REST_API + "mastersetup/masterlookup/{0}",

  // Message
  GET_ALL_MESSAGES: BASE_URL_REST_API + "mastersetup/message/grid",
  GET_MESSAGE_DETAIL: BASE_URL_REST_API + "mastersetup/message/",
  UPDATE_MESSAGE: BASE_URL_REST_API + "mastersetup/message/",
  GET_MASTERLOOKUP_LOOKUP_TYPES_DROPDOWN:
    BASE_URL_REST_API + "mastersetup/masterlookup",
  ADD_MASTERLOOKUP: BASE_URL_REST_API + "mastersetup/masterlookup",
  ACTIVATE_MASTERLOOKUP: BASE_URL_REST_API + "mastersetup/masterlookup/{0}",

  GET_RELATIONSHIPTYPE_GRID:
    BASE_URL_REST_API + "mastersetup/relationshiptype/grid",
  ADD_RELATIONSHIPTYPE: BASE_URL_REST_API + "mastersetup/relationshiptype",
  GET_RELATIONSHIPTYPE_DETAILS:
    BASE_URL_REST_API + "mastersetup/relationshiptype/{0}",
  DELETE_RELATIONSHIPTYPE:
    BASE_URL_REST_API + "mastersetup/relationshiptype/{0}",
  ACTIVATE_RELATIONSHIPTYPE:
    BASE_URL_REST_API + "mastersetup/relationshiptype/{0}",

  // master setup configuration tab
  GET_CONFIGURATION_GRID: BASE_URL_REST_API + "mastersetup/configuration/grid",
  GET_CONFIGURATION_BY_ID: BASE_URL_REST_API + "mastersetup/configuration/{0}",
  UPDATE_CONFIGURATION_BY_ID: BASE_URL_REST_API + "mastersetup/configuration",

  // PatientNoteCategory tab
  GET_PATIENTNOTECATEGORY_GRID:
    BASE_URL_REST_API + "mastersetup/patientnotecategory/grid",
  DELETE_PATIENTNOTECATEGORY:
    BASE_URL_REST_API + "mastersetup/patientnotecategory/",
  UPDATE_PATIENTNOTECATEGORY:
    BASE_URL_REST_API + "mastersetup/patientnotecategory",
  ADD_PATIENTNOTECATEGORY:
    BASE_URL_REST_API + "mastersetup/patientnotecategory",
  ACTIVATE_PATIENTNOTECATEGORY:
    BASE_URL_REST_API + "mastersetup/patientnotecategory/",
  GET_PATIENTNOTECATEGORY_DETAIL:
    BASE_URL_REST_API + "mastersetup/patientnotecategory/",

  // master setup paperCaptureSubcategory tab
  GET_PAPERCAPTURESUBCATEGORY_GRID:
    BASE_URL_REST_API + "mastersetup/papercapturesubcategory/grid",
  REMOVE_PAPERCAPTURESUBCATEGORY:
    BASE_URL_REST_API + "mastersetup/paperCaptureSubcategory/{0}",
  ACTIVATE_PAPERCAPTURESUBCATEGORY:
    BASE_URL_REST_API + "mastersetup/paperCaptureSubcategory/activate/{0}",
  GET_PAPERCAPTURESUBCATEGORY_DROPDOWN:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/PaperCaptureCategory",
  ADD_NEW_PAPERCAPTURESUBCATEGORY:
    BASE_URL_REST_API + "mastersetup/paperCaptureSubcategory",
  GET_PAPERCAPTURESUBCATEGORY_BY_ID:
    BASE_URL_REST_API + "mastersetup/paperCaptureSubcategory/{0}",
  UPDATE_PAPERCAPTURESUBCATEGORY:
    BASE_URL_REST_API + "mastersetup/paperCaptureSubcategory/{0}",

  // Master Setup - Company Type
  GET_COMPANY_TYPE_GRID: BASE_URL_REST_API + "storeSetup/companycategory/grid",
  GET_COMPANY_TYPE_BY_ID: BASE_URL_REST_API + "storeSetup/companycategory/{id}",
  UPDATE_COMPANY_TYPE: BASE_URL_REST_API + "storeSetup/companycategory",

  // master setup Tax Entity
  GET_TAX_ENTITY_GRID: BASE_URL_REST_API + "storeSetup/taxentity/grid",
  REMOVE_TAX_ENTITY: BASE_URL_REST_API + "storeSetup/taxentity/",
  ADD_NEW_TAX_ENTITY: BASE_URL_REST_API + "storeSetup/taxentity",
  GET_TAX_ENTITY_BY_ID: BASE_URL_REST_API + "storeSetup/taxentity/",
  UPDATE_TAX_ENTITY: BASE_URL_REST_API + "storeSetup/taxentity",
  GET_DETAIL_BY_POSTAL_CODE:
    BASE_URL_REST_API + "mastersetup/zip/address?postalCode=",

  // master setup Failed Queue Requests
  GET_ALL_FAILED_QUEUE_REQUEST:
    BASE_URL_REST_API + "masterSetup/failedQueueRequest/grid",
  RE_QUEUE_FAILED_QUEUE_REQUEST:
    BASE_URL_REST_API + "masterSetup/failedQueueRequest/push",

  // order setup order status tab
  GET_ORDER_STATUS_GRID: BASE_URL_REST_API + "orderSetup/orderStatusCode/grid",
  DELETE_ORDER_STATUS: BASE_URL_REST_API + "orderSetup/orderStatusCode/{0}",
  ORDER_JOURNEY_GROUP_DROPDOWN:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/OrderJourneyGroup",
  EQUIVALENT_ORDER_STATUS_DROPDOWN:
    BASE_URL_REST_API + "Ordersetup/orderstatuscode/dropdown",
  ORDER_STATUS_CODE_DCMAPPINGS_DROPDOWN:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/DcLabStatusName",
  ADD_NEW_ORDER_STATUS: BASE_URL_REST_API + "orderSetup/orderStatusCode",
  GET_ORDER_STATUS_BY_ID: BASE_URL_REST_API + "orderSetup/orderStatusCode/{0}",
  UPDATE_ORDER_STATUS: BASE_URL_REST_API + "orderSetup/orderStatusCode",
  REACTIVATE_ORDER_STATUS: BASE_URL_REST_API + "orderSetup/orderStatusCode/{0}",

  // promotion setup
  GET_ALL_PROMOTION: BASE_URL_REST_API + "orderSetup/promotion/grid",
  DELETE_PROMOTION: BASE_URL_REST_API + "orderSetup/promotion/{0}",
  ACTIVATE_PROMOTION: BASE_URL_REST_API + "orderSetup/promotion/{0}",
  GET_PROMOTION_DROPDOWN: BASE_URL_REST_API + "orderSetup/promotionSearch",
  GET_LOYALTY_CLUB_DROPDOWN: BASE_URL_REST_API + "orderSetup/loyaltyClub",
  GET_MASTER_PRODUCT_DROPDOWN:
    BASE_URL_REST_API +
    "orderSetup/masterProductSearch?searchText={0}&productTypeId={1}",
  GET_PRODUCT_TYPE_DROPDOWN_1:
    BASE_URL_REST_API + "orderSetup/productTypeDropdown",
  GET_ORDER_TYPE_DROPDOWN: BASE_URL_REST_API + "orderSetup/ordertype",
  GET_PRODUCT_VARIANT_DROPDOWN:
    BASE_URL_REST_API + "inventory/products/productType/{0}/false/{1}",
  ADD_PROMOTION: BASE_URL_REST_API + "orderSetup/promotion",
  UPDATE_PROMOTION: BASE_URL_REST_API + "orderSetup/promotion",
  GET_PROMOTION_CODE_GRID:
    BASE_URL_REST_API + "orderSetup/promotion/promotionCode/grid/{0}",
  GET_PROMOTION_BY_ID: BASE_URL_REST_API + "orderSetup/promotion/{0}",

  //Loyalty Club
  GET_LOYALTY_CLUB_GRID: BASE_URL_REST_API + "ordersetup/loyaltyclub/grid",
  GET_LOYALTY_CLUB_DETAILS: BASE_URL_REST_API + "ordersetup/loyaltyclub/{0}",
  EDIT_LOYALTY_CLUB_SPECIFICATIONS:
    BASE_URL_REST_API + "ordersetup/loyaltyclub",
  DELETE_LOYALTY_CLUB: BASE_URL_REST_API + "ordersetup/loyaltyclub/{0}",
  REACTIVATE_LOYALTY_CLUB:
    BASE_URL_REST_API + "ordersetup/loyaltyclub/activate/{0}",
  GET_PURCHASE_CONDITION_GRID:
    BASE_URL_REST_API + "ordersetup/loyaltyclub/{0}/purchaseConditions/grid",
  GET_PURCHASE_CONDITION_DETAILS:
    BASE_URL_REST_API + "ordersetup/loyaltyclub/purchasecondition/{0}",
  ADD_PURCHASE_CONDITION:
    BASE_URL_REST_API + "ordersetup/loyaltyclub/purchasecondtion",
  UPDATE_PURCHASE_CONDITION:
    BASE_URL_REST_API + "ordersetup/loyaltyclub/purchasecondtion",
  DELETE_PURCHASE_CONDITION:
    BASE_URL_REST_API + "ordersetup/loyaltyclub/purchasecondition/{0}",
  GET_PRODUCT_TYPE_DROPDOWN:
    BASE_URL_REST_API + "orderSetup/productTypeDropdown",
  GET_REDEMPTION_RULES_GRID:
    BASE_URL_REST_API +
    "ordersetup/loyaltyClub/{0}/redemptionrules/grid?redeemWithBalanceDue=false&redeemAtPurchase=true",
  ADD_REDEMPTION_RULE:
    BASE_URL_REST_API + "ordersetup/loyaltyclub/redemptionrule",
  GET_REDEMPTION_RULE_DETAILS:
    BASE_URL_REST_API + "ordersetup/loyaltyclub/redemptionRules/{0}",
  UPDATE_REDEMPTION_RULE:
    BASE_URL_REST_API + "ordersetup/loyaltyclub/redemptionrule",
  DELETE_REDEMPTION_RULE:
    BASE_URL_REST_API + "ordersetup/loyaltyclub/redemptionrules/{0}",
  GET_DISCOUNT_DROPDOWN:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/DiscountType",
  GET_PRODUCT_GROUP_DROPDOWN:
    BASE_URL_REST_API + "orderSetup/productTypesAndGroups",
  GET_PRODUCT_TYPE_SEARCH:
    BASE_URL_REST_API + "inventory/products/productType/{0}/false/{1}",
  GET_RULE_DROPDOWN:
    BASE_URL_REST_API + "ordersetup/loyaltyclub/redemptionrule/{0}",
  GET_LOYALTY_CLUB_HISTORY_GRID:
    BASE_URL_REST_API + "ordersetup/loyaltyclub/{0}/History/grid",
  GET_LOYALTY_CLUB_HISTORY_DETAILS:
    BASE_URL_REST_API + "ordersetup/loyaltyClub/{0}/History/{1}",
  GET_PURCHASE_CONDITION_HISTORY_GRID:
    BASE_URL_REST_API +
    "ordersetup/loyaltyClub/{0}/purchaseConditions/history/{1}",
  GET_REDEMPTION_RULES_HISTORY_GRID:
    BASE_URL_REST_API +
    "ordersetup/loyaltyClub/{0}/redemptionrules/history/{1}",
  GET_REDEMPTION_RULE_HISTORY_DETAILS:
    BASE_URL_REST_API +
    "ordersetup/loyaltyClub/redemptionRules/{0}/history/{1}",

  //Warranty Setup
  GET_WARRANTY_SETUP_GRID:
    BASE_URL_REST_API + "orderSetup/warrantyRedemptionRule/grid",
  GET_WARRANTY_PRODUCT_DROPDOWN:
    BASE_URL_REST_API + "orderSetup/warrantyMasterProducts",
  GET_WARRANTY_SETUP_DETAILS:
    BASE_URL_REST_API + "orderSetup/warrantyRedemptionRule/{0}",
  ADD_NEW_WARRANTY_SETUP:
    BASE_URL_REST_API + "orderSetup/warrantyRedemptionRule",
  UPDATE_WARRANTY_SETUP:
    BASE_URL_REST_API + "orderSetup/warrantyRedemptionRule",
  DELETE_WARRANTY_SETUP:
    BASE_URL_REST_API + "orderSetup/warrantyRedemptionRule/{0}",
  ACTIVATE_WARRANTY_SETUP:
    BASE_URL_REST_API + "orderSetup/warrantyRedemptionRule/{0}",

  //Order Setup - Refund Reason
  GET_ALL_REFUND_REASON_WITH_GRID:
    BASE_URL_REST_API + "orderSetup/refundReason/grid",
  GET_REFUND_REASON_BY_ID: BASE_URL_REST_API + "orderSetup/refundReason/{id}",
  ADD_NEW_REFUND_REASON: BASE_URL_REST_API + "orderSetup/refundReason",
  UPDATE_REFUND_REASON: BASE_URL_REST_API + "orderSetup/refundReason",
  ORDER_SETUP_REMOVE_REFUND_REASON:
    BASE_URL_REST_API + "orderSetup/refundReason/{id}",
  ORDER_SETUP_ACTIVATE_REFUND_REASON:
    BASE_URL_REST_API + "orderSetup/refundReason/{id}",

  //Order Setup - Product Type
  GET_ALL_PRODUCT_TYPE_WITH_GRID:
    BASE_URL_REST_API + "orderSetup/productType/grid",
  UPDATE_PRODUCT_TYPE: BASE_URL_REST_API + "orderSetup/ProductType",

  //Order Setup - Promise Day
  GET_ALL_PROMISE_DAY_WITH_GRID:
    BASE_URL_REST_API + "orderSetup/promiseDay/grid",
  GET_PROMISEDAY_BY_ID: BASE_URL_REST_API + "orderSetup/promiseDay/{id}",
  ADD_NEW_PROMISE_DAY: BASE_URL_REST_API + "orderSetup/promiseDay",
  UPDATE_PROMISE_DAY: BASE_URL_REST_API + "orderSetup/promiseDay",
  DELETE_PROMISE_DAY: BASE_URL_REST_API + "orderSetup/promiseDay/{id}",
  ACTIVATE_PROMISE_DAY: BASE_URL_REST_API + "orderSetup/promiseDay/{id}",
  GET_DISCTRIBUTION_CENTER_DROPDOWN:
    BASE_URL_REST_API + "orderSetup/distributionCenter/dropdown",
  GET_MANUFACTURER_DROPDOWN:
    BASE_URL_REST_API + "orderSetup/Manufacturer/{filterText}",
  GET_ORDER_SERVICE_DROPDOWN:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/OrderServiceType",
  GET_PRODUCT_GROUP_DROPDOWN_1:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/ProductGroup",

  //Master Setup - Tracking Info
  GET_ALL_TRACKING_INFO_WITH_GRID:
    BASE_URL_REST_API + "mastersetup/trackingInfo/grid",
  GET_DESC_FILTER_DROPDOWN:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/Entitytype",
  GET_CL_SUB_BRAND_DROPDOWN:
    BASE_URL_REST_API + "ordersetup/MasterProduct/SubBrand/{0}",
};
