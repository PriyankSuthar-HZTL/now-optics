import {
  CountryCode,
  ReservationFormPartial,
} from "@/types/bookEyeExamSteps.types";
import { Box, Button, FormHelperText, TextField } from "@mui/material";
import React, { FunctionComponent, useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import style from "./../Steps.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";
import { ERROR_MESSAGE } from "../../../../../../host/src/constants/auth.constants";
import {
  DATE_FORMAT,
  isMobileNumberValidRegex,
} from "../../../../../../host/src/constants/common.constants";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;
import dayjs from "dayjs";
import { formatPhoneNumber } from "@root/host/src/utils/common.utils";

interface Props {
  dob: string;
  createNewUser: (data: ReservationFormPartial) => void;
  findPatientDetails: (data: ReservationFormPartial) => void;
  back: () => void;
  phoneNumber: string;
  countryCodes: CountryCode[];
  multiplePatient: boolean;
  selectedCountryCode: string;
}
function ReservationForm({
  dob,
  createNewUser,
  findPatientDetails,
  phoneNumber,
  back,
  countryCodes,
  multiplePatient,
  selectedCountryCode,
}: Props) {
  const methods = useForm<ReservationFormPartial>({
    mode: "onSubmit",
    defaultValues: {
      phoneNumber,
      dob: dayjs(dob).format(DATE_FORMAT),
      IsdCode: selectedCountryCode,
      firstName: "",
    },
  });
  const [formattedInputValue, setFormattedInputValue] = React.useState("");

  useEffect(() => {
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
    methods.register("dob", {
      required: {
        value: true,
        message: ERROR_MESSAGE.DOB,
      },
    });

    methods.register("IsdCode", {
      required: {
        value: true,
        message: ERROR_MESSAGE.COUNTRY_CODE,
      },
    });
    setFormattedInputValue(formatPhoneNumber(phoneNumber, false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    methods.register("firstName", {
      required: {
        value: multiplePatient,
        message: ERROR_MESSAGE.FIRST_NAME,
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [multiplePatient]);

  const newUserHandler = (data: ReservationFormPartial) => {
    createNewUser(data);
  };

  return (
    <Box
      data-testid="left-side-user"
      className={style.leftSideBEEUserWrapper}
      component="form"
    >
      <Box className={style.leftSideBEEUserTitle}>
        {multiplePatient
          ? "We found more than one result."
          : "Are you an existing patient?"}
      </Box>
      <Box mt={4} className={style.leftSideBEEUserSubTitle}>
        {multiplePatient
          ? "Please enter your first name to help us find your file."
          : "Please enter your phone number to fill out the remaining fields for you."}
      </Box>
      <Box className={style.formGroup}>
        {multiplePatient && (
          <Controller
            name="firstName"
            control={methods.control}
            render={({ field, fieldState }) => (
              <Box mt={3}>
                <TextField
                  variant="outlined"
                  className={style.textInput}
                  placeholder="First Name"
                  value={field.value}
                  error={!!fieldState?.error}
                  fullWidth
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
        )}
        <Controller
          name="phoneNumber"
          control={methods.control}
          render={({ field, fieldState }) => (
            <Box mt={3}>
              <TextField
                variant="outlined"
                className={style.textInput}
                placeholder="Phone Number"
                value={formattedInputValue}
                error={!!fieldState?.error}
                fullWidth
                inputProps={{
                  maxLength: 14,
                  pattern: "[0-9]*",
                  inputMode: "numeric",
                }}
                onChange={(e) => {
                  setFormattedInputValue(
                    formatPhoneNumber(e.target.value, true)
                  );
                  const cleanedInput = e.target.value.replace(/\D/g, "");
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
                disabled
                fullWidth
                value={field.value}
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
          type="button"
          variant="outlined"
          size="medium"
          className={style.leftSideBEEUserContinue}
          onClick={methods.handleSubmit(findPatientDetails)}
        >
          Continue
        </Button>
      </Box>
    </Box>
  );
}

export default ReservationForm;
