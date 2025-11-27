import style from "./AppointmentTypes.module.scss";
import React, { useEffect, useState } from "react";
import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  InputLabel,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { SelectOption } from "@/types/Store.types";
import ColorPicker from "./ColorPicker";
import { getAllMasterLookupByType } from "@root/host/src/service/common.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  SNACKBAR_COLOR_TYPE,
  isNameValidRegex,
  isNumeric,
} from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { Controller, useForm } from "react-hook-form";
import {
  AppointmentTypesDTO,
  AppointmentTypesFormDTO,
} from "@/types/scheduler.types";
import { AppointmentTypesFormMock } from "@/mocks/scheduler.mock";
import {
  AddNewScheduler,
  GetAppointmentExamTypes,
  UpdateNewScheduler,
} from "@/service/scheduler.service";
import SchedulerMultiSelect from "../../common/SchedulerMultiSelect";
import { SCHEDULAR_FORM_VALIDATION_MESSAGE } from "@/constants/scheduler.constant";

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
  },
}));

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddAppointmentTypes = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleCloseModal: (reload: boolean) => void;
  formData?: AppointmentTypesFormDTO;
  appointMentDetails: AppointmentTypesDTO | null;
  editMode: boolean;
}) => {
  const [selectData, setSelectData] = useState<SelectOption[]>([]);
  const [selectExamTypeData, setSelectExamTypeData] = useState<SelectOption[]>(
    []
  );

  const methods = useForm<AppointmentTypesFormDTO>({
    mode: "onSubmit",
    defaultValues: props.formData || AppointmentTypesFormMock,
  });
  const handleClose = () => props.handleCloseModal(false);
  const { showSnackBar } = useSnackBar();
  const [LaneSelectOptions, setLaneSelectOptions] = useState<SelectOption[]>(
    []
  );
  const [ExamTypeSelectOptions, setExamTypeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const handleColorChange = (color: string) => {
    methods.setValue("backgroundColor", color);
  };
  const handleChangeMultiselectDropDown = (
    newValue: SelectOption[],
    keyName: string
  ) => {
    setSelectData(newValue);
    methods.setValue(
      "appointmentTypeStoreExamRoomTypeIds",
      newValue.map((data) => data.Id)
    );
    methods.trigger("appointmentTypeStoreExamRoomTypeIds");
  };

  const handleChangeMultiselectExamType = (
    newValue: SelectOption[],
    keyName: string
  ) => {
    setSelectExamTypeData(newValue);
    methods.setValue(
      "examTypeids",
      newValue.map((data) => data.Id)
    );
    methods.trigger("examTypeids");
  };

  const getLaneTypes = () => {
    getAllMasterLookupByType("StoreExamRoomType")
      .then((resp) => {
        const laneTypes: SelectOption[] = resp.data.Result;
        setLaneSelectOptions(laneTypes);
        if (props.editMode) {
          const selectedData = props.appointMentDetails
            ?.StoreExamRoomTypes as SelectOption[];
          setSelectData(selectedData);
          methods.setValue(
            "appointmentTypeStoreExamRoomTypeIds",
            selectedData.map((data) => data.Id)
          );
        }
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const getExamTypes = () => {
    GetAppointmentExamTypes()
      .then((res) => {
        const examTypes: SelectOption[] = res.data.Result;
        setExamTypeSelectOptions(examTypes);
        if (props.editMode) {
          const selectedExamTypeData = props.appointMentDetails
            ?.ExamTypes as SelectOption[];
          setSelectExamTypeData(selectedExamTypeData);
          methods.setValue(
            "examTypeids",
            selectedExamTypeData.map((data) => data.Id)
          );
        }
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const registerFormValidation = () => {
    //Name
    methods.register("name", {
      maxLength: {
        value: 50,
        message:
          SCHEDULAR_FORM_VALIDATION_MESSAGE.APPOINTMENT_TYPE.NAME_MAX_LENGTH,
      },
      required: {
        value: true,
        message: SCHEDULAR_FORM_VALIDATION_MESSAGE.APPOINTMENT_TYPE.NAME,
      },
      validate: (name) => {
        return isNameValidRegex.test(name)
          ? true
          : SCHEDULAR_FORM_VALIDATION_MESSAGE.APPOINTMENT_TYPE.VALID_NAME;
      },
    });
    methods.register("appointmentTypeStoreExamRoomTypeIds", {
      required: {
        value: true,
        message: SCHEDULAR_FORM_VALIDATION_MESSAGE.APPOINTMENT_TYPE.LANE_TYPE,
      },
    });
    //Sequence Number
    methods.register("sequencenumber", {
      validate: (data) => {
        if (data) {
          if (!isNumeric.test(data)) {
            return SCHEDULAR_FORM_VALIDATION_MESSAGE.APPOINTMENT_TYPE
              .SEQUENCE_NUMBER_INVALID;
          } else if (+data > 255) {
            return SCHEDULAR_FORM_VALIDATION_MESSAGE.APPOINTMENT_TYPE
              .SEQUENCE_NUMBER_MAX_LENGTH;
          } else {
            return true;
          }
        } else {
          return true;
        }
      },
    });
  };

  useEffect(() => {
    getLaneTypes();
    getExamTypes();
    registerFormValidation();
  }, []);

  const handleSubmit = (data: AppointmentTypesFormDTO) => {
    if (props.editMode && props.appointMentDetails) {
      const appointmentId = props.appointMentDetails.Id;
      updateNewAppointmentType(appointmentId, data);
    } else {
      createNewAppointmentType(data);
    }
  };

  const updateNewAppointmentType = (
    appointmentId: number,
    data: AppointmentTypesFormDTO
  ) => {
    const payload = {
      id: appointmentId,
      ...data,
    };
    UpdateNewScheduler(payload)
      .then((response) => {
        showSnackBar(
          response?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        props.handleCloseModal(true);
      })
      .catch((err) => {
        const message =
          err && err.message
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const createNewAppointmentType = (data: AppointmentTypesFormDTO) => {
    AddNewScheduler(data)
      .then((response) => {
        showSnackBar(
          response?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        props.handleCloseModal(true);
      })
      .catch((err) => {
        const message =
          err && err.message
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const isVisibleOnWebSchedulerFlag = methods.watch("isVisibleOnWebScheduler");

  useEffect(() => {
    if (!isVisibleOnWebSchedulerFlag) {
      methods.setValue("webHelpText", null, {
        shouldTouch: true,
        shouldValidate: true,
      });
    } else if (isVisibleOnWebSchedulerFlag) {
      methods.setValue("webHelpText", props.appointMentDetails?.WebHelpText, {
        shouldTouch: true,
        shouldValidate: true,
      });
    }
  }, [isVisibleOnWebSchedulerFlag]);

  return (
    <Box className={style.appointmentTypeModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props.editMode ? "Edit" : "Add"} Appointment Type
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
      <Box component="form" onSubmit={methods.handleSubmit(handleSubmit)}>
        <Box className={style.formGroup}>
          <div>
            <Controller
              name="name"
              control={methods.control}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="addAppointmentTypesName"
                  >
                    Name *
                  </InputLabel>
                  <CustomTextField
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="addAppointmentTypesName"
                    placeholder="Enter Name"
                    name="name"
                    className={style.textInput}
                    value={field.value}
                    onChange={(e) => {
                      field.onChange(e);
                    }}
                    onBlur={(e) => {
                      field.onBlur();
                    }}
                    error={!!fieldState?.error}
                  />
                  {!!fieldState?.error && (
                    <FormHelperText className={style.error}>
                      {fieldState?.error?.message}
                    </FormHelperText>
                  )}
                </div>
              )}
            />
            <Box className={style.backGroundColorGroup}>
              <Controller
                name="backgroundColor"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <div>
                    <InputLabel className={style.inputLabel}>
                      Background Color *
                    </InputLabel>
                    <Box
                      component="button"
                      sx={{ backgroundColor: field.value }}
                      onClick={(event) => {
                        event.preventDefault();
                        setAnchorEl(event.currentTarget);
                      }}
                      className={style.colorPickerBtn}
                    />
                    <ColorPicker
                      anchorEl={anchorEl}
                      onClose={() => setAnchorEl(null)}
                      defaultColor={field.value}
                      onChange={handleColorChange}
                    />
                  </div>
                )}
              />
              <Controller
                name="isVisibleOnWebScheduler"
                control={methods.control}
                render={({ field: { onChange, value } }) => (
                  <div>
                    <FormControlLabel
                      className={style.checkBoxLabel}
                      onChange={(e) => onChange(e)}
                      control={
                        <Checkbox
                          checked={value}
                          name="isVisible"
                          className={style.checkBox}
                          size="small"
                        />
                      }
                      label={
                        <span className={style.checkBoxLabelText}>
                          Visible on Web
                        </span>
                      }
                    />
                  </div>
                )}
              />
              <Controller
                name="isNonEyeExamType"
                control={methods.control}
                render={({ field: { onChange, value } }) => (
                  <div>
                    <FormControlLabel
                      className={style.checkBoxLabel}
                      onChange={(e) => onChange(e)}
                      control={
                        <Checkbox
                          checked={value}
                          name="IsNonEyeExamType"
                          className={style.checkBox}
                          size="small"
                        />
                      }
                      label={
                        <span className={style.checkBoxLabelText}>
                          Is Non Eye Exam
                        </span>
                      }
                    />
                  </div>
                )}
              />
            </Box>

            {isVisibleOnWebSchedulerFlag && (
              <Controller
                name="webHelpText"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <div>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="webHelpTextId"
                    >
                      Web Help Text
                    </InputLabel>
                    <CustomTextField
                      margin="normal"
                      variant="outlined"
                      fullWidth
                      id="webHelpTextId"
                      placeholder="Enter Web Help Text"
                      name="name"
                      className={style.textInput}
                      value={field.value}
                      onChange={(e) => {
                        field.onChange(e);
                      }}
                      onBlur={(e) => {
                        field.onBlur();
                      }}
                      error={!!fieldState?.error}
                    />
                    {!!fieldState?.error && (
                      <FormHelperText className={style.error}>
                        {fieldState?.error?.message}
                      </FormHelperText>
                    )}
                  </div>
                )}
              />
            )}
            <Controller
              name="examTypeids"
              control={methods.control}
              render={({ field, fieldState }) => (
                <div>
                  <SchedulerMultiSelect
                    displayCode={false}
                    label={
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="Exam Type"
                      >
                        Exam Type
                      </InputLabel>
                    }
                    changeHandler={handleChangeMultiselectExamType}
                    list={ExamTypeSelectOptions}
                    keyName="Exam Type"
                    value={selectExamTypeData}
                    err={{
                      error: fieldState?.error ? true : false,
                      errorMessage: fieldState?.error?.message,
                    }}
                  />
                </div>
              )}
            />
            <Controller
              name="appointmentTypeStoreExamRoomTypeIds"
              control={methods.control}
              render={({ field, fieldState }) => (
                <div>
                  <SchedulerMultiSelect
                    displayCode={false}
                    label={
                      <InputLabel className={style.inputLabel} htmlFor="Lane">
                        Lane Type *
                      </InputLabel>
                    }
                    changeHandler={handleChangeMultiselectDropDown}
                    list={LaneSelectOptions}
                    keyName="Lane"
                    value={selectData}
                    err={{
                      error: fieldState?.error ? true : false,
                      errorMessage: fieldState?.error?.message,
                    }}
                  />
                </div>
              )}
            />
            <Controller
              name="sequencenumber"
              control={methods.control}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel className={style.inputLabel} htmlFor="sequence">
                    Sequence
                  </InputLabel>
                  <CustomTextField
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    id="sequence"
                    placeholder="Sequence"
                    name="sequence"
                    className={style.textInput}
                    value={field.value}
                    onChange={(e) => {
                      const value = e.target.value;
                      if (isNumeric.test(value) || !value) {
                        field.onChange(e);
                      }
                    }}
                    onBlur={(e) => {
                      field.onBlur();
                    }}
                    error={!!fieldState?.error}
                  />
                  {!!fieldState?.error && (
                    <FormHelperText className={style.error}>
                      {fieldState?.error?.message}
                    </FormHelperText>
                  )}
                </div>
              )}
            />
          </div>
        </Box>

        <ModalActionButton actionName={props.editMode ? "Update" : "Add"} />
      </Box>
    </Box>
  );
};

export default AddAppointmentTypes;

export const ModalActionButton = (props: {
  actionName: string;
  disabled?: boolean;
  className?: string;
}) => {
  return (
    <>
      <Button
        type="submit"
        fullWidth
        variant="contained"
        className={`${
          props.className ? props.className + " " : ""
        }rightAlignedActionBtn ${style.addBtn}`}
        disabled={props.disabled}
      >
        {props.actionName}
      </Button>
    </>
  );
};
