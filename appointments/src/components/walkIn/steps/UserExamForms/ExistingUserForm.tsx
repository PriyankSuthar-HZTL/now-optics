import {
  Gender,
  PatientResponseDTO,
  ReservationFormFull,
} from "@/types/bookEyeExamSteps.types";
import dayjs from "dayjs";
import {
  Box,
  Button,
  FormHelperText,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import {
  DATE_FORMAT,
  INPUT_MASK,
  isNameValidRegex,
} from "../../../../../../host/src/constants/common.constants";
import React, { FunctionComponent, useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import style from "./../Steps.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";
import { useIMask } from "react-imask";
import { formatPhoneNumber } from "@root/host/src/utils/common.utils";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

interface Props {
  back: () => void;
  genders: Gender[];
  patientDetails: PatientResponseDTO;
  bookAppointment: (patientId: ReservationFormFull) => void;
}

function ExistingUserForm({
  genders,
  patientDetails,
  back,
  bookAppointment,
}: Props) {
  const methods = useForm<ReservationFormFull>({
    mode: "onChange",
    defaultValues: {
      phoneNumber: patientDetails.PhoneNumber.PhoneNumber,
      dob: dayjs(patientDetails.Dob).format(DATE_FORMAT),
      firstName: patientDetails.FirstName,
      lastName: patientDetails.LastName,
      email: patientDetails.Email,
      zipCode: patientDetails.ZipCode,
      gender: patientDetails.Gender || "",
    },
  });
  const [zipCodeMaskOpts, setzipCodeMaskOpts] = React.useState({
    mask: INPUT_MASK.ZIP_CODE,
  });
  const [formattedInputValue, setFormattedInputValue] = React.useState("");
  const {
    ref: zipMaskRef,
    typedValue: zipValue,
    setTypedValue,
  } = useIMask(zipCodeMaskOpts);

  useEffect(() => {
    setTypedValue(patientDetails.ZipCode);
    setFormattedInputValue(formatPhoneNumber(patientDetails?.PhoneNumber?.PhoneNumber, false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (data: ReservationFormFull) => {
    bookAppointment(data);
  };

  return (
    <Box
      data-testid="left-side-user"
      className={style.leftSideBEEUserWrapper}
      component="form"
      onSubmit={methods.handleSubmit(handleSubmit)}
    >
      <Box className={style.leftSideBEEUserTitle}>We found your profile.</Box>
      <Box mt={4} className={style.leftSideBEEUserSubTitle}>
        Please check your information before clicking submit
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
                disabled={true}
                className={`${style.textInput} ${style.disabled}`}
                placeholder="First name"
                value={field.value}
                error={!!fieldState?.error}
                onChange={(e) => {
                  const value = e.target.value;
                  if (isNameValidRegex.test(value) || !value) {
                    field.onChange(e);
                  }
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
                placeholder="Last name"
                name="lastName"
                value={field.value}
                error={!!fieldState?.error}
                disabled={true}
                className={`${style.textInput} ${style.disabled}`}
                onChange={(e) => {
                  const value = e.target.value;
                  if (isNameValidRegex.test(value) || !value) {
                    field.onChange(e);
                  }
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
                disabled
                className={`${style.textInput} ${style.disabled}`}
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
                disabled={true}
                className={`${style.textInput} ${style.disabled}`}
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
                disabled={true}
                className={`${style.textInput} ${style.disabled}`}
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

export default ExistingUserForm;
