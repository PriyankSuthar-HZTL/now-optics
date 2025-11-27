import TextField from "@mui/material/TextField";
import React from "react";
import { INPUT_MASK } from "@root/host/src/constants/common.constants";
import { useMaskInput } from "@root/host/src/hooks/useMaskInput";
import { PhoneComp } from "@/types/insuranceCarriers.types";

const PhoneNumber = (props: PhoneComp) => {
    const { value: maskedMobileNumber, ref: maskedMobileNumberRef } =
        useMaskInput(
            INPUT_MASK.MOBILE_NUMBER,
            props.value,
            (unmaskedValue) => {
                const newPhones = [...props.formValues.phones];
                newPhones[props.index] = {
                    ...newPhones[props.index],
                    phoneNumber: {
                        ...newPhones[props.index].phoneNumber,
                        value: unmaskedValue,
                        error: false,
                    },
                };
                props.setFormValues({
                    ...props.formValues,
                    phones: newPhones,
                });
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

export default PhoneNumber;
