import { BreadcrumbLink } from "@root/host/src/types/Breadcrumb.types";
import {
  MyAccountMenuItem,
} from "../types/MyAccount.types";
import { TableHeaderOptions } from "../types/BaseInput.types";

export const links: BreadcrumbLink[] = [
  { label: "Home", href: "/" },
  { label: "My Account", href: "/account" },
];

export const menuItemConstants = {
  MY_ACCOUNT_PROFILE: "MyAccountProfile",
  MY_ACCOUNT_APPOINTMENT: "MyAccountAppointments",
  MY_ACCOUNT_EYE_HEALTH: "MyAccountEyeHealth",
  MY_ACCOUNT_ORDER_HISTORY: "MyAccountOrderHistory",
  MY_ACCOUNT_FAVORITES: "MyAccountFavorites",
  MY_ACCOUNT_LOYALTY_CLUB: "MyAccountLoyaltyClub",
  MY_ACCOUNT_DOCTOR_CONSULTATION: "MyAccountDoctorConsultation",
  MY_ACCOUNT_DOCTOR_NOTES: "MyAccountDoctorNotes",
};

export const subMenuItems = {
  MY_ACCOUNT_PRESCRIPTION: "MyAccountPrescription",
  MY_ACCOUNT_MEDICAL_FORM: "MyAccountMedicalForm",
  MY_ACCOUNT_VISION_INTAKE: "MyAccountVisionIntake",
  MY_ACCOUNT_AFTER_VISIT_SUMMARY: "MyAccountAfterVisitSummary",
  MY_ACCOUNT_ASK_DOCTOR: "MyAccountAskDoctor",
  MY_ACCOUNT_SUBMENU_PATHS: [
    "my-prescriptions",
    "after-visit-summary",
    "askDoctor",
    "exam-intake-form",
    "eye-health",
  ],
};

export const MY_ACCOUNT_MENU_ITEMS: MyAccountMenuItem[] = [
  {
    name: "Account Profile",
    uri: "/my-account/my-profile",
    path: "my-profile",
    data_testid: "profile-menu",
    subItems: [],
  },
  {
    name: "Appointments",
    uri: "/my-account/my-appointments",
    path: "my-appointments",
    data_testid: "appointment-menu",
    subItems: [],
  },
  {
    name: "Eye Health",
    uri: "/my-account/eye-health",
    path: "eye-health",
    data_testid: "eyehealth-menu",
    subItems: [
      {
        name: "Prescription",
        uri: "/my-account/my-prescriptions",
        path: "my-prescriptions",
        data_testid: "prescription-menu",
        isMain: true,
      },
      {
        name: "Medical Form",
        uri: "/my-account/exam-intake-form",
        path: "exam-intake-form",
        data_testid: "medicalform-menu",
        isMain: false,
      },
      // TODO: Uncomment this when required removed as per ticket [IR24-4452]
      // {
      //   name: "Vision Intake",
      //   uri: "/my-account/vision-intake",
      //   path: "vision-intake",
      //   data_testid: "vision-intake-menu",
      //   isMain: false,
      // },
      {
        name: "After Visit Summary",
        uri: "/my-account/after-visit-summary",
        path: "after-visit-summary",
        data_testid: "examination-summary-menu",
        isMain: false,
      },
    ],
  },
  {
    name: "Ask an Eye Doctor",
    uri: "/my-account/ask-a-doctor",
    path: "ask-a-doctor",
    data_testid: "ask-a-doctor",
    subItems: [
      {
        name: "New Chat",
        uri: "/my-account/ask-a-doctor",
        path: "ask-a-doctor",
        data_testid: "ask-a-doctor",
        isMain: true,
      },
      {
        name: "Doctor Notes",
        uri: "/my-account/ask-a-doctor/notes",
        path: "ask-a-doctor/notes",
        data_testid: "ask-a-doctor/notes",
        isMain: false,
      },
    ],
  },
  {
    name: "Order History",
    uri: "/my-account/order-history",
    path: "order-history",
    data_testid: "order-history-menu",
    subItems: [],
  },
  {
    name: "Favorites",
    uri: "/my-account/my-favorites",
    path: "my-favorites",
    data_testid: "my-favorites-menu",
    subItems: [],
  },
  {
    name: "Loyalty Club",
    uri: "/my-account/loyalty-club",
    path: "loyalty-club",
    data_testid: "loyalty-club-menu",
    subItems: [],
  },
];

export const appointmentTableHeader: TableHeaderOptions[] = [
  {
    id: "Location",
    name: "Location",
    isSort: false,
    isFilter: true,
    type: "string",
  },
  {
    id: "DateAndTime",
    name: "Date And Time",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  { id: "Type", name: "Type", isSort: true, isFilter: false, type: "string" },
  {
    id: "Status",
    name: "Status",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Action",
    name: "Modify",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];
export const prescriptionTableHeader: TableHeaderOptions[] = [
  {
    id: "SourceType",
    name: "Source",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Date",
    name: "Prescription Date",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "RxType",
    name: "Type",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "ExpirationDate",
    name: "Expiration Date",
    isSort: true,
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

export const afterVisitSummaryHeader: TableHeaderOptions[] = [
  {
    id: "Date",
    name: "Date",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "Actions",
    name: "Actions",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const orderHistoryHeader: TableHeaderOptions[] = [
  {
    id: "Id",
    name: "Receipt #",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  {
    id: "Quantities",
    name: "Qty",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "OrderDate",
    name: "Ordered",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "Status",
    name: "Status",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Total",
    name: "Total",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "receipt",
    name: "Receipt",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "reorder",
    name: " One click reorder",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "reorderAndSave",
    name: "Reorder & Save",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const doctorNotesHeader: TableHeaderOptions[] = [
  {
    id: "ConsultationDate",
    name: "Date of Consultation",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "Topic",
    name: "Topic",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "ConsultationNotes",
    name: "Notes",
    isSort: true,
    isFilter: true,
    type: "string",
  },
];

export const ContactClubTableHeader = [
  "Activity Date",
  "Total Available",
  "Total Redeemed",
];

export const EyewearProtectionPlanTableHeader = [
  "Warranty",
  "Order",
  "Expires",
];

export const FrameClubTableHeader = [
  "Activity Date",
  "Total Available",
  "Total Redeemed",
  "Transfer To",
  "Transfer From",
];

export const ReferAFriendTableHeader = [
  "Activity Date",
  "Available",
  "Referred",
];

export const KEYBOARD_KEYS = {
  DELETE: "Delete",
  BACKSPACE: "Backspace",
  ARROWLEFT: "ArrowLeft",
  TAB: "Tab",
};

export const otpConstants = {
  otp1: {
    value: "",
    error: false,
  },
  otp2: {
    value: "",
    error: false,
  },
  otp3: {
    value: "",
    error: false,
  },
  otp4: {
    value: "",
    error: false,
  },
  otp5: {
    value: "",
    error: false,
  },
  otp6: {
    value: "",
    error: false,
  },
};

export const myAccountAddPrescriptionEyeGlassHeaders = [
  {
    name: "Sphere",
    inputType: "select",
  },
  {
    name: "Cylinder",
    inputType: "select",
  },
  {
    name: "Axis",
    inputType: "select",
  },
  {
    name: "Add",
    inputType: "select",
  },
];

export const myAccountAddPrescriptionContactLensHeaders = [
  {
    name: "Sphere",
    inputType: "select",
  },
  {
    name: "Cylinder",
    inputType: "select",
  },
  {
    name: "Axis",
    inputType: "select",
  },
  {
    name: "Add",
    inputType: "select",
  },
  {
    name: "Brand",
    inputType: "select",
  },
  {
    name: "Base Curve",
    inputType: "select",
  },
  {
    name: "Diameter",
    inputType: "select",
  },
];

//URLS
export const ORDER_HISTORY_ORDER_STATUS_URL = "/my-account/order-history";
export const ORDER_HISTORY_RX_PRESCRIPTION_URL = "/my-account/my-prescriptions";

export const SEE_ALL_FRAMES_PATH = "/catalog/eyeglasses";
export const SEE_ALL_CONTACTS_PATH = "/catalog/contacts";
export const BOOK_EYE_EXAM_PATH = "/book-eye-exam";

export const CANCEL_APPOINTMENT_STATUS = "Canceled";
export const BOOKED_APPOINTMENT_STATUS = "Booked";
export const RESCHEDULE_APPOINTMENT_STATUS = "Rescheduled";
export const NO_SHOW_APPOINTMENT_STATUS = "No Show";

// ADD PRESRIPTION HELP TEXT CONFIG CODES
export const SPHERE_HELP_TEXT_CONFIG_CODE = "SphereHelpText";
export const CYLINDER_HELP_TEXT_CONFIG_CODE = "CylinderHelpText";
export const AXIS_HELP_TEXT_CONFIG_CODE = "AxisHelpText";
export const ADD_HELP_TEXT_CONFIG_CODE = "AddHelpText";
export const MONO_PD_HELP_TEXT_CONFIG_CODE = "MonoPdHelpText";
export const BRAND_HELP_TEXT_CONFIG_CODE = "BrandHelpText";
export const BASE_CURVE_HELP_TEXT_CONFIG_CODE = "BaseCurveHelpText";
export const DIAMETER_HELP_TEXT_CONFIG_CODE = "DiameterHelpText";
export const PRISM_HELP_TEXT_CONFIG_CODE = "PrismHelpText";

// ADD PRESCRIPTION MIN CONFIG CODES
export const SPHERE_MIN_CONFIG_CODE = "SphereMin";
export const CYLINDER_MIN_CONFIG_CODE = "CylMin";
export const AXIS_MIN_CONFIG_CODE = "AxisMin";
export const ADD_MIN_CONFIG_CODE = "AddMin";
export const MONO_PD_MIN_CONFIG_CODE = "MonoPdMin";
export const PRISM_MIN_CONFIG_CODE = "PrismMin";

// ADD PRESCRIPTION MAX CONFIG CODES
export const SPHERE_MAX_CONFIG_CODE = "SphereMax";
export const CYLINDER_MAX_CONFIG_CODE = "CylMax";
export const AXIS_MAX_CONFIG_CODE = "AxisMax";
export const ADD_MAX_CONFIG_CODE = "AddMax";
export const MONO_PD_MAX_CONFIG_CODE = "MonoPdMax";
export const PRISM_MAX_CONFIG_CODE = "PrismMax";
export const ORDER = {
  ASC: "asc",
  DESC: "desc",
};

// RX TYPE
export const RX_TYPE_CONTACT_LENS = "Contact Rx";
