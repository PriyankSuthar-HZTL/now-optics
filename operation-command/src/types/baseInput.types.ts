import { SelectChangeEvent, SxProps } from "@mui/material";
import { Dayjs } from "dayjs";
import { ReactNode, Ref } from "react";

export type Order = "asc" | "desc";
export type BaseInputTypes = {
  for?: string;
  id?: string;
  required?: boolean;
  label?: string;
  placeholder?: string;
  error?: boolean;
  errorText?: string;
  sx?: SxProps;
  className?: string;
  labelClassName?: string;
  value?: string | number | null;
  disabled?: boolean;
  name?: string;
  helperText?: string;
  disableStyle?: boolean;
  onChange?: (
    event: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => void;
  onBlur?: (
    event: React.FocusEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => void;
  autoFocus?: boolean;
};
export interface DateInputProps
  extends Omit<BaseInputTypes, "onChange" | "value"> {
  onChange?: (value: any) => void;
  minDate?: Dayjs;
  maxDate?: Dayjs;
  value?: Dayjs | null | string;
}
export interface InputProps extends BaseInputTypes {
  fullWidth?: boolean;
  readOnly?: boolean;
  className?: string;
  maxLength?: number;
  inputRef?: Ref<any>;
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
}

export type SelectOptions = {
  value: string | number;
  label: string | number;
};

export interface SelectInputProps extends Omit<BaseInputTypes, "onChange"> {
  options: SelectOptions[];
  value: string | number | undefined;
  onChange?: (event: SelectChangeEvent<string | number>) => void;
  readOnly?: boolean;
  fullWidth?: boolean;
  displayEmpty?: boolean;
  renderValue?: (selected: string | number) => React.ReactNode;
}

export interface CustomSelectDTO {
  label?: string;
  items?: MenuItemDTO[];
  placeHolder?: string;
  defaultValue?: string;
  clasName?: string;
  type?: string;
  disabled?: boolean;
  labelStyle?: string;
  outerStyle?: string;
  customselectclass?: string;
  custommenuliststyle?: string;
  [x: string]: any;
}

export interface MenuItemDTO {
  name: number | string;
  value: string | number;
}

export interface CustomInputDTO {
  label?: string;
  placeHolder?: string;
  defaultValue?: string;
  clasName?: string;
  type?: string;
  disabled?: boolean;
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
  labelStyle?: string;
  outerStyle?: string;
  [x: string]: any;
}
