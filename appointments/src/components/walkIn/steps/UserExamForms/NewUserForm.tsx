import {
  CountryCode,
  Gender,
  ReservationFormFull,
} from "@/types/bookEyeExamSteps.types";
import {
  Box,
  Button,
  FormHelperText,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../../host/src/constants/auth.constants";
import {
  DATE_FORMAT,
  INPUT_MASK,
  isEmailValidRegex,
  isMobileNumberValidRegex,
  isNameValidRegex,
  isZipcodeValidRegex,
} from "../../../../../../host/src/constants/common.constants";
import React, { FunctionComponent, useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import style from "./../Steps.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";
import { useIMask } from "react-imask";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;
import dayjs from "dayjs";
import { formatPhoneNumber } from "@root/host/src/utils/common.utils";

interface Props {
  dob: string;
  back: () => void;
  phoneNumber: string;
  genders: Gender[];
  countryCodes: CountryCode[];
  createNewPatient: (data: ReservationFormFull) => void;
}

function NewUserForm({
  dob,
  phoneNumber,
  back,
  genders,
  createNewPatient,
}: Props) {
  const methods = useForm<ReservationFormFull>({
    mode: "onChange",
    defaultValues: {
      phoneNumber,
      dob: dayjs(dob).format(DATE_FORMAT),
      firstName: "",
      lastName: "",
      email: "",
      gender: "",
      zipCode: "",
    },
  });
  const [zipCodeMaskOpts, setzipCodeMaskOpts] = React.useState({
    mask: INPUT_MASK.ZIP_CODE,
  });
  const [formattedInputValue, setFormattedInputValue] = React.useState("");
  const { ref: zipMaskRef, typedValue: zipValue } = useIMask(zipCodeMaskOpts);

  const registerFormValidation = () => {
    methods.register("firstName", {
      maxLength: {
        value: 50,
        message: ERROR_MESSAGE.FIRST_NAME_CHAR_LIMIT + "50",
      },
      required: {
        value: true,
        message: ERROR_MESSAGE.FIRST_NAME,
      },
      validate: (name) => {
        return isNameValidRegex.test(name)
          ? true
          : ERROR_MESSAGE.INVALID_FIRSTNAME;
      },
    });
    methods.register("lastName", {
      maxLength: {
        value: 50,
        message: ERROR_MESSAGE.FIRST_NAME_CHAR_LIMIT + "50",
      },
      required: {
        value: true,
        message: ERROR_MESSAGE.LAST_NAME,
      },
      validate: (name) => {
        return isNameValidRegex.test(name)
          ? true
          : ERROR_MESSAGE.INVALID_LASTNAME;
      },
    });
    methods.register("email", {
      required: {
        value: true,
        message: ERROR_MESSAGE.EMAIL_ID,
      },
      validate: (email) => {
        if (!isEmailValidRegex.test(email)) {
          return ERROR_MESSAGE.INVALID_EMAIL;
        }
        return true;
      },
    });
    methods.register("phoneNumber", {
      required: {
        value: true,
        message: ERROR_MESSAGE.MOBILE_NUMBER,
      },
      validate: (phone) => {
        if (!isMobileNumberValidRegex.test(phone)) {
          return ERROR_MESSAGE.INVALID_PHONE;
        }
        return true;
      },
    });
    methods.register("gender", {
      required: {
        value: true,
        message: ERROR_MESSAGE.GENDER,
      },
    });
    methods.register("zipCode", {
      required: {
        value: true,
        message: ERROR_MESSAGE.ZIP_CODE,
      },
      validate: (zipcode) => {
        if (!isZipcodeValidRegex.test(zipcode)) {
          return ERROR_MESSAGE.INVALID_ZIPCODE;
        }
        return true;
      },
    });
  };

  useEffect(() => {
    registerFormValidation();
    setFormattedInputValue(formatPhoneNumber(phoneNumber, false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (data: ReservationFormFull) => {
    createNewPatient(data);
  };

  return (
    <Box
      data-testid="left-side-user"
      className={style.leftSideBEEUserWrapper}
      component="form"
      onSubmit={methods.handleSubmit(handleSubmit)}
    >
      <Box className={style.leftSideBEEUserTitle}>
        Please enter your information.
      </Box>
      <Box className={style.formGroup}>
        <Controller
          name="firstName"
          control={methods.control}
          render={({ field, fieldState }) => (
            <Box mt={3}>
              <TextField
                variant="outlined"
                fullWidth
                className={style.textInput}
                placeholder="First name"
                value={field.value}
                error={!!fieldState?.error}
                onChange={(e) => {
                  field.onChange(e);
                }}
                onBlur={(e) => {
                  field.onBlur();
                }}
              />
              {!!fieldState?.error && (
                <FormHelperText className={style.error}>
                  {fieldState?.error?.message}
                </FormHelperText>
              )}
            </Box>
          )}
        />
        <Controller
          name="lastName"
          control={methods.control}
          render={({ field, fieldState }) => (
            <Box mt={3}>
              <TextField
                variant="outlined"
                fullWidth
                className={style.textInput}
                placeholder="Last name"
                name="lastName"
                value={field.value}
                error={!!fieldState?.error}
                onChange={(e) => {
                  field.onChange(e);
                }}
                onBlur={(e) => {
                  field.onBlur();
                }}
              />
              {!!fieldState?.error && (
                <FormHelperText className={style.error}>
                  {fieldState?.error?.message}
                </FormHelperText>
              )}
            </Box>
          )}
        />
        <Controller
          name="email"
          control={methods.control}
          render={({ field, fieldState }) => (
            <Box mt={3}>
              <TextField
                variant="outlined"
                fullWidth
                className={style.textInput}
                placeholder="Email"
                name="Email"
                value={field.value}
                error={!!fieldState?.error}
                onChange={(e) => {
                  field.onChange(e);
                }}
                onBlur={(e) => {
                  field.onBlur();
                }}
              />
              {!!fieldState?.error && (
                <FormHelperText className={style.error}>
                  {fieldState?.error?.message}
                </FormHelperText>
              )}
            </Box>
          )}
        />
        <Controller
          name="phoneNumber"
          control={methods.control}
          render={({ field, fieldState }) => (
            <Box mt={3}>
              <TextField
                variant="outlined"
                fullWidth
                className={`${style.textInput} ${style.disabled}`}
                placeholder="Phone Number"
                value={formattedInputValue}
                error={!!fieldState?.error}
                inputProps={{
                  maxLength: 14,
                  pattern: "[0-9]*",
                  inputMode: "numeric"
                }}
                disabled
                onChange={(e) => {
                  setFormattedInputValue(formatPhoneNumber(e.target.value, true));
                  const cleanedInput = e.target.value.replace(/\D/g, '');
                  field.onChange(cleanedInput);
                }}
                onBlur={(e) => {
                  field.onBlur();
                }}
              />
              {!!fieldState?.error && (
                <FormHelperText className={style.error}>
                  {fieldState?.error?.message}
                </FormHelperText>
              )}
            </Box>
          )}
        />
        <Controller
          name="dob"
          control={methods.control}
          render={({ field, fieldState }) => (
            <Box mt={2}>
              <TextField
                variant="outlined"
                disabled={true}
                fullWidth
                InputProps={{
                  endAdornment: (
                    <IconSVG
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="#7b7e7b"
                      name="calender_icon"
                    />
                  ),
                }}
                className={`${style.disabled} ${style.textInputDatePicker}`}
                placeholder={field.value}
                value={field.value}
              />
            </Box>
          )}
        />

        <Controller
          name="gender"
          control={methods.control}
          render={({ field, fieldState }) => (
            <Box mt={2}>
              <Select
                variant="outlined"
                fullWidth
                value={field.value}
                displayEmpty
                renderValue={(value: any) => {
                  const option: any = genders.find(
                    ({ Code }) => Code === value
                  );
                  return option ? option.Description : "Select Gender";
                }}
                onChange={(e) => {
                  field.onChange(e);
                }}
                onBlur={(e) => {
                  field.onBlur();
                }}
                className={style.selectInput}
                error={!!fieldState?.error}
              >
                {genders.map((option: any) => (
                  <MenuItem key={option.Id} value={option.Code}>
                    {option.Description}
                  </MenuItem>
                ))}
              </Select>
              {!!fieldState?.error && (
                <FormHelperText className={style.error}>
                  {fieldState?.error?.message}
                </FormHelperText>
              )}
            </Box>
          )}
        />

        <Controller
          name="zipCode"
          control={methods.control}
          render={({ field, fieldState }) => (
            <Box mt={2}>
              <TextField
                variant="outlined"
                error={!!fieldState?.error}
                className={style.textInput}
                placeholder={"Zip Code"}
                fullWidth
                onChange={(e) => {
                  methods.setValue("zipCode", zipValue);
                  methods.trigger("zipCode");
                }}
                onBlur={(e) => {
                  field.onBlur();
                }}
                inputRef={zipMaskRef}
              />
              {!!fieldState?.error && (
                <FormHelperText className={style.error}>
                  {fieldState?.error?.message}
                </FormHelperText>
              )}
            </Box>
          )}
        />
      </Box>

      <Box className={style.leftSideBEEUserActionWrapper}>
        <Button
          className={style.leftSideBEEUserBackBtn}
          startIcon={
            <IconSVG
              width="9"
              height="12"
              viewBox="0 0 9 15"
              fill="none"
              fillP="#ffff"
              name="arrow_solid_left"
            />
          }
          onClick={back}
        >
          Back
        </Button>
        <Button
          type="submit"
          variant="outlined"
          size="medium"
          className={style.submitButton}
        >
          Submit
        </Button>
      </Box>
    </Box>
  );
}

export default NewUserForm;
