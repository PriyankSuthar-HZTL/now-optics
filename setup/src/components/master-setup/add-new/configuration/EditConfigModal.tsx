import { MASTER_SETUP_ERROR_MESSAGE } from "@/constants/master-setup.constant";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { GetConfigById, updateConfig } from "@/service/masterSetup.service";
import {
  ConfigurationFormDTO,
  ConfigurationGridDTO,
  EditConfigModalDTO,
  UpdateConfigDTO,
} from "@/types/masterSetup.types";
import {
  AlertColor,
  Box,
  Button,
  FormHelperText,
  InputLabel,
  TextField,
  TextareaAutosize,
  Typography,
  styled,
} from "@mui/material";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import style from "./EditConfigModal.module.scss";

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
  },
}));

const StyledTextarea = styled(TextareaAutosize)(
  ({ theme }) => `
    width: 93%;
    &:focus {
        outline: 0;
      }`
);

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const EditConfigModal = ({ handleCloseModal, id }: EditConfigModalDTO) => {
  const handleClose = () => handleCloseModal(false);
  const [configuration, setConfiguration] = useState<ConfigurationGridDTO>();

  const { showSnackBar } = useSnackBar();

  const defaultValues = {
    configCode: "",
    configText: "",
    configType: "",
    configValue: "",
  };

  const {
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues,
  });

  const onSubmit = (data: ConfigurationFormDTO) => {
    const apiRequest: UpdateConfigDTO = {
      Id: id,
      ConfigValue: data.configValue.trim(),
    };
    updateConfigDetails(apiRequest);
  };

  const updateConfigDetails = async (data: UpdateConfigDTO) => {
    try {
      const response = await updateConfig(data);
      showSnackBar(
        response?.data?.SuccessMessage,
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );
      handleCloseModal(true);
    } catch (error: any) {
      const message =
        error && error.message
          ? error.message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
      showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
    }
  };

  const getConfigById = async () => {
    try {
      const response = await GetConfigById(id);
      const configDetails = response?.data?.Result;
      setConfiguration(configDetails);
    } catch (error: any) {
      const message =
        error && error.message
          ? error.message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
      showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
    }
  };

  useEffect(() => {
    reset({
      configCode: configuration?.ConfigCode || "",
      configText: configuration?.ConfigText || "",
      configType: configuration?.ConfigType || "",
      configValue: configuration?.ConfigValue || "",
    });
  }, [configuration, reset]);

  useEffect(() => {
    getConfigById();
  }, []);

  const validateConfigValue = (value: string) => {
    if (!value.trim()) {
      return MASTER_SETUP_ERROR_MESSAGE.INVALID_CONFIGURATION_VALUE;
    }
    return true;
  };

  return (
    <Box className={style.configModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          Edit Configuration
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
      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        <Box className={style.formGroup}>
          <div>
            <Controller
              name="configCode"
              control={control}
              render={({ field }) => (
                <div>
                  <InputLabel className={style.inputLabel} htmlFor="configCode">
                    Config Code
                  </InputLabel>
                  <CustomTextField
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="configCode"
                    disabled
                    className={style.textInput}
                    {...field}
                  />
                </div>
              )}
            />
            <Controller
              name="configText"
              control={control}
              render={({ field }) => (
                <div>
                  <InputLabel className={style.inputLabel} htmlFor="configText">
                    Config Text
                  </InputLabel>
                  <CustomTextField
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="configCode"
                    disabled
                    className={style.textInput}
                    {...field}
                  />
                </div>
              )}
            />
            <Controller
              name="configType"
              control={control}
              render={({ field }) => (
                <div>
                  <InputLabel className={style.inputLabel} htmlFor="configType">
                    Config Type
                  </InputLabel>
                  <CustomTextField
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="configType"
                    disabled
                    className={style.textInput}
                    {...field}
                  />
                </div>
              )}
            />
            <Controller
              name="configValue"
              control={control}
              rules={{
                required: MASTER_SETUP_ERROR_MESSAGE.CONFIG_CODE,
                validate: validateConfigValue,
              }}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="configValue"
                  >
                    Config Value *
                  </InputLabel>
                  <CustomTextField
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="configValue"
                    placeholder="Enter Config Value"
                    error={!!fieldState?.error}
                    className={style.textInput}
                    {...field}
                  />
                  {errors.configValue && (
                    <FormHelperText error>
                      {errors?.configValue?.message as string}
                    </FormHelperText>
                  )}
                </div>
              )}
            />
          </div>
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.addBtn}`}
        >
          Update
        </Button>
      </Box>
    </Box>
  );
};

export default EditConfigModal;
