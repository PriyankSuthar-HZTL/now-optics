import {
  AlertColor,
  Box,
  Button,
  Grid,
  InputLabel,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import style from "./RescheduleModal.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { LocalizationProvider, DateTimePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import {
  DATE_TIME_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { CountDetailRescheduleFormDTO } from "@/types/countDetail.types";
import { CountDetail } from "@/constants/countDetail.constant";
import dayjs from "dayjs";
import { RescheduleCycleCount } from "@/service/getCountDetail.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { STORE_ERROR_MESSAGE } from "@root/host/src/constants/store.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

function RescheduleModal(props: {
  setRescheduleModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  id: number;
  storeNumber: string;
  getCycleCountDetails: () => void;
}) {
  const [formValues, setFormValues] = useState<CountDetailRescheduleFormDTO>({
    startDate: {
      value: null,
      error: false,
      errorMessage: CountDetail.ErrorMessages.START_DATE,
    },
    endDate: {
      value: null,
      error: false,
      errorMessage: CountDetail.ErrorMessages.END_DATE,
    },
  });
  const { showSnackBar } = useSnackBar();

  const handleDateChange = (value: any, field: string) => {
    setFormValues({
      ...formValues,
      [field]: {
        ...formValues[field as keyof typeof formValues],
        value,
        error: false,
      },
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formFields = Object.keys(formValues);
    let newFormValues = { ...formValues };
    for (let index = 0; index < formFields.length; index++) {
      const currentField = formFields[index];
      const currentValue =
        formValues[currentField as keyof typeof formValues]?.value;
      if (!currentValue) {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof formValues],
            error: true,
          },
        };
      } else {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof formValues],
            error: false,
          },
        };
      }
    }
    setFormValues(newFormValues);
    if (!newFormValues.startDate.error && !newFormValues.endDate.error) {
      const formData = {
        id: props.id,
        // storeId: props.storeNumber,
        // cycleCountTypeId: 160,
        startDateTime: newFormValues.startDate.value?.toISOString() as string,
        endDateTime: newFormValues.endDate.value?.toISOString() as string,
      };
      RescheduleCycleCount(formData)
        .then((res) => {
          showSnackBar(
            res.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.getCycleCountDetails();
          props.setRescheduleModalOpen(false);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data?.Error?.Message
              : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  return (
    <Box className={style.confirmModalWrapper}>
      <Box className={style.confirmModalHeader}>
        <Typography variant="h6" className={style.heading}>
          Reschedule Count
        </Typography>
        <Button onClick={() => props.setRescheduleModalOpen(false)}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Box className={style.formGroup}>
          <Grid container rowSpacing={2} columnSpacing={5}>
            <Grid item xs={12} md={6}>
              <InputLabel className={style.inputLabel} htmlFor="startDate">
                {CountDetail.Label.START_DATE}
              </InputLabel>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DateTimePicker
                  aria-label={CountDetail.Label.START_DATE}
                  className={`${style.textInput} ${style.datePicker}`}
                  value={formValues.startDate.value}
                  minDate={dayjs()}
                  maxDate={(function () {
                    if (formValues.endDate.value)
                      return dayjs(formValues.endDate.value).subtract(1, "d");
                  })()}
                  format={DATE_TIME_FORMAT}
                  onChange={(value) => handleDateChange(value, "startDate")}
                  slotProps={{
                    textField: {
                      error: formValues.startDate.error,
                      helperText:
                        formValues.startDate.error &&
                        formValues.startDate.errorMessage,
                    },
                    popper: { placement: "right" },
                  }}
                />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12} md={6}>
              <InputLabel className={style.inputLabel} htmlFor="endDate">
                {CountDetail.Label.END_DATE}
              </InputLabel>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DateTimePicker
                  aria-label={CountDetail.Label.END_DATE}
                  className={`${style.textInput} ${style.datePicker}`}
                  value={formValues.endDate.value}
                  minDate={dayjs(formValues.startDate.value || dayjs()).add(
                    1,
                    "d"
                  )}
                  format={DATE_TIME_FORMAT}
                  onChange={(value) => handleDateChange(value, "endDate")}
                  slotProps={{
                    textField: {
                      error: formValues.endDate.error,
                      helperText:
                        formValues.endDate.error &&
                        formValues.endDate.errorMessage,
                    },
                    popper: { placement: "left" },
                  }}
                />
              </LocalizationProvider>
            </Grid>
          </Grid>
        </Box>
        <Button variant="contained" type="submit" className={style.saveButton}>
          Save
        </Button>
      </Box>
    </Box>
  );
}

export default RescheduleModal;
