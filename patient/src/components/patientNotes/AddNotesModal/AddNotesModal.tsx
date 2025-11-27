import dayjs from "dayjs";
import dynamic from "next/dynamic";
import Image from "next/image";
import React, { FunctionComponent } from "react";
import { useForm, Controller } from "react-hook-form";

import CalendarIcon from "@root/assets/Images/icons/calendar.svg";
import ClockIcon from "@root/assets/Images/icons/clock.svg";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { addNewNote, getNotesCategory } from "@/service/notes.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { AddNotesType, AddNotesModalProps } from "@/types/notes.types";
import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { NOTES_ERROR_MESSAGE } from "@/constants/patientNotes.constant";
import {
  AlertColor,
  Box,
  Button,
  Divider,
  FormHelperText,
  MenuItem,
  Modal,
  Select,
  TextField,
  Typography,
} from "@mui/material";

import style from "./AddNotesModal.module.scss";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const AddNotesModal = (props: AddNotesModalProps) => {
  const [cateogryOptions, setCategoryOptions] = React.useState([]);
  const { modalOpen, setModalOpen, patientId, getNotes } = props;
  const { showSnackBar } = useSnackBar();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      datetime: dayjs(),
      note: "",
      category: null,
    },
  });

  const getCategoryOptions = async () => {
    await getNotesCategory()
      .then((res) => {
        setCategoryOptions(res.data?.Result);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  React.useEffect(() => {
    getCategoryOptions();
  }, []);

  const handleClose = () => setModalOpen(false);

  const onAddNotes = async (data: AddNotesType) => {
    // TODO :- Get orderId, createdAtStoreId from host
    const storeId = JSON.parse(
      localStorage?.getItem("selectedStore") as string
    )?.Id;

    const payload = {
      patientNoteCategoryId: data?.category,
      note: data?.note,
      isManualAction: true,
      patientId: patientId,
      orderId: undefined,
      createdAtStoreId: storeId,
    };
    addNewNote(payload)
      .then((response) => {
        if (response?.status === 201) {
          handleClose();
          getNotes();
          showSnackBar(
            response?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        }
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  return (
    <Modal
      open={modalOpen}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <div className={style.modalContainer} data-testid="add-notes-modal">
        <div className={style.headingwrapper}>
          <span
            className={style.headingText}
            data-testid={"add-note-heading-text"}
          >
            Add Note
          </span>
          <div
            className={style.closeIconWrapper}
            onClick={handleClose}
            data-testid={"add-note-cross-button"}
          >
            <IconSVG
              width="12"
              height="12"
              viewBox="0 0 15 15"
              fill="#4d4d4d"
              name="modal_cross"
            />
          </div>
        </div>
        <Divider className={style.lineColor} />
        <form className={style.modalContent}>
          <Box className={style.fieldWrapper}>
            <Typography className={style.label}>{"Date and Time"}</Typography>
            <Controller
              control={control}
              name="datetime"
              rules={{ required: true }}
              render={({ field: { value } }) => (
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DateTimePicker
                    className={`${style.dateTimeInput} ${style.disabled}`}
                    disabled
                    value={value}
                    data-testid={"add-notes-date-time-picker"}
                    slots={{
                      openPickerIcon: () => {
                        return (
                          <div className={style.dateTimeIconWrapper}>
                            <Image
                              src={CalendarIcon}
                              alt="date"
                              height={24}
                              width={24}
                              className={style.iconStyle}
                              color="black"
                            />
                            <Image
                              src={ClockIcon}
                              alt="time"
                              height={24}
                              width={24}
                              className={style.iconStyle}
                              color="black"
                            />
                          </div>
                        );
                      },
                    }}
                  />
                </LocalizationProvider>
              )}
            />
          </Box>
          <Box className={style.fieldWrapper}>
            <Typography className={style.label}>{"Note"}</Typography>
            <TextField
              className={style.textField}
              multiline={true}
              rows={3}
              fullWidth
              error={!!errors?.note?.message}
              {...register("note", {
                required: NOTES_ERROR_MESSAGE.NOTES_REQUIRED,
              })}
            />
            {errors?.note && (
              <FormHelperText
                error={!!errors?.note}
                data-testid="add-notes-form-error-note"
              >
                {errors?.note?.message}
              </FormHelperText>
            )}
          </Box>
          <Box className={style.fieldWrapper}>
            <Typography className={style.label}>{"Category"}</Typography>
            <Controller
              control={control}
              name="category"
              rules={{ required: true }}
              render={({ field: { value } }) => (
                <Select
                  className={style.dropdownField}
                  fullWidth
                  value={value}
                  error={errors?.category?.type === "required"}
                  displayEmpty={true}
                  renderValue={(notesValue) => {
                    const option: any = cateogryOptions?.find(
                      ({ Id }) => Id === notesValue
                    );
                    return value ? option?.Description : "Select Category";
                  }}
                  {...register("category")}
                >
                  {cateogryOptions?.map(({ Id, Description }, index) => {
                    return (
                      <MenuItem key={index} value={Id}>
                        {Description}
                      </MenuItem>
                    );
                  })}
                </Select>
              )}
            />
            {errors?.category?.type === "required" && (
              <FormHelperText
                error={!!errors?.category}
                data-testid="add-notes-form-error-category"
              >
                {NOTES_ERROR_MESSAGE.CATEGORY_REQUIRED}
              </FormHelperText>
            )}
          </Box>
          <Button
            className={`rightAlignedActionBtn ${style.submitButton}`}
            onClick={handleSubmit(onAddNotes)}
            variant="contained"
            data-testid={"add-note-submit-button"}
          >
            SUBMIT
          </Button>
        </form>
      </div>
    </Modal>
  );
};

export default AddNotesModal;
