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
import {
  EditMasterLookupDTO,
  DropdownDTO,
  MasterLookupDTO,
} from "@/types/masterSetup.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { FC, useEffect, useState } from "react";
import style from "./EditMasterLookupModal.module.scss";
import {
  getLookupTypesDropdown,
  getMasterLookupDetailsById,
  updateMasterLookup,
} from "@/service/masterlookup.service";
import { MASTER_SETUP_ERROR_MESSAGE } from "@/constants/master-setup.constant";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
  },
}));

interface EditMasterLookupModalProps {
  selectedMasterLookupId: number;
  handleCloseModal: (reload: boolean) => void;
}

const EditMasterLookupModal: FC<EditMasterLookupModalProps> = ({
  selectedMasterLookupId,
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
    seqNo: false,
  });

  const { showSnackBar } = useSnackBar();

  const fetchLookupTypesDropdown = () => {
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
  };

  useEffect(() => {
    getMasterLookupDetailsById(selectedMasterLookupId)
      .then((res) => {
        fetchLookupTypesDropdown();
        const details: MasterLookupDTO = res?.data?.Result;
        setSelectedLookupTypeId(details.MasterLookupTypeId.toString());
        setCode(details.Code);
        setDescription(details.Description);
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
      seqNo: false,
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

  const handleEditMasterLookup = () => {
    const hasErrors = handleErrors();
    if (hasErrors) {
      return;
    }
    const data: EditMasterLookupDTO = {
      id: selectedMasterLookupId,
      MasterLookupTypeId: parseInt(selectedLookupTypeId),
      Code: code,
      Description: description.trim(),
    };
    updateMasterLookup(data)
      .then((data) => {
        showSnackBar(
          "Masterlookup Edited Successfully",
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
          Edit Master Lookup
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
          <label className={style.inputLabel}>Lookup Type</label>
          <FormControl className={style.selectSection}>
            <Select
              value={selectedLookupTypeId}
              error={errors.selectedLookupTypeId}
              disabled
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
            <FormHelperText error>Mandatory Field</FormHelperText>
          )}
        </Box>

        <Box style={{ marginTop: "15px" }}>
          <label className={style.inputLabel}>Code</label>
          <CustomTextField
            margin="none"
            placeholder="Code"
            fullWidth
            error={errors.code}
            disabled={true}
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
            <FormHelperText error>Mandatory Field</FormHelperText>
          )}
        </Box>

        <Box style={{ marginTop: "15px" }}>
          <label className={style.inputLabel}>Description *</label>
          <CustomTextField
            margin="none"
            placeholder="Enter Description"
            fullWidth
            error={errors.description}
            value={description}
            inputProps={{ maxLength: 500 }}
            onChange={(e) => {
              setDescription(e.target.value);
              setErrors((prev) => {
                return { ...prev, description: false };
              });
            }}
            className={style.textInput}
          />
          {errors.description && (
            <FormHelperText error>
              {MASTER_SETUP_ERROR_MESSAGE.MASTER_LOOK_UP_DESCRIPTION}
            </FormHelperText>
          )}
        </Box>
      </Box>

      <Button
        onClick={handleEditMasterLookup}
        fullWidth
        variant="contained"
        className={`rightAlignedActionBtn ${style.addBtn}`}
      >
        Update
      </Button>
    </Box>
  );
};

export default EditMasterLookupModal;
