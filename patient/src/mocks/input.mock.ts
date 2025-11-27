import { BaseInputTypes, CheckboxProps, SelectInputProps } from "../types/BaseInput.types";

export const InputMock: BaseInputTypes = {
  label: "Test label",
  error: true,
  errorText: "Test error",
};

export const SelectInputMock: SelectInputProps = {
  label: "Test label",
  required: true,
  options: [
    {
      label: "Test label",
      value: 1,
    },
  ],
  value: 1,
  error : true,
  errorText : "Select Input error"
};

export const CheckboxMock : CheckboxProps = {
  checked : true,
  handleChange : () => null,
  id : "testcheckbox",
  label : "test label",
  name : "test name",
  className : "test className"

}
