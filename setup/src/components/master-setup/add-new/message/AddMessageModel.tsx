import style from "./AddMessage.module.scss";
import React, { useEffect } from "react";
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
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { Controller, useForm } from "react-hook-form";

import { MessageDTO, MessageFormDTO } from "@/types/masterSetup.types";
import { UpdateMessage } from "@/service/masterSetup.service";
import { MASTER_SETUP_ERROR_MESSAGE } from "@/constants/master-setup.constant";

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important",
  },
}));

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddMessage = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleCloseModal: (reload: boolean) => void;
  formData?: MessageFormDTO;
  messageDetails: MessageDTO | null;
  editMode: boolean;
}) => {
  const methods = useForm<MessageFormDTO>({
    mode: "onSubmit",
    defaultValues: props.formData,
  });
  const handleClose = () => props.handleCloseModal(false);
  const { showSnackBar } = useSnackBar();

  const registerFormValidation = () => {
    //message
    methods.register("message", {
      required: {
        value: true,
        message: MASTER_SETUP_ERROR_MESSAGE.MESSAGE_VALIDATION_MESSAGE,
      },
      validate: {
        noEmptyString: (value) =>
          value.trim() !== "" ||
          MASTER_SETUP_ERROR_MESSAGE.MESSAGE_VALIDATION_MESSAGE,
      },
    });
    //description
    methods.register("description", {
      required: {
        value: true,
        message: MASTER_SETUP_ERROR_MESSAGE.MESSAGE_VALIDATION_DESCRIPTION,
      },
      validate: {
        noEmptyString: (value) =>
          value.trim() !== "" ||
          MASTER_SETUP_ERROR_MESSAGE.MESSAGE_VALIDATION_DESCRIPTION,
      },
    });
    //errorResolvingHelpText
    methods.register("errorResolvingHelpText", {
      required: {
        value: true,
        message:
          MASTER_SETUP_ERROR_MESSAGE.MESSAGES_VALIDATION_ERROR_RESOLVING_HELP_TEXT,
      },
      validate: {
        noEmptyString: (value) =>
          value.trim() !== "" ||
          MASTER_SETUP_ERROR_MESSAGE.MESSAGES_VALIDATION_ERROR_RESOLVING_HELP_TEXT,
      },
    });
  };

  useEffect(() => {
    registerFormValidation();
  }, []);

  const handleSubmit = (data: MessageFormDTO) => {
    if (props.editMode && props.messageDetails) {
      updateNewMessage(data);
    }
  };

  const updateNewMessage = (data: MessageFormDTO) => {
    UpdateMessage(data)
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
    <Box className={style.messageModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props.editMode ? "Edit" : " "} Message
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
              name="module"
              control={methods.control}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel className={style.inputLabel} htmlFor="Module">
                    Module *
                  </InputLabel>
                  <CustomTextField
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="module"
                    disabled
                    placeholder="Enter Module"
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
              name="subModule"
              control={methods.control}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel className={style.inputLabel} htmlFor="Submodule">
                    Sub Module *
                  </InputLabel>
                  <CustomTextField
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="code"
                    disabled
                    placeholder="Enter subModule"
                    name="subModule"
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
              name="description"
              control={methods.control}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="Description"
                  >
                    Description *
                  </InputLabel>
                  <CustomTextField
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="code"
                    placeholder="Enter Description"
                    name="description"
                    className={style.textInput}
                    value={field.value}
                    onChange={(e) => {
                      field.onChange(e);
                    }}
                    onBlur={(e) => {
                      field.onBlur();
                    }}
                    error={!!fieldState?.error}
                    inputProps={{ maxLength: 1000 }}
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
              name="code"
              control={methods.control}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel className={style.inputLabel} htmlFor="Code">
                    Code *
                  </InputLabel>
                  <CustomTextField
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="code"
                    disabled
                    placeholder="Enter Code"
                    name="code"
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
              name="message"
              control={methods.control}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel className={style.inputLabel} htmlFor="message">
                    Message *
                  </InputLabel>
                  <CustomTextField
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    id="message"
                    placeholder="Enter Message"
                    name="message"
                    className={style.textInput}
                    value={field.value}
                    onChange={(e) => {
                      field.onChange(e);
                    }}
                    onBlur={(e) => {
                      field.onBlur();
                    }}
                    error={!!fieldState?.error}
                    inputProps={{ maxLength: 2000 }}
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
              name="errorResolvingHelpText"
              control={methods.control}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="errorResolvingHelpText"
                  >
                    Error Resolving Help Text *
                  </InputLabel>
                  <CustomTextField
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    id="errorResolvingHelpText"
                    placeholder="Enter Error Resolving Help Text"
                    name="errorResolvingHelpText"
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
          </div>
        </Box>

        <ModalActionButton actionName={props.editMode ? "Update" : " "} />
      </Box>
    </Box>
  );
};

export default AddMessage;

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
