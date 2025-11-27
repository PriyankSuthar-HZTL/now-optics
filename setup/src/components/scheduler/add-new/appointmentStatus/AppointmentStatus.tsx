import style from "./AppointmentStatus.module.scss";
import React, { useEffect, useState } from "react";
import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  AppointmentStatusDetailsDTO,
  AppointmentStatusUpdateDTO,
} from "@/types/scheduler.types";
import { UpdateAppointmentStatusDetails } from "@/service/scheduler.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { getAppointmentStatusCategory } from "@root/host/src/service/common.service";
import { SelectOption } from "@/types/Store.types";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
  },
}));

const UpdateAppointmentStatus = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleCloseModal: (reload: boolean) => void;
  appointMentStatusDetails: AppointmentStatusDetailsDTO;
}) => {
  const { appointMentStatusDetails, handleCloseModal, setModalOpen } = props;
  const handleClose = () => handleCloseModal(false);
  const [canChangeByPatient, setCanChangeByPatient] = useState<boolean>(
    appointMentStatusDetails.CanBeChangedByPatient
  );
  const [canChangeByUser, setCanChangeByUser] = useState<boolean>(
    appointMentStatusDetails.CanBeChangedByUser
  );
  const [isManualStatus, setIsManualStatus] = useState<boolean>(
    appointMentStatusDetails.IsManualStatus
  );
  const [canBeChangedByCallCenterUser, setCanBeChangedByCallCenterUser] =
    useState<boolean>(appointMentStatusDetails.CanBeChangedByCallCenterUser);
  const [
    selectedAppointmentStatusCategory,
    setSelectedAppointmentStatusCategory,
  ] = useState<number | null>(appointMentStatusDetails.CategoryId || null);
  const [appointmentStatusCategory, setAppointmentStatusCategory] = useState<
    SelectOption[]
  >([]);
  const { showSnackBar } = useSnackBar();

  const updateAppointmentStatusHandler = () => {
    if (selectedAppointmentStatusCategory) {
      const updateData: AppointmentStatusUpdateDTO = {
        id: appointMentStatusDetails.Id,
        name: appointMentStatusDetails.Name,
        canBeChangedByPatient: canChangeByPatient,
        canBeChangedByUser: canChangeByUser,
        isManualStatus,
        canBeChangedByCallCenterUser,
        CategoryId: selectedAppointmentStatusCategory,
      };

      UpdateAppointmentStatusDetails(updateData)
        .then((response) => {
          showSnackBar(
            response?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.handleCloseModal(true);
        })
        .catch((error) => {
          const message =
            error && error.message
              ? error.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        });
    }
  };
  const getCategoryHandler = () => {
    getAppointmentStatusCategory()
      .then((resp) => {
        const data = resp.data;
        setAppointmentStatusCategory(data.Result);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  useEffect(() => {
    getCategoryHandler();
  }, []);

  return (
    <Box className={style.appointmentStatusModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          Edit Appointment Status
        </Typography>
        <Button onClick={handleClose}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box>
        <Box className={style.formGroup}>
          <div>
            <div>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addAppointmentStatusName"
              >
                Appointment Status*
              </InputLabel>
              <CustomTextField
                margin="normal"
                variant="outlined"
                required
                fullWidth
                id="addAppointmentStatusName"
                placeholder="Appointment Status"
                name="name"
                className={`${style.textInput} ${style.disabled}`}
                value={appointMentStatusDetails.Name}
                disabled
              />
            </div>

            <div>
              <InputLabel
                className={style.inputLabel}
                htmlFor="schedulerTypeId"
              >
                Category*
              </InputLabel>
              <Select
                id="appointmentStatus"
                fullWidth
                className={style.selectInput}
                displayEmpty
                renderValue={(value: any) => {
                  const option: any = appointmentStatusCategory.find(
                    ({ Id }) => Id === value
                  );

                  return option
                    ? option.Description
                    : "Select Scheduler Type ID";
                }}
                value={selectedAppointmentStatusCategory}
                onChange={(e) => {
                  setSelectedAppointmentStatusCategory((e.target as any).value);
                }}
                error={!selectedAppointmentStatusCategory}
                required
              >
                {appointmentStatusCategory.map((option: any) => (
                  <MenuItem key={option.Id} value={option.Id}>
                    {option.Description}
                  </MenuItem>
                ))}
              </Select>
            </div>
            <div className={style.checkboxContainer}>
              <div>
                <FormControlLabel
                  className={style.checkBoxLabel}
                  onChange={(e: any) => setCanChangeByPatient(e.target.checked)}
                  checked={canChangeByPatient}
                  control={
                    <Checkbox
                      name="isVisible"
                      className={style.checkBox}
                      size="small"
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Can Be Changed By Patient
                    </span>
                  }
                />
              </div>
              <div>
                <FormControlLabel
                  className={style.checkBoxLabel}
                  checked={canChangeByUser}
                  onChange={(e: any) => setCanChangeByUser(e.target.checked)}
                  control={
                    <Checkbox
                      name="isVisible"
                      className={style.checkBox}
                      size="small"
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Can Be Changed By Store User
                    </span>
                  }
                />
              </div>

              <div>
                <FormControlLabel
                  className={style.checkBoxLabel}
                  checked={canBeChangedByCallCenterUser}
                  onChange={(e: any) =>
                    setCanBeChangedByCallCenterUser(e.target.checked)
                  }
                  control={
                    <Checkbox
                      name="isVisible"
                      className={style.checkBox}
                      size="small"
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Can Be Changed By Call Center User
                    </span>
                  }
                />
              </div>

              <div>
                <FormControlLabel
                  className={style.checkBoxLabel}
                  checked={isManualStatus}
                  onChange={(e: any) => setIsManualStatus(e.target.checked)}
                  control={
                    <Checkbox
                      name="isVisible"
                      className={style.checkBox}
                      size="small"
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Is Manual Status
                    </span>
                  }
                />
              </div>
            </div>
          </div>
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.updateBtn}`}
          onClick={updateAppointmentStatusHandler}
        >
          UPDATE
        </Button>
      </Box>
    </Box>
  );
};

export default UpdateAppointmentStatus;
