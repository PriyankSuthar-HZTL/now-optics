import {
  SelectChangeEvent,
  AutocompleteInputChangeReason,
} from "@mui/material";
import { TableHeaderOptions } from "@root/host/src/types/Header.types";
import dayjs from "dayjs";
import React, { SyntheticEvent } from "react";
import { EasyReorderDataDTO } from "./easyReorder.types";

export interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
  className?: string;
}

export interface TabObject {
  label: string;
  index: number;
  renderComponent: React.ComponentType<{}>;
}

export interface BasicTabsProps {
  initialValue: number;
  customStyle?: object;
  allTabs: TabObject[];
}

export interface TableColumn {
  id: string;
  label: string;
  sorting?: boolean;
  isFilter?: boolean;
  minWidth?: number;
  type?: any;
  align?: "right" | "center" | "left";
}

export interface TableRow {
  [key: string]: any;
}

export interface BasicTableProps {
  columns: TableColumn[];
  rows: TableRow[];
  showTableAction: boolean;
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  rowsPerPage: number;
  setRowsPerPage: (rowsPerPage: number) => void;
  dataCount: number;
  handleRequestSort: (
    event: React.MouseEvent<unknown>,
    property: string
  ) => void;
  actionOnEdit(Id: number): void;
  actionOnDelete(Id: number): void;
  deactive?: boolean;
  setSwitchFlag?: React.Dispatch<React.SetStateAction<boolean>>;
  setId: React.Dispatch<React.SetStateAction<number>>;
  handleFilterClick: (
    event: React.MouseEvent<HTMLElement, MouseEvent>,
    header: TableHeaderOptions,
    index: number
  ) => void;
  canUpdate?: boolean;
  canDelete?: boolean;
  canActivate?: boolean;
  orderBy?: string | null;
  order?: Order | null;
  activeId?: number;
  loading?: boolean;
}

export interface BasicCheckboxProps {
  checked: boolean;
  setChecked?: React.Dispatch<React.SetStateAction<boolean>>;
  handleChange(event: React.ChangeEvent<HTMLInputElement>): void;
  label: string;
  color?: string;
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



export interface DropdownProps {
  label?: string;
  value: string;
  showLabel: boolean;
  list: ListDataProps[];
  handleChange(event: SelectChangeEvent<string>): void;
  width?: string;
  firstItem?: string;
  error: string;
  isMandatory?: boolean;
}

export interface BrandListProps {
  BrandId: number;
  EmailTemplateId: string;
  PartialEmailTemplateId: string | null;
  reminderTime: string | null;
}
export interface DemographicSelectedObject {
  CompanyCategoryList: number[];
  IsEmail: boolean;
  IsSms: boolean;
  SmsContent: string;
  SmsContentVariables: number[];
  StateList: number[];
  Stores: number[];
  MarketingDmaList: number[];
  PatientCommunicationSubType: string;
  BrandList: BrandListProps[];
}

export interface SchedulerSelectedObject {
  AppointmentStatus: number;
  AppointmentTypes: number[];
  CompanyCategoryList: number[];
  Id: number;
  IsEmail: boolean;
  IsReminder: boolean;
  IsReminderBasedOnApptStartTime: boolean;
  IsSms: boolean;
  SmsContent: string;
  SmsContentVariables: number[];
  StateList: number[];
  Stores: number[];
  BrandList: BrandListProps[];
}

export interface AddOrderProps {
  open: boolean;
  handleClose(): void;
}

export interface AddDemographicProps extends AddOrderProps {
  action: string;
  Id: number;
  fetchData?: () => Promise<void>;
}

export interface CustomDatepickerProps {
  label: string;
  value: dayjs.Dayjs | null;
  handleChange(): void;
  error: boolean;
  helperText: string;
  placeholder: string;
}

export interface InputBoxProps {
  id: string;
  labelName: string;
  placeHolderName: string;
  value: string;
  handler?(e: React.ChangeEvent<HTMLInputElement>): void;
  required: boolean;
  type: string;
  style?: object;
  error?: string;
  disabled?: boolean;
  multiline?: boolean;
}

export interface TextAreaProps extends InputBoxProps {
  row: number;
}

export interface HeaderProps {
  title: string;
  showBorder: boolean;
}

export interface SingleOrderData {
  value: string;
  error: string;
}

export interface SendEmailDTO {
  brand: SingleOrderData;
  emailId: SingleOrderData;
  emailTemplateId: SingleOrderData;
}

export interface ReminderDataDTO {
  dateData: SingleOrderData;
  reminderHour: SingleOrderData;
  reminderMins: SingleOrderData;
  delayHours: SingleOrderData;
  delayMins: SingleOrderData;
  delaySecs: SingleOrderData;
  emailTemplate: SingleOrderData;
}

export interface MultiselectRecord {
  title: string;
  id: number;
  value?: string;
  error?: string;
}

export interface SendSmsDTO {
  smsContent: SingleOrderData;
  smsContentTwo: SingleOrderData;
  smsVariable: ListDataProps[];
  smsVariableTwo: ListDataProps[];
}

export interface OrderDataDTO {
  orderStatus: SingleOrderData;
  orderType: SingleOrderData;
  orderSource: ListDataProps[];
  orderJobType: ListDataProps[];
  shippingMode: ListDataProps[];
  company: ListDataProps[];
  dma: ListDataProps[];
  state: ListDataProps[];
  brand: ListDataProps[];
  store: ListDataProps[];
  contactRxRejectionReason?: ListDataProps[];
}

export interface MyAccountDataDTO {
  communicationType: SingleOrderData;
  company: ListDataProps[];
  brand: ListDataProps[];
  dma: ListDataProps[];
  state: ListDataProps[];
  store: ListDataProps[];
}

export interface MyAccountOnlyMultiselectDataDTO {
  company: ListDataProps[];
  brand: ListDataProps[];
  dma: ListDataProps[];
  state: ListDataProps[];
  store: ListDataProps[];
  appointmentType: ListDataProps[];
}

export interface RxRenewalOnlyMultiselectDataDTO {
  company: ListDataProps[];
  brand: ListDataProps[];
  dma: ListDataProps[];
  state: ListDataProps[];
  store: ListDataProps[];
}

export interface MyAccountGetDTO {
  company: ListDataProps[];
  brand: ListDataProps[];
  dma: ListDataProps[];
  state: ListDataProps[];
  store: ListDataProps[];
}

export interface AddOrderMultiselectDataDTO extends MyAccountGetDTO {
  orderSource: MultiselectRecord[];
  shippingMode: MultiselectRecord[];
  orderJobType: MultiselectRecord[];
}

export interface MultiSelectProps {
  label: string | React.ReactNode;
  list: ListDataProps[];
  value: ListDataProps[];
  changeHandler(newValue: ListDataProps[], keyName: string): void;
  keyName: string;
  required?: boolean;
  error?: string;
  disabled?: boolean;
}

export interface SendEmailMyAccountProps {
  brands: ListDataProps[];
  setMyAccount?: React.Dispatch<React.SetStateAction<MyAccountDataDTO>>;
  setScheduling?: React.Dispatch<React.SetStateAction<SchedulingModalDataDTO>>;
  setRxRenewal?: React.Dispatch<React.SetStateAction<RxRenewalDataDTO>>;
  showDivider?: boolean;
  setStantonAccess?: React.Dispatch<React.SetStateAction<StantonAccessDataDTO>>;
  setEasyReorder?: React.Dispatch<React.SetStateAction<EasyReorderDataDTO>>;

}

export interface SendSmsMyAccountDataDTO {
  smsContent: SingleOrderData;
  smsVariables: ListDataProps[];
}

export interface SendSmsOrderDTO {
  sendSmsData: SendSmsDTO;
  setSendSmsData: React.Dispatch<React.SetStateAction<SendSmsDTO>>;
  list: ListDataProps[];
  showDivider?: boolean;
}

export interface SendSmsMyAccountProps {
  myAccountSendSms: SendSmsMyAccountDataDTO;
  setMyAccountSendSms: React.Dispatch<
    React.SetStateAction<SendSmsMyAccountDataDTO>
  >;
  smsVariables: ListDataProps[];
  showDivider?: boolean;
}

export interface SchedulingModalDataDTO {
  company: ListDataProps[];
  brand: ListDataProps[];
  dma: ListDataProps[];
  state: ListDataProps[];
  store: ListDataProps[];
  appointmentType: ListDataProps[];
  appointmentStatus: SingleOrderData;
}

export interface RxRenewalDataDTO {
  company: ListDataProps[];
  brand: ListDataProps[];
  dma: ListDataProps[];
  state: ListDataProps[];
  store: ListDataProps[];
  rxCategory: SingleOrderData;
  rxStatus: SingleOrderData;
}

export interface StantonAccessDataDTO {
  type: SingleOrderData;
  company: ListDataProps[];
  brand: ListDataProps[];
  dma: ListDataProps[];
  state: ListDataProps[];
  store: ListDataProps[];
}

export interface RxRenewalDropdownProps {
  rxCategory: SingleOrderData;
  rxStatus: SingleOrderData;
}

export interface SingleReminder {
  hours: string;
  mins: string;
}

export interface SchedulerReminderState {
  [key: string]: {
    value: SingleOrderData;
    templateValue: SingleOrderData;
    totalReminder: SingleReminder[];
    brand: string;
    Id: number;
  };
}

export interface TotalReminder {
  sign: string;
  mins: string;
}

export interface AddOrderReminderProps {
  value: SingleOrderData;
  templateValue: SingleOrderData;
  totalReminder: TotalReminder;
  brand: string;
  Id: number;
}

export interface AddOrderReminderArrayProps {
  data: AddOrderReminderProps[];
}

export interface SmsReminderProps {
  SmsContentVariables: ListDataProps[];
  PartialSmsContentVariables: ListDataProps[];
  SmsContent: SingleOrderData;
  SmsPartialContent: SingleOrderData;
  ReminderTime?: number;
}

export interface SendReminderSchedulingProps {
  schedulingReminder: AddOrderReminderArrayProps[];
  setSchedulinReminder: React.Dispatch<
    React.SetStateAction<AddOrderReminderArrayProps[]>
  >;
  scheduling: boolean;
  showGridTemplate?: boolean;
  smsData: SmsReminderProps[];
  smsVariables: ListDataProps[];
  setSmsData: React.Dispatch<React.SetStateAction<SmsReminderProps[]>>;
  showTheSmsReminder: boolean;
  hasPartial: boolean;
  noNegativeReminder?: boolean;
}

export interface SendEmailOrderDTO {
  brands: ListDataProps[];
  setOrderData: React.Dispatch<React.SetStateAction<OrderDataDTO>>;
  showDivider?: boolean;
}

export type Order = "asc" | "desc";

export interface patientCommunicationParamsType {
  email?: string;
  filters?: string;
  pageNumber: number;
  pageSize?: number;
  sortDescending?: boolean;
  sortField?: string;
}

export interface TableQueryParamsDTO {
  pageNumber?: number;
  pageSize?: number;
  sortDescending?: boolean;
  sortField?: string;
  filters?: string;
  email?: string;
}

export interface brandMapping {
  brandId: number | null;
  emailTemplateId: string;
  partialEmailTemplateId: string;
  reminderTime: string;
}
export interface MyAccountPayload {
  patientCommunicationSubTypeId: number;
  companyCategoryIds: number[];
  storeIds: number[];
  marketingDmaIds: number[];
  stateIds: number[];
  brandMappings: brandMapping[];
  isSendSms: boolean;
  isSendEmail: boolean;
  delayTime: string | null;
  smsContent: string;
  smsContentVariables: number[];
}

export interface OrderPayload {
  orderStatusId: number;
  orderTypes: number[];
  orderJobType: number[];
  orderSourceTypes: number[];
  orderShippingMode: number[];
  isReminder: boolean;
  partialSmsContent: string;
  isReminderBasedOnCutOffTime: boolean;
  partialSmsContentVariables: number[];
  dayCutOffTime: string | null;
  companyCategoryIds: number[];
  storeIds: number[];
  marketingDmaIds: number[];
  stateIds: number[];
  brandMappings: brandMapping[];
  isSendSms: boolean;
  isSendEmail: boolean;
  delayTime: string | null;
  smsContent: string;
  smsContentVariables: number[];
  SmsBrandMapping: smsMapping[];
  IsForRejectedOrder?: boolean;
  RejectionReasons?: number[];
  IsDoNotCheckCurrentStatus?: boolean;
}

export interface smsMapping {
  PartialSmsContent: string;
  SmsContentVariables: number[];
  PartialSmsContentVariables: number[];
  SmsContent: string;
  ReminderTime: string;
}
export interface SchedulingPayload {
  appointmentTypeIds: number[];
  appointmentStatusId: number;
  isReminder: boolean;
  isReminderBasedOnApptStartTime: boolean;
  companyCategoryIds: number[];
  storeIds: number[];
  marketingDmaIds: number[];
  stateIds: number[];
  brandMappings: brandMapping[];
  isSendSms: boolean;
  isSendEmail: boolean;
  delayTime: string | null;
  smsContent: string;
  smsContentVariables: number[];
  SmsBrandMapping?: smsMapping[];
}

export interface RxRenewalPayload {
  rxCategoryId: number;
  statusId: number;
  isReminder: boolean;
  companyCategoryIds: number[];
  storeIds: number[];
  marketingDmaIds: number[];
  stateIds: number[];
  smsContent: string;
  smsContentVariables: number[];
  brandMappings: brandMapping[];
  isSendSms: boolean;
  isSendEmail: boolean;
  SmsBrandMapping?: smsMapping[];
  patientCommunicationId?: number;
  Id?: number;
}

export interface StantonAccessPayload {
  typeId: number;
  isReminder: boolean;
  isSendSms: boolean;
  isSendEmail: boolean;
  companyCategoryIds: number[];
  storeIds: number[];
  marketingDmaIds: number[];
  stateIds: number[];
  smsContent: string;
  smsContentVariables: number[];
  brandMappings: brandMapping[];
  SmsBrandMapping: smsMapping[];
  Id?: number;
}


export interface AutocompleteCompProps {
  loading: boolean;
  storeInputValue: string;
  store: ListDataProps[];
  gridSize: number;
  handleChangeMultiselectDropDown(
    newValue: ListDataProps[],
    keyName: string
  ): void;
  handleStoreInputChange(
    _event: SyntheticEvent<Element, Event>,
    value: string,
    _reason: AutocompleteInputChangeReason
  ): void;
  options: ListDataProps[];
}

export interface ErrorObj {
  message: string;
  [key: string]: any;
}

export interface DaycuttoffProps {
  value: SingleReminder;
  handleChangeTime(e: SelectChangeEvent<string>, key: string): void;
}

export interface OrderPayloadForEdit extends OrderPayload {
  id: number;
}

export interface CommonDropDownDTO {
  Id: number;
  Code: string;
  Description: string;
}

export interface EmailTemplatesDTO {
  BrandCode: string;
  BrandId: number;
  BrandName: string;
  EmailTemplateId: string;
  PartialEmailTemplateId: string;
}
