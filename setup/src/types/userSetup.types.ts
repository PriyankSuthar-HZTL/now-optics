import { Dayjs } from "dayjs";


export interface UserTypeDTO {
  value: string;
  label: string;
}


export interface AddUserTableHeaderDTO {
  label: string;
  sorting: boolean;
  dataKey?: string;
}
export interface AddUserTableContentDTO {
  Id: number;
  UserId?: number;
  DoctorId?: number;
  LicenseNumber: string;
  LicenseTypeId: number;
  ExpirationDate: Dayjs | null;
  LicenseCodeId: number;
  IsOnlineVerified: boolean;
  LicenseTypeDescription?: string;
  LicenseCodeDescription?: string;
}

export interface CommonDropdownDTO {
  Id: number;
  Code: string;
  Description: string;
}

export interface LicenseFormDTO {
  licenseNumber: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  licenseTypeId: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  licenseCodeId: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  expirationDate: {
    value: Dayjs | null;
    error: boolean;
    errorMessage: string;
  };
  isOnlineVerified: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
}
export interface LicenseFormParamDTO {
  DoctorId: number,
  LicenseNumber: string,
  LicenseTypeId: number,
  LicenseCodeId: number,
  ExpirationDate: Dayjs,
  IsOnlineVerified: boolean,
}
export interface LicenseFormResponseDTO {
  Error: ErrorDTO;
  Result: null;
  SuccessMessage: string;
}
export interface ErrorDTO {
  Description: string;
  Code: string;
  Message: string;
  ResolvingHelpText: string;
}


export interface UserSetupUserTableDataResultDTO {
  Id: number,
  FirstName: string,
  MiddleName: string | null,
  LastName: string,
  Email: string,
  IsLocked: boolean,
  IsPresaleDiscountAllowed: boolean,
  IsAfterSaleDiscountAllowed: boolean,
  UserTypeId: number,
  UserTypeName: string,
  PayrollId: string | number,
  PatientName: string | null,
  PatientId: number | null,
  DefaultStore?: string;
  Roles?: string;
}
export interface UserSetupUserTableDataDTO {
  data: {
    Error: string | null;
    Result: {
      Results: UserSetupUserTableDataResultDTO[],
      CurrentPage: number,
      PageCount: number,
      PageSize: number,
      RowCount: number
    },
    SuccessMessage: string;
  }
  sorting: boolean;
  dataKey?: string;
}

export interface FormDataUserSetupDTO {
  id?: number | string;
  firstName: string;
  middleName: string;
  lastName: string;
  email: string;
  payrollId: string;
  isLocked: boolean;
  lockedSince?: Dayjs | null;
  lockedBy: number;
  isPresaleDiscountAllowed: boolean;
  isAfterSaleDiscountAllowed?: boolean;
  isWriteOffAllowed?: boolean;
  userRoleMappings: number[] | [] | string[];
  userStoreAvailabilities: number[] | [] | string[] | undefined;
  userCompanyCategoryAvailabilities: number[] | [] | string[];
  userStoreDistrictAvailabilities: number[] | [] | string[];
  userTypeId: number | string | unknown;
  doctor?: FormDataDoctorDTO | null;
  DefaultStore?: string;
}
export interface FormDataDoctorDTO {
  userId?: number | string;
  doctorTypeId?: number | string;
  npinumber?: number | string;
  doctorLicenses?: FormDataDoctorLicensesDTO[] | [];
  doctorStorePayInfos?: FormDataDoctorStorePayInfosDTO[] | [];
  doctorId?: number | string;
}
export interface FormDataDoctorStorePayInfosDTO {
  doctorId?: number | string;
  id?: number | string;
  storeId: number;
  doctorDeptId: number;
  payRateTypeId: number;
  payRate: number;
  bonusRatePerExam: number;
  bonusExamLimit: number;
  mrsexamPayRate: number;
  mrsexamAuditRate: number;
  mrsexamrateWhenAudited: number;
  startDate: Dayjs | null;
  dayOfWeek: number;
  clexamPayrate: number;
}

export interface FormDataDoctorLicensesDTO {
  doctorId?: number | string;
  licenseNumber?: string;
  licenseTypeId?: number | string;
  expirationDate?: Dayjs | null;
  licenseCodeId?: number;
  id?: number;
  isOnlineVerified?: boolean;
}
export interface PsFormDataUserSetupDTO {
  Id?: number | string;
  FirstName: string;
  MiddleName: string;
  LastName: string;
  Email: string;
  PayrollId: string;
  IsLocked: boolean;
  LockedSince?: Dayjs | null;
  LockedBy: number;
  IsPresaleDiscountAllowed: boolean;
  IsAfterSaleDiscountAllowed?: boolean;
  IsWriteOffAllowed?: boolean;
  UserRoleMappings: number[] | [] | string[];
  UserStoreAvailabilities?: number[] | [] | string[] | undefined | any;
  UserCompanyCategoryAvailabilities: number[] | [] | string[];
  UserStoreDistrictAvailabilities: number[] | [] | string[];
  UserTypeId: number | string | unknown;
  Doctor?: PsFormDataDoctorDTO | null;
  DefaultStore?: string;
}
export interface PsFormDataDoctorDTO {
  DoctorId?: number | string;
  UserId?: number | string;
  DoctorTypeId?: number | string;
  Npinumber?: string | number;
  DoctorLicenses?: PsFormDataDoctorLicensesDTO[] | [];
  DoctorStorePayInfos?: PsFormDataDoctorStorePayInfosDTO[] | [];
}
export interface PsFormDataDoctorStorePayInfosDTO {
  DoctorId?: number | string;
  Id?: number | string;
  StoreId: number;
  DoctorDeptId: number;
  PayRateTypeId: number;
  PayRate: number;
  BonusRatePerExam: number;
  BonusExamLimit: number;
  MrsexamPayRate: number;
  MrsexamAuditRate: number;
  MrsexamrateWhenAudited: number;
  StartDate: Dayjs | null;
  DayOfWeek: number;
  ClexamPayrate: number;
}

export interface PsFormDataDoctorLicensesDTO {
  DoctorId?: number | string;
  LicenseNumber?: string;
  LicenseTypeId?: number | string;
  ExpirationDate?: Dayjs | null;
  LicenseCodeId?: number;
  Id?: number;
  IsOnlineVerified?: boolean;
}

export interface SelectOptionDTO {
  Id: number;
  Code: string;
  Description: string;
  IsDoctorLicenseAndPayInfoRequired?: boolean;
}


export interface UserSetupFormDataErrorDTO {
  firstName: {
    value: string | unknown;
    error: boolean;
    errorMessage: string;
  };
  lastName: {
    value: string | unknown;
    error: boolean;
    errorMessage: string;
  };
  email: {
    value: string | unknown;
    error: boolean;
    errorMessage: string;
  };
  payrollId: {
    value: string | number | unknown;
    error: boolean;
    errorMessage: string;
  };
  doctorTypeId: {
    value: string | number;
    error: boolean;
    errorMessage: string;
  };
  npinumber: {
    value: string | number | unknown;
    error: boolean;
    errorMessage: string;
  };
  userTypeId: {
    value: string | number;
    error: boolean;
    errorMessage: string;
  };
  DefaultStore: {
    value: string ;
    error: boolean;
    errorMessage: string;
  };
}

export interface SelectOption {
  Id: number;
  Code: string;
  Description: string;
}

export interface ListDataProps {
  Id: number;
  Code: string;
  Description: string;
  value?: string;
  templateValue?: string;
  error?: string;
  templateError?: string;
}
export interface MultiSelectProps {
  label: string | React.ReactNode;
  list: ListDataProps[];
  value: ListDataProps[];
  changeHandler(newValue: ListDataProps[], keyName: string): void;
  keyName: string;
  required?: boolean;
  disabled?: boolean;
  placeHolderText?: string;
  onChange?: React.Dispatch<React.SetStateAction<string>>;
  err?: {
    error?: boolean;
    errorMessage?: string;
  };
  loading?: boolean;
}

export interface FormDataUserSetupUpdateDTO {
  id?: number | string;
  firstName: string;
  middleName: string;
  lastName: string;
  email: string;
  payrollId: string | number;
  isLocked: boolean;
  lockedSince?: Dayjs | null;
  lockedBy: number;
  isPresaleDiscountAllowed: boolean;
  isAfterSaleDiscountAllowed?: boolean;
  isWriteOffAllowed?: boolean;
  userRoleMappings: number[] | [] | string[];
  userTypeId: number | string | unknown;
  doctorUpdateModel?: FormDataDoctorDTO | null;
  defaultStoreId?: string;
}

export interface FormDataUserSetupUpdateAvailablityDTO {
  userId?: number | string;
  userStoreAvailabilities: number[] | [] | string[] | undefined;
  userCompanyCategoryAvailabilities: number[] | [] | string[];
  userStoreDistrictAvailabilities: number[] | [] | string[];
  defaultStoreId?: string;
}

export interface LinkPatientDTO{
  userId: number;
  patientId: number;
}