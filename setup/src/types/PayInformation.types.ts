import dayjs from "dayjs";

export interface PayInformationHeaderDTO {
  header: {
    label: string;
    description: string;
  }[];
}

export interface PayInformationDTO {
  BonusExamLimit: number;
  BonusRatePerExam: number;
  ClexamPayrate: number;
  DayOfWeek: number;
  DayOfWeekName: string;
  DepartmentName: string;
  DoctorDeptId: number;
  DoctorId: number;
  Id: number;
  MrsexamAuditRate: number;
  MrsexamPayRate: number;
  MrsexamrateWhenAudited: number;
  PayRate: number;
  PayRateType: string;
  PayRateTypeId: number;
  StartDate: string;
  StoreId: number;
  StoreNumber: string;
}

export interface FormDTO {
  value: string;
  error: string;
}
export interface PayInformationFormDTO {
  payRate: FormDTO;
  bonusRatePerExam: FormDTO;
  bonusExamLimit: FormDTO;
  mrsexamPayRate: FormDTO;
  mrsexamAuditRate: FormDTO;
  mrsexamrateWhenAudited: FormDTO;
  clexamPayrate: FormDTO;
  department: FormDTO;
  prt: FormDTO;
  day: FormDTO;
  startDate: {
    value: dayjs.Dayjs | null;
    error: string;
  };
  store: FormDTO;
}
export interface AddPayInformationArrayDTO {
  StoreNumber?: string | number;
  DepartmentName: string | number;
  PayRateType: string | number;
  PayRate: string | number;
  BonusRatePerExam: string | number;
  BonusExamLimit: string | number;
  MrsexamPayRate: string | number;
  MrsexamAuditRate: string | number;
  MrsexamrateWhenAudited: string | number;
  StartDate: dayjs.Dayjs | null;
  DayOfWeekName: string | number;
  ClexamPayrate: string | number;
  Id: string | number;
  doctorDeptId: string | number;
  payRateTypeId: string | number;
  storeId: string | number;
  dayOfWeek: string | number;
  StoreCode: number | string;
}

export interface PayInformationpropsDTO {
  action: "add" | "update" | string;
  payinformationArray: AddPayInformationArrayDTO[];
  setPayinformationArray: React.Dispatch<
    React.SetStateAction<AddPayInformationArrayDTO[]>
  >;
  doctorId: number;
}

export interface PayInformationModalProps {
  action: "add" | "update" | string;
  handleClose: () => void;
  payinformationArray: AddPayInformationArrayDTO[];
  setPayinformationArray: React.Dispatch<
    React.SetStateAction<AddPayInformationArrayDTO[]>
  >;
  prefilledFormData: PayInformationFormDTO | null;
  Id: number;
  doctorId: number;
}
