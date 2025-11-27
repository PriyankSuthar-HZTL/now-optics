import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import styles from "./../Forms.module.scss";
import { Controller, useFormContext } from "react-hook-form";
import { FormHelperText } from "@mui/material";
import { isNumeric } from "@root/host/src/constants/common.constants";
import { useState, useEffect } from "react";
import { ZipCodeMask } from "@/components/common/ZipCodeMask/ZipCodeMask";

export type TextFieldProp = {
  label: string;
  placeholder: string;
  isDisable?: boolean;
  formKey: string | any;
  numeric?: boolean;
  usedFor?: string;
  phoneNumberVal?: string;
  phoneNumberRef?: string | any;
};

const TextFieldBox: React.FC<TextFieldProp> = ({
  label,
  placeholder,
  isDisable,
  formKey,
  numeric,
  usedFor,
  phoneNumberVal,
  phoneNumberRef,
}) => {
  const { control, getValues } = useFormContext();
  const [maskedValue, setMaskedValue] = useState<string>("");

  useEffect(() => {
    if (usedFor === "ZIP_CODE") {
      setMaskedValue(getValues(formKey));
    }
  }, [formKey, usedFor]);
  return (
    <Controller
      name={formKey}
      control={control}
      render={({ field, fieldState }) => (
        <Box className={styles.fieldWrapper}>
          <Typography className={styles.label}>{label}</Typography>
          {usedFor === "ZIP_CODE" ? (
            <TextField
              fullWidth
              placeholder={placeholder}
              disabled={isDisable}
              value={maskedValue}
              InputProps={{
                classes: {
                  root: `${styles.formInputGridItem} ${
                    isDisable ? styles.disabled : ""
                  }`,
                },
                inputComponent: ZipCodeMask as any,
              }}
              onChange={(e) => {
                setMaskedValue(e.target.value);
                const unMaskedValue = e.target.value.replace(/-/g, "");
                field.onChange({
                  ...e,
                  target: { ...e.target, value: unMaskedValue },
                });
              }}
              onBlur={(e) => {
                field.onBlur();
              }}
              error={!!fieldState?.error}
            />
          ) : formKey === "PhoneNumber" ? (
            <TextField
              variant="outlined"
              fullWidth
              placeholder={placeholder}
              disabled={isDisable}
              InputProps={{
                classes: {
                  root: `${styles.formInputGridItem} ${
                    isDisable ? styles.disabled : ""
                  }`,
                },
              }}
              value={phoneNumberVal || ""}
              error={!!fieldState?.error}
              inputRef={phoneNumberRef}
              onBlur={(e) => {
                field.onBlur();
              }}
            />
          ) : (
            <TextField
              fullWidth
              placeholder={placeholder}
              disabled={isDisable}
              value={field.value || ""}
              InputProps={{
                classes: {
                  root: `${styles.formInputGridItem} ${
                    isDisable ? styles.disabled : ""
                  }`,
                },
              }}
              onChange={(e) => {
                if (numeric) {
                  let value = e.target.value;
                  if (isNumeric.test(value) || !value) {
                    field.onChange(e);
                  }
                } else {
                  field.onChange(e);
                }
              }}
              onBlur={(e) => {
                field.onBlur();
              }}
              error={!!fieldState?.error}
            />
          )}
          {!!fieldState?.error && (
            <FormHelperText className={styles.error}>
              {fieldState?.error?.message}
            </FormHelperText>
          )}
        </Box>
      )}
    />
  );
};

export default TextFieldBox;
