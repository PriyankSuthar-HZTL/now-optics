import Box from "@mui/material/Box";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Typography from "@mui/material/Typography";
import styles from "./../Forms.module.scss";
import {
  Controller,
  useFormContext,
} from "react-hook-form";
import { FormHelperText } from "@mui/material";

export type SelectFieldProp = {
  label: string;
  placeholder: string;
  isDisable?: boolean;
  options: any[];
  isCountryCode?: boolean;
  formKey: any;
};
const SelectFieldBox: React.FC<SelectFieldProp> = ({
  label,
  placeholder,
  isDisable,
  options,
  isCountryCode,
  formKey,
}) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={formKey}
      control={control}
      render={({ field, fieldState }) => (
        <Box className={styles.fieldWrapper}>
          <Typography className={styles.label}>{label}</Typography>
          <Select
            fullWidth
            className={styles.formInputGridItem}
            displayEmpty
            value={field.value}
            renderValue={(value: any) => {
              const option: any = options.find(({ Id }) => Id === value);
              return option
                ? isCountryCode
                  ? `${option.IsdCode}(${option.Code})`
                  : option.Description
                : placeholder;
            }}
            onChange={(e) => {
              field.onChange(e);
            }}
            error={!!fieldState?.error}
          >
            {options.map((option) => (
              <MenuItem key={option.Id} value={option.Id}>
                {isCountryCode
                  ? `${option.IsdCode}(${option.Code})`
                  : option.Description}
              </MenuItem>
            ))}
          </Select>
          {!!fieldState?.error && <FormHelperText className={styles.error}>{fieldState?.error?.message}</FormHelperText>}
        </Box>
      )}
    />
  );
};

export default SelectFieldBox;
