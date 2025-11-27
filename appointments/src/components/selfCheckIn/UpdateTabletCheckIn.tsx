import {
  AlertColor,
  Box,
  Button,
  FormHelperText,
  InputLabel,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import style from "./TabletCheckIn.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "../../../../host/src/types/IconSVG.types";
import { TabletCheckinDTO } from "@/types/tablet-checkin.types";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import {
  DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "../../../../host/src/constants/common.constants";
import dayjs, { Dayjs } from "dayjs";
import { ChangeAppointmentStatusTabletCheckin } from "@/service/tablet-checkin.service";
import { useSnackBar } from "@/context/SnackbarContext";
import { ERROR_MESSAGE } from "../../../../host/src/constants/auth.constants";
import { MESSAGE } from "@/constants/tablet-check.constant";
import { useRouter } from "next/router";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

type Props = {
  handleClose: (reload?: boolean) => void;
  tabletCheckInData: TabletCheckinDTO | null;
};

function UpdateTabletCheckIn({ handleClose, tabletCheckInData }: Props) {
  const router = useRouter();
  const { showSnackBar } = useSnackBar();
  const [dob, setDob] = useState<Dayjs | null>(null);
  const [formError, setFormError] = useState<string>("");
  const [invalidDateFormat, setInvalidateFormat] = useState(false);

  const handleFormSubmisstin = (event: React.FormEvent) => {
    event.preventDefault();
    const appointmentDOB = dob?.toDate();
    const validDob = validateDob();
    if (tabletCheckInData && validDob) {
      if (!tabletCheckInData.IsArrived) {
        ChangeAppointmentStatusTabletCheckin(
          tabletCheckInData.Id.toString(),
          tabletCheckInData.ArrivedStatusId.toString(),
          { Dob: appointmentDOB }
        )
          .then((response) => {
            const data = response.data;
            const encryptedId = data?.Result?.EncryptedAppointmentId;
            showSnackBar(
              data.SuccessMessage,
              SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
            );
            if (encryptedId) {
              router.push(
                "/self-checking-medical-intake?selfCheckingId=" + encryptedId
              );
            }
            handleClose(true);
          })
          .catch((err) => {
            const message =
              err && err.message
                ? err.response.data.Error.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
            showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
          });
      } else if (
        tabletCheckInData.IsArrived &&
        !tabletCheckInData.IsIntakeCompleted
      ) {
        router.push(
          "/self-checking-medical-intake?selfCheckingId=" +
            tabletCheckInData.EncryptedAppointmentId
        );
      }
    }
  };

  const validateDob = () => {
    if (tabletCheckInData && dob) {
      const patientDob = dayjs(tabletCheckInData.Dob).format(DATE_FORMAT);
      const selectedDob = dayjs(dob).format(DATE_FORMAT);
      if (dayjs(selectedDob).isSame(patientDob)) {
        setFormError("");
        return true;
      }
      setFormError(MESSAGE.ERROR.DOB_MISMATCH);
      return false;
    } else if (invalidDateFormat) {
      setFormError(MESSAGE.ERROR.DOB_INVALID);
      return false;
    } else {
      setFormError(MESSAGE.ERROR.DOB);
      return false;
    }
  };
  const dobMinDate = new Date(
    dayjs().year() - 100,
    dayjs().month(),
    dayjs().date()
  );

  return (
    <Box className={style.tabletCheckinModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          Confirm date of birth for self check-in
        </Typography>
        <Button onClick={() => handleClose()}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box component="form" onSubmit={handleFormSubmisstin}>
        <div className={style.formGroup}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <InputLabel className={style.inputLabel} htmlFor="note">
              Date of birth
            </InputLabel>
            <DesktopDatePicker<Dayjs>
              disableFuture
              format={DATE_FORMAT}
              value={dob}
              onChange={(value, context) => {
                if (!context.validationError) {
                  setDob(dayjs(value));
                  setInvalidateFormat(false);
                } else {
                  setInvalidateFormat(true);
                }
              }}
              className={`${style.DOBInput} ${
                formError ? style.invalid : style.valid
              }`}
              minDate={dayjs(dobMinDate)}
              maxDate={dayjs()}
              slotProps={{
                textField: {
                  inputProps: {
                    "data-testid": "add-new-store-opening-date-time",
                  },
                  error: Boolean(formError),
                },
              }}
            />
            {formError && (
              <FormHelperText className={style.error}>
                {formError}
              </FormHelperText>
            )}
          </LocalizationProvider>
        </div>
        <Button
          classes={style.updateBtn}
          type="submit"
          fullWidth
          variant="contained"
          className={style.updateBtn}
        >
          CONTINUE
        </Button>
      </Box>
    </Box>
  );
}

export default UpdateTabletCheckIn;
