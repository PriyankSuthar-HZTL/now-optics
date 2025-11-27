import { TableHeaderOptions } from "@/types/BaseInput.types";
import { BreadcrumbLink } from "@root/host/src/types/Breadcrumb.types";

export const links: BreadcrumbLink[] = [
  { label: "Home", href: "/" },
  { label: "User and Permission", href: "/setup/user" },
];

export const TabItems = [
  {
    tabIndex: 0,
    tabLabel: "User",
    permissionKey: "userTab"
  },
  {
    tabIndex: 1,
    tabLabel: "User Type",
    permissionKey: "userTypeTab"
  },
  {
    tabIndex: 2,
    tabLabel: "User Roles",
    permissionKey: "userRoleTab"
  },
];

export const AddUserTabItems = [
  {
    tabIndex: "1",
    tabLabel: "License Information",
  },
  {
    tabIndex: "2",
    tabLabel: "Pay Information",
  },
];

export const addUserTableHeader = [
  {
    label: "License Number",
    sorting: true,
    dataKey: "LicenseNumber",
  },
  {
    label: "License Type",
    sorting: true,
    dataKey: "LicenseTypeId",
  },
  {
    label: "Expiration Date",
    sorting: true,
    dataKey: "ExpirationDate",
  },
  {
    label: "License Code",
    sorting: true,
    dataKey: "LicenseCodeId",
  },
  {
    label: "Is Verified Online",
    sorting: true,
    dataKey: "IsOnlineVerified",
  },
  {
    label: "Action",
    sorting: false,
    dataKey: "Action",
  },
];

export const LicenseFormConstants = {
  ERROR: {
    LICENSE_NUMBER: "Please enter license number",
    LICENSE_NUMBER_LENGTH:
      "License number should not be exceed above 100 characters",
    LICENSE_NUMBER_UNIQUE: "License number already exists",
    LICENSE_TYPE_ID: "Please select license Type",
    LICENSE_CODE_ID: "Please select license code",
    EXPIRATION_DATE: "Please select expiration date",
    IS_ONLINE_VERIFIED: "Please select is verified online",
  },
  PLACEHOLDER: {
    LICENSE_NUMBER: "Enter License Number",
    LICENSE_TYPE_ID: "Select License Type",
    LICENSE_CODE_ID: "Select License Code",
    IS_ONLINE_VERIFIED: "Select Is Verified Online",
  },
};
export const SetupUserConstants = {
  SUCCESS_LICENSE_ADD: "License added successfully",
  SUCCESS_LICENSE_UPDATE: "License updated successfully",
  SUCCESS_PAYINFO_ADD: "Pay Information added successfully",
  SUCCESS_PAYINFO_UPDATE: "Pay Information updated successfully",
  ADD_UPDATE_STATUS: { ADD: "add", UPDATE: "update", EDIT: 'edit' },
  ADD_USER: 'Add User',
  EDIT_USER: 'Edit User',
  UNIQUE_ERROR: "Doctor's pay info already exist for same store id, start date and day of weeks",
  PLACEHOLDER: {
    FIRST_NAME: "Enter First Name",
    MIDDLE_NAME: "Enter Middle Name",
    LAST_NAME: "Enter Last Name",
    EMAIL: "Enter Email",
    PAYROLL_ID: "Enter Payroll Id",
    NPI_NUMBER: "Enter NPI Number",
    ROLES: "Select Roles",
    STORE: "Select Store",
    DISTRICT: "Select District",
    COMPANY_TYPE: "Select Company Type",
  }
};

// TODO: remove dummy data after API integration
export const multiselectDummyList = [
  {
    Id: 183,
    Code: "role1",
    Description: "Role 1",
  },
  {
    Id: 184,
    Code: "role2",
    Description: "Role 2",
  },
  {
    Id: 185,
    Code: "role3",
    Description: "Role 3",
  },
  {
    Id: 186,
    Code: "role4",
    Description: "Role 4",
  },
  {
    Id: 187,
    Code: "role5",
    Description: "Role 5",
  },
];

export const selectUserType = [
  {
    value: "Doctor 1",
    label: "Doctor 1",
  },
  {
    value: "Doctor 2",
    label: "Doctor 2",
  },
  {
    value: "Doctor 3",
    label: "Doctor 3",
  },
];

export const UserSetupUserTableHeader: TableHeaderOptions[] = [
  {
    id: "DefaultStore",
    name: "Default Store",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "FirstName",
    name: "First Name",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "LastName",
    name: "Last Name",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  { id: "Email", name: "Email", isSort: true, isFilter: true, type: "string" },
  {
    id: "PayrollId",
    name: "Payroll ID",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "UserTypeName",
    name: "User Type",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "UserRoles",
    name: "User Roles",
    isSort: false,
    isFilter: false,
    type: "string",
  },
  {
    id: "PatientName",
    name: "Patient",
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

export const PayInformationConstants = {
  ERROR: {
    STORE: "Please select store number",
    DEPARTMENT: "Please select department",
    PAY_RATE: "Please enter pay rate",
    PRT: "Please select PRT",
    BRP_EXAM: "Please enter BRP Exam",
    BEL: "Please enter BEL",
    MPS_EPR: "Please enter MPS EPR",
    MEAR: "Please enter MEAR",
    MERWA: "Please enter MERWA",
    CLEPR: "Please enter CLEPR",
    START_DATE: "Please select start date",
    DAY: "Please select day",
  },
  PLACEHOLDER: {
    STORE: "Store Number",
    DEPARTMENT: "Select Department",
    PAY_RATE: "Enter Pay Rates",
    PRT: "Select PRT",
    BRP_EXAM: "Enter BRP Exam",
    BEL: "Enter BEL",
    MPS_EPR: "Enter MPS EPR",
    MEAR: "Enter MEAR",
    MERWA: "Enter MERWA",
    CLEPR: "Enter CLEPR",
    START_DATE: "Select Start Date",
    DAY: "Select Days",
  },
};

export const DefaultFormData = {
  firstName: "",
  middleName: "",
  lastName: "",
  email: "",
  payrollId: "",
  isLocked: false,
  lockedBy: 0,
  isPresaleDiscountAllowed: false,
  isAfterSaleDiscountAllowed: false,
  isWriteOffAllowed: false,
  userRoleMappings: [],
  userStoreAvailabilities: [],
  userCompanyCategoryAvailabilities: [],
  userStoreDistrictAvailabilities: [],
  userTypeId: "0",
  doctor: null,
  DefaultStore: ''
};
export const PsDefaultFormData = {
  FirstName: "",
  MiddleName: "",
  LastName: "",
  Email: "",
  PayrollId: "",
  IsLocked: false,
  LockedBy: 0,
  IsPresaleDiscountAllowed: false,
  IsAfterSaleDiscountAllowed: false,
  IsWriteOffAllowed: false,
  UserRoleMappings: [],
  UserStoreAvailabilities: [],
  UserCompanyCategoryAvailabilities: [],
  UserStoreDistrictAvailabilities: [],
  UserTypeId: "0",
  Doctor: null,
};
export const DefaultDoctorFormData = {
  doctorTypeId: "0",
  npinumber: "",
  doctorLicenses: [],
  doctorStorePayInfos: [],
};

export const FormConstants = {
  ERROR: {
    FIRST_NAME: "Please enter first name",

    LAST_NAME: "Please enter last name",
    EMAIL: "Please enter email",
    PAYROLL_ID: "Please enter payroll id",
    INVALID_PAYROLL_ID: "Payroll Id can have alphanumeric characters only.",
    USER_TYPE_ID: "Please select user type",
    DOCTOR_TYPE_ID: "Please select doctor type",
    NPI_NUMBER: "Please enter NPI number",
    INVALID_NPI_NUMBER: "Please enter valid NPI number",
    NPI_NUMBER_LENGTH: "NPI number should be numeric either of length 10 or 15.",
    DOCTOR_TYPE: "Please select doctor type",
  },
};

export const DefaultFormDataError = {
  firstName: {
    value: "",
    error: false,
    errorMessage: FormConstants.ERROR.FIRST_NAME,
  },
  lastName: {
    value: "",
    error: false,
    errorMessage: FormConstants.ERROR.LAST_NAME,
  },
  email: {
    value: "",
    error: false,
    errorMessage: FormConstants.ERROR.EMAIL,
  },
  payrollId: {
    value: "",
    error: false,
    errorMessage: FormConstants.ERROR.PAYROLL_ID,
  },
  userTypeId: {
    value: "",
    error: false,
    errorMessage: FormConstants.ERROR.USER_TYPE_ID,
  },
  doctorTypeId: {
    value: "",
    error: false,
    errorMessage: FormConstants.ERROR.DOCTOR_TYPE_ID,
  },
  npinumber: {
    value: "",
    error: false,
    errorMessage: FormConstants.ERROR.NPI_NUMBER,
  },
  DefaultStore: {
    value: "",
    error: false,
    errorMessage: "",
  },
};