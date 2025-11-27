import TextField from "@mui/material/TextField";
import React from "react";
import { INPUT_MASK } from "@root/host/src/constants/common.constants";
import { useMaskInput } from "@root/host/src/hooks/useMaskInput";
import { useFormContext } from "react-hook-form";

const PhoneNumberComp = (props: any) => {
  const {getValues, setValue, clearErrors} = useFormContext();
  const { value: maskedMobileNumber, ref: maskedMobileNumberRef } =
    useMaskInput(
      INPUT_MASK.MOBILE_NUMBER,
      props.value && props.value,
      (unmaskedValue) => {
        const newPhones = getValues("storePhoneMappings");
        newPhones[props.index].PhoneNumber = unmaskedValue;
        setValue("storePhoneMappings", newPhones);
        clearErrors(`storePhoneMappings[${props.index}].PhoneNumber`);
      }
    );

  return (
    <div>
      {" "}
      <TextField
        margin="normal"
        required
        fullWidth
        id={props.id}
        placeholder={props.placeholder}
        name={props.name}
        type={props.type}
        className={props.className}
        value={maskedMobileNumber}
        inputProps={{
          maxLength: 14,
          pattern: "[0-9]*",
          inputMode: "numeric",
        }}
        inputRef={maskedMobileNumberRef}
        error={props.error}
        helperText={props.helperText}
      />
    </div>
  );
};

export default PhoneNumberComp;
