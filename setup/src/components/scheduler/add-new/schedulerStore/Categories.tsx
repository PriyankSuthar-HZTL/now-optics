import style from "./SchedulerStore.module.scss";
import React, { useEffect, useState } from "react";
import {
  AlertColor,
  Box,
  Button,
  FormHelperText,
  InputLabel,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  SchedulerNotecategoryForm,
  SchedulerNotesCayegoryDTO,
} from "@/types/scheduler.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import ColorPicker from "../appointmentTypes/ColorPicker";
import { Controller, useForm } from "react-hook-form";
import {
  AddNewSchedulerNoteCategory,
  UpdateNewSchedulerNotesCategory,
} from "@/service/scheduler.service";
import { SCHEDULAR_FORM_VALIDATION_MESSAGE } from "@/constants/scheduler.constant";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
  },
}));

const AddCategory = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleCloseModal: (reload: boolean) => void;
  categoryDetails: SchedulerNotesCayegoryDTO | null;
  editMode: boolean;
}) => {
  const { categoryDetails, editMode, handleCloseModal, setModalOpen } = props;
  const handleClose = () => handleCloseModal(false);
  const methods = useForm<SchedulerNotecategoryForm>({
    mode: "onSubmit",
    defaultValues: {
      name: categoryDetails ? categoryDetails.Name : "",
      backgroundColor: categoryDetails
        ? categoryDetails.BackgroundColor
        : "#afb0b3",
    },
  });
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const handleColorChange = (color: string) => {
    methods.setValue("backgroundColor", color);
  };

  const { showSnackBar } = useSnackBar();

  const handleSubmit = (data: any) => {
    if (editMode && categoryDetails) {
      updateSchedulerNotes(categoryDetails?.Id, data);
    } else {
      createSchedulerNotes(data);
    }
  };

  const updateSchedulerNotes = (
    id: number,
    data: SchedulerNotesCayegoryDTO
  ) => {
    UpdateNewSchedulerNotesCategory(id, data)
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
  };

  const createSchedulerNotes = (data: SchedulerNotesCayegoryDTO) => {
    AddNewSchedulerNoteCategory(data)
      .then((response) => {
        showSnackBar(
          response?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        handleCloseModal(true);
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
    methods.register("name", {
      required: {
        value: true,
        message: SCHEDULAR_FORM_VALIDATION_MESSAGE.CATEGORY.NOTE,
      },
    });
  }, []);

  return (
    <Box className={style.appointmentStatusModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {editMode
            ? "Edit Scheduler Notes Category"
            : "Add Scheduler Notes Category"}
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
                  <InputLabel className={style.inputLabel} htmlFor="name">
                    Category name*
                  </InputLabel>
                  <CustomTextField
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="name"
                    placeholder="Enter Category name"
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
            <Controller
              name="backgroundColor"
              control={methods.control}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel className={style.inputLabel}>
                    Background Color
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
          </div>
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.updateBtn}`}
        >
          {editMode ? "UPDATE" : "ADD"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddCategory;
