import { SelectChangeEvent, SxProps } from "@mui/material";
import { Dayjs } from "dayjs";
import { FormEventHandler, ReactNode } from "react";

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
  maxLength?: number;
  disableStyle?: boolean;
  type?: string;
  onChange?: (
    event: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => void;
  onBlur?: (
    event: React.FocusEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => void;
  onInput?: FormEventHandler<HTMLDivElement> | undefined;
  onWheel?: (e: React.WheelEvent<HTMLInputElement>) => void;
  autoFocus?: boolean;
  multiline?: boolean;
};
export interface DateInputProps
  extends Omit<BaseInputTypes, "onChange" | "value"> {
  onChange?: (value: any) => void;
  minDate?: Dayjs;
  maxDate?: Dayjs;
  value?: Dayjs | null | string;
}
export interface InputProps extends BaseInputTypes {
  pattern?: string;
}

export type SelectOptions = {
  value: string | number;
  label: string;
  disabled?: boolean;
};

export interface SelectInputProps extends Omit<BaseInputTypes, "onChange"> {
  options: SelectOptions[];
  value: string | number | undefined;
  onChange?: (event: SelectChangeEvent<string | number>) => void;
  renderValue?: ((value: string | number) => ReactNode) | undefined;
}

export type CheckboxProps = {
  checked: boolean;
  label: string;
  id: string;
  name: string;
  className?: string;
  handleChange: () => void;
};

export type TableHeaderOptions = {
  id: string;
  name: string;
  isSort?: boolean;
  isFilter?: boolean;
  type?: string;
  defaultFilterOption?: number;
};
