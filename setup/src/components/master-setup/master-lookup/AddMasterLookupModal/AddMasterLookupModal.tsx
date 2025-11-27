import {
  AlertColor,
  Box,
  Button,
  FormControl,
  FormHelperText,
  MenuItem,
  Select,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { AddMasterLookupDTO, DropdownDTO } from "@/types/masterSetup.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { FC, useEffect, useState } from "react";
import style from "./AddMasterLookupModal.module.scss";
import {
  addMasterLookup,
  getLookupTypesDropdown,
} from "@/service/masterlookup.service";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important",
  },
}));

interface AddMasterLookupModalProps {
  handleCloseModal: (reload: boolean) => void;
}

const AddMasterLookupModal: FC<AddMasterLookupModalProps> = ({
  handleCloseModal,
}) => {
  const [lookupTypeList, setLookupTypeList] = useState<DropdownDTO[]>([]);
  const [selectedLookupTypeId, setSelectedLookupTypeId] = useState("-1");
  const [code, setCode] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({
    code: false,
    description: false,
    selectedLookupTypeId: false,
  });

  const { showSnackBar } = useSnackBar();

  useEffect(() => {
    getLookupTypesDropdown()
      .then((res) => {
        setLookupTypeList(res?.data?.Result);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  }, []);

  const handleErrors = (): Boolean => {
    let isError = false;
    const newErrors = {
      code: false,
      description: false,
      selectedLookupTypeId: false,
    };

    if (!code) newErrors.code = true;
    if (!description) newErrors.description = true;
    if (selectedLookupTypeId === "-1") newErrors.selectedLookupTypeId = true;

    Object.values(newErrors).forEach((val) => {
      if (val) isError = true;
    });

    setErrors(newErrors);
    return isError;
  };

  const handleAddMasterLookup = () => {
    const hasError = handleErrors();
    if (hasError) return;
    const data: AddMasterLookupDTO = {
      MasterLookupTypeId: parseInt(selectedLookupTypeId),
      Code: code.trim(),
      Description: description.trim(),
    };
    addMasterLookup(data)
      .then((data) => {
        showSnackBar(
          "New Masterlookup Added Successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        handleCloseModal(true);
      })
      .catch((err: any) => {
        const errorMessage = err?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  return (
    <Box className={style.countyModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          Add Master Lookup
        </Typography>
        <Button onClick={() => handleCloseModal(false)}>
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
        <Box className={style.selectBox}>
          <label className={style.inputLabel}>Lookup Type *</label>
          <FormControl className={style.selectSection}>
            <Select
              value={selectedLookupTypeId}
              error={errors.selectedLookupTypeId}
              onChange={(e) => {
                setSelectedLookupTypeId(e.target.value);
                setErrors((prev) => {
                  return { ...prev, selectedLookupTypeId: false };
                });
              }}
            >
              <MenuItem className={style.selectOption} value={"-1"}>
                Select
              </MenuItem>
              {lookupTypeList.map((lookupType) => (
                <MenuItem
                  key={lookupType.Id}
                  value={lookupType.Id}
                  className={style.selectOption}
                >
                  {lookupType.Description}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          {errors.selectedLookupTypeId && (
            <FormHelperText error>Please select lookup type</FormHelperText>
          )}
        </Box>

        <Box style={{ marginTop: "15px" }}>
          <label className={style.inputLabel}>Code *</label>
          <CustomTextField
            margin="none"
            placeholder="Enter Code"
            fullWidth
            error={errors.code}
            inputProps={{ maxLength: 100 }}
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              setErrors((prev) => {
                return { ...prev, code: false };
              });
            }}
            className={style.textInput}
          />
          {errors.code && (
            <FormHelperText error>Please enter code</FormHelperText>
          )}
        </Box>

        <Box style={{ marginTop: "15px" }}>
          <label className={style.inputLabel}>Description *</label>
          <CustomTextField
            margin="none"
            placeholder="Enter Description"
            fullWidth
            error={errors.description}
            inputProps={{ maxLength: 500 }}
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              setErrors((prev) => {
                return { ...prev, description: false };
              });
            }}
            className={style.textInput}
          />
          {errors.description && (
            <FormHelperText error>Please enter description</FormHelperText>
          )}
        </Box>
      </Box>

      <Button
        onClick={handleAddMasterLookup}
        fullWidth
        variant="contained"
        className={`rightAlignedActionBtn ${style.addBtn}`}
      >
        Add
      </Button>
    </Box>
  );
};

export default AddMasterLookupModal;
