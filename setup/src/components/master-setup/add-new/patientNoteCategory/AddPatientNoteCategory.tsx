import style from "./AddPatientNoteCategory.module.scss";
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
import { MASTER_SETUP_ERROR_MESSAGE } from "@/constants/master-setup.constant";

import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { Controller, useForm } from "react-hook-form";

import {
  PatientNoteCategoryDTO,
  PatientNoteCategoryFormDTO,
} from "@/types/masterSetup.types";
import {
  AddNewPatientNoteCategory,
  UpdatePatientNoteCategory,
} from "@/service/masterSetup.service";

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important",
  },
}));

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddPatientNotCategory = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleCloseModal: (reload: boolean) => void;
  formData?: PatientNoteCategoryFormDTO;
  patientNoteCategoryDetails: PatientNoteCategoryDTO | null;
  editMode: boolean;
}) => {
  const methods = useForm<PatientNoteCategoryFormDTO>({
    mode: "onSubmit",
    defaultValues: props.formData,
  });
  const handleClose = () => props.handleCloseModal(false);

  const [canSetAlert, setCanSetAlert] = useState<boolean>(
    props.patientNoteCategoryDetails?.SetAlert!
  );
  const [canAutoArchiveAfterOrder, setCanAutoArchiveAfterOrder] =
    useState<boolean>(props.patientNoteCategoryDetails?.AutoArchiveAfterOrder!);
  const [canArchiveAutomatically, setCanArchiveAutomatically] =
    useState<boolean>(props.patientNoteCategoryDetails?.ArchiveAutomatically!);
  const [canCreatedAutomatically, setCanCreatedAutomatically] =
    useState<boolean>(props.patientNoteCategoryDetails?.CreatedAutomatically!);
  const [canArchiveManually, setCanArchiveManually] = useState<boolean>(
    props.patientNoteCategoryDetails?.ArchiveManually!
  );
  const [
    canAutoArchiveAfterOrderDispensed,
    setCanAutoArchiveAfterOrderDispensed,
  ] = useState<boolean>(
    props.patientNoteCategoryDetails?.AutoArchiveAfterOrderDispensed!
  );

  const { showSnackBar } = useSnackBar();

  const registerFormValidation = () => {
    //name
    methods.register("name", {
      required: {
        value: true,
        message: MASTER_SETUP_ERROR_MESSAGE.PATIENT_NOTE_CATEGORY_NAME,
      },
      validate: {
        noEmptyString: (value) =>
          value.trim() !== "" ||
          MASTER_SETUP_ERROR_MESSAGE.PATIENT_NOTE_CATEGORY_NAME,
      },
    });
  };

  useEffect(() => {
    registerFormValidation();
  }, []);

  const handleSubmit = (data: PatientNoteCategoryFormDTO) => {
    const updatedData = {
      ...data,
      SetAlert: canSetAlert,
      AutoArchiveAfterOrder: canAutoArchiveAfterOrder,
      ArchiveAutomatically: canArchiveAutomatically,
      CreatedAutomatically: canCreatedAutomatically,
      ArchiveManually: canArchiveManually,
      AutoArchiveAfterOrderDispensed: canAutoArchiveAfterOrderDispensed,
    };
    if (props.editMode && props.patientNoteCategoryDetails) {
      updateNewPatientNoteCategory(updatedData);
    } else {
      createNewPatientNoteCategory(updatedData);
    }
  };

  const updateNewPatientNoteCategory = (data: PatientNoteCategoryFormDTO) => {
    UpdatePatientNoteCategory(data)
      .then((response) => {
        showSnackBar(
          response?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        props.handleCloseModal(true);
      })
      .catch((error) => {
        const errorMessage = error?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const createNewPatientNoteCategory = (data: PatientNoteCategoryFormDTO) => {
    AddNewPatientNoteCategory(data)
      .then((response) => {
        showSnackBar(
          response?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        props.handleCloseModal(true);
      })
      .catch((error) => {
        const errorMessage = error?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  return (
    <Box className={style.patientNoteCategoryModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props.editMode ? "Edit" : "Add"} Patient Note Category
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
                  <InputLabel className={style.inputLabel} htmlFor="Name">
                    Name *
                  </InputLabel>
                  <CustomTextField
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="module"
                    placeholder="Enter Name"
                    name="module"
                    className={style.textInput}
                    value={field.value}
                    onChange={(e) => {
                      field.onChange(e);
                    }}
                    onBlur={(e) => {
                      field.onBlur();
                    }}
                    error={!!fieldState?.error}
                    inputProps={{ maxLength: 200 }}
                  />
                  {!!fieldState?.error && (
                    <FormHelperText className={style.error}>
                      {fieldState?.error?.message}
                    </FormHelperText>
                  )}
                </div>
              )}
            />

            <div className={style.checkboxContainer}>
              <div>
                <FormControlLabel
                  className={style.checkBoxLabel}
                  onChange={(e: any) => setCanSetAlert(e.target.checked)}
                  checked={canSetAlert}
                  control={
                    <Checkbox
                      name="isVisible"
                      className={style.checkBox}
                      size="small"
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>Set Alert</span>
                  }
                />
              </div>
              <div>
                <FormControlLabel
                  className={style.checkBoxLabel}
                  onChange={(e: any) =>
                    setCanAutoArchiveAfterOrder(e.target.checked)
                  }
                  checked={canAutoArchiveAfterOrder}
                  control={
                    <Checkbox
                      name="isVisible"
                      className={style.checkBox}
                      size="small"
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Auto Archive After Order
                    </span>
                  }
                />
              </div>
              <div>
                <FormControlLabel
                  className={style.checkBoxLabel}
                  onChange={(e: any) =>
                    setCanArchiveAutomatically(e.target.checked)
                  }
                  checked={canArchiveAutomatically}
                  control={
                    <Checkbox
                      name="isVisible"
                      className={style.checkBox}
                      size="small"
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Archive Automatically
                    </span>
                  }
                />
              </div>
              <div>
                <FormControlLabel
                  className={style.checkBoxLabel}
                  onChange={(e: any) =>
                    setCanCreatedAutomatically(e.target.checked)
                  }
                  checked={canCreatedAutomatically}
                  control={
                    <Checkbox
                      name="isVisible"
                      className={style.checkBox}
                      size="small"
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Created Automatically
                    </span>
                  }
                />
              </div>
              <div>
                <FormControlLabel
                  className={style.checkBoxLabel}
                  checked={canArchiveManually}
                  onChange={(e: any) => setCanArchiveManually(e.target.checked)}
                  control={
                    <Checkbox
                      name="isVisible"
                      className={style.checkBox}
                      size="small"
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Archive Manually
                    </span>
                  }
                />
              </div>

              <div>
                <FormControlLabel
                  className={style.checkBoxLabel}
                  checked={canAutoArchiveAfterOrderDispensed}
                  onChange={(e: any) =>
                    setCanAutoArchiveAfterOrderDispensed(e.target.checked)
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
                      Auto Archive After Order Dispensed
                    </span>
                  }
                />
              </div>
            </div>
          </div>
        </Box>

        <ModalActionButton actionName={props.editMode ? "Update" : "Add"} />
      </Box>
    </Box>
  );
};

export default AddPatientNotCategory;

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
        className={
          props.className
            ? props.className
            : `rightAlignedActionBtn ${style.addBtn}`
        }
        disabled={props.disabled}
      >
        {props.actionName}
      </Button>
    </>
  );
};
