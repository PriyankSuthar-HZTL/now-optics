import style from "./AddCountry.module.scss";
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

import { CountryDTO, CountryFormDTO } from "@/types/master-setup.types";
import { AddNewCountry, UpdateCountry } from "@/service/country.service";
import { CountryFormMock } from "@/constants/master-setup.constant";
import { MASTER_SETUP_ERROR_MESSAGE } from "@/constants/master-setup.constant";
import { isCountryCodeValidRegex } from "@root/host/src/constants/common.constants";
const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important",
  },
}));

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddCountry = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleCloseModal: (reload: boolean) => void;
  formData?: CountryFormDTO;
  countryDetails: CountryDTO | null;
  editMode: boolean;
}) => {
  const methods = useForm<CountryFormDTO>({
    mode: "onSubmit",
    defaultValues: props.formData || CountryFormMock,
  });
  const handleClose = () => props.handleCloseModal(false);
  const { showSnackBar } = useSnackBar();

  const registerFormValidation = () => {
    //Name
    methods.register("name", {
      required: {
        value: true,
        message: MASTER_SETUP_ERROR_MESSAGE.COUNTRY_NAME,
      },
      validate: {
        noEmptyString: (value) =>
          value.trim() !== "" || MASTER_SETUP_ERROR_MESSAGE.COUNTRY_NAME,
        maxLength: (value) =>
          value.trim().length <= 35 ||
          MASTER_SETUP_ERROR_MESSAGE.COUNTRY_NAME_MAXLENGTH,
      },
    });
    //Code
    methods.register("code", {
      maxLength: {
        value: 3,
        message: MASTER_SETUP_ERROR_MESSAGE.COUNTRY_CODE_LENGTH,
      },
      required: {
        value: true,
        message: MASTER_SETUP_ERROR_MESSAGE.COUNTRY_CODE,
      },
      validate: {
        noEmptyString: (value) =>
          value.trim() !== "" || MASTER_SETUP_ERROR_MESSAGE.COUNTRY_CODE,
        validCode: (value) =>
          isCountryCodeValidRegex.test(value) ||
          MASTER_SETUP_ERROR_MESSAGE.COUNTRY_CODE_LENGTH,
      },
    });
    //Isdcode
    methods.register("isdcode", {
      required: {
        value: true,
        message: MASTER_SETUP_ERROR_MESSAGE.COUNTRY_ISDCODE,
      },
      validate: {
        noEmptyString: (value) =>
          value.trim() !== "" || MASTER_SETUP_ERROR_MESSAGE.COUNTRY_ISDCODE,
        maxLength: (value) =>
          value.trim().length <= 35 ||
          MASTER_SETUP_ERROR_MESSAGE.COUNTRY_ISDODE_MAXLENGTH,
      },
    });
  };

  useEffect(() => {
    registerFormValidation();
  }, []);

  const handleSubmit = (data: CountryFormDTO) => {
    if (props.editMode && props.countryDetails) {
      updateNewCountry(data);
    } else {
      createNewCountry(data);
    }
  };

  const updateNewCountry = (data: CountryFormDTO) => {
    UpdateCountry(data)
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

  const createNewCountry = (data: CountryFormDTO) => {
    AddNewCountry(data)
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
    <Box className={style.countryModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props.editMode ? "Edit" : "Add"} Country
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
                    htmlFor="countryName"
                  >
                    Name *
                  </InputLabel>
                  <CustomTextField
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="countryName"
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
                    inputProps={{ maxLength: 35 }}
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
              name="isdcode"
              control={methods.control}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel className={style.inputLabel} htmlFor="isdcode">
                    ISD Code *
                  </InputLabel>
                  <CustomTextField
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    id="isdcode"
                    placeholder="Enter ISD Code"
                    name="isdcode"
                    className={style.textInput}
                    value={field.value}
                    onChange={(e) => {
                      field.onChange(e);
                    }}
                    onBlur={(e) => {
                      field.onBlur();
                    }}
                    inputProps={{ maxLength: 8 }}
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

export default AddCountry;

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
