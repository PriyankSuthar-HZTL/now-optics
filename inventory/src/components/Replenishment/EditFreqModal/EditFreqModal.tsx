/* eslint-disable react-hooks/exhaustive-deps */
import {
  AlertColor,
  Box,
  Button,
  FormHelperText,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import React, { useState, useEffect, FC } from "react";
import style from "./EditFreqModal.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import {
  getHoyaConfigurationById,
  updateHoyaConfigurationFreqById,
} from "@/service/replenishment.service";
import { HoyaConfigurationDTO } from "@/types/replenishment.types";
import { STORE_ERROR_MESSAGE } from "@root/host/src/constants/store.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
  },
}));

interface EditFreqModalProps {
  selectedId: number;
  handleCloseModal: () => void;
  getHoyaConfigurationTable: () => void;
}

const EditFreqModal: FC<EditFreqModalProps> = ({
  selectedId,
  handleCloseModal,
  getHoyaConfigurationTable,
}) => {
  const [hoyaConfiguration, setHoyaConfiguration] =
    useState<HoyaConfigurationDTO | null>(null);
  const [hoyaFreq, setHoyaFreq] = useState(0);
  const [hilcoFreq, setHilcoFreq] = useState(0);
  const [errors, setErrors] = useState({
    hoyaFreq: false,
    hilcoFreq: false,
  });

  const { showSnackBar } = useSnackBar();

  useEffect(() => {
    getHoyaConfigurationById(selectedId)
      .then((res) => {
        const hoyaConfiguration: HoyaConfigurationDTO = res?.data?.Result;
        setHoyaConfiguration(hoyaConfiguration);
        if (hoyaConfiguration.FrequencyEstHour !== null)
          setHoyaFreq(hoyaConfiguration.FrequencyEstHour);
        if (hoyaConfiguration.HilcoFrequencyHour !== null)
          setHilcoFreq(hoyaConfiguration.HilcoFrequencyHour);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  }, []);

  const handleErrors = (): Boolean => {
    let isError = false;
    const newErrors = {
      hoyaFreq: false,
      hilcoFreq: false,
    };

    if (Number.isNaN(hoyaFreq)) newErrors.hoyaFreq = true;
    if (Number.isNaN(hilcoFreq)) newErrors.hilcoFreq = true;

    Object.values(newErrors).forEach((val) => {
      if (val) isError = true;
    });

    setErrors(newErrors);
    return isError;
  };

  const handleUpdate = () => {
    const hasError = handleErrors();
    if (hasError) return;
    updateHoyaConfigurationFreqById(selectedId, hoyaFreq, hilcoFreq)
      .then((res) => {
        showSnackBar(
          "Frequency Updated Successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getHoyaConfigurationTable();
        handleCloseModal();
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          Configuration - {hoyaConfiguration?.Description}
        </Typography>
        <Button onClick={handleCloseModal}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box className={style.formGroup}>
        <Box className={style.formItem}>
          <label className={style.inputLabel}>
            Hoya Frequency[EST] (Hour) *
          </label>
          <CustomTextField
            margin="none"
            placeholder="Frequency"
            fullWidth
            error={errors.hoyaFreq}
            type="number"
            value={hoyaFreq}
            onChange={(e) => {
              if (parseInt(e.target.value) > 23) return;
              setHoyaFreq(parseInt(e.target.value));
              setErrors((prev) => {
                return { ...prev, freq: false };
              });
            }}
            className={style.textInput}
          />
          {errors.hoyaFreq && (
            <FormHelperText error>Please enter valid frequency</FormHelperText>
          )}
        </Box>
        <Box className={style.formItem}>
          <label className={style.inputLabel}>
            Hilco Frequency[EST] (Hour) *
          </label>
          <CustomTextField
            margin="none"
            placeholder="Frequency"
            fullWidth
            error={errors.hilcoFreq}
            type="number"
            value={hilcoFreq}
            onChange={(e) => {
              if (parseInt(e.target.value) > 23) return;
              setHilcoFreq(parseInt(e.target.value));
              setErrors((prev) => {
                return { ...prev, freq: false };
              });
            }}
            className={style.textInput}
          />
          {errors.hilcoFreq && (
            <FormHelperText error>Please enter valid frequency</FormHelperText>
          )}
        </Box>
      </Box>

      <Button
        onClick={handleUpdate}
        fullWidth
        variant="contained"
        className={style.updateBtn}
      >
        Update
      </Button>
    </Box>
  );
};

export default EditFreqModal;
