import {
  AlertColor,
  Box,
  Button,
  FormHelperText,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import { MASTER_SETUP_ERROR_MESSAGE } from "@/constants/master-setup.constant";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { AddRelationshipTypeDTO } from "@/types/masterSetup.types";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { FC, useState } from "react";
import style from "./AddRelationshipTypeModal.module.scss";

import { addRelationshipType } from "@/service/relationshipType.service";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
  },
}));

interface AddRelationshipTypeModalProps {
  handleCloseModal: (reload: boolean) => void;
}

const AddRelationshipTypeModal: FC<AddRelationshipTypeModalProps> = ({
  handleCloseModal,
}) => {
  const [name, setName] = useState("");
  const [reverseRelationship, setReverseRelationship] = useState("");
  const [errors, setErrors] = useState({
    name: false,
    reverseRelationship: false,
  });

  const { showSnackBar } = useSnackBar();

  const handleErrors = (): Boolean => {
    let isError = false;
    const newErrors = {
      name: false,
      reverseRelationship: false,
    };

    if (!name) newErrors.name = true;
    if (!reverseRelationship) newErrors.reverseRelationship = true;

    Object.values(newErrors).forEach((val) => {
      if (val) isError = true;
    });

    setErrors(newErrors);
    return isError;
  };

  const handleAddRelationshipType = () => {
    const hasError = handleErrors();
    if (hasError) return;
    const data: AddRelationshipTypeDTO = {
      Name: name,
      ReverseRelationship: reverseRelationship,
    };
    addRelationshipType(data)
      .then((data) => {
        showSnackBar(
          "New Relationship Type Added Successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        handleCloseModal(true);
      })
      .catch((err: any) => {
        const errorMessage =
          err?.response?.data?.Error?.Description ?? "An error occured";
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  return (
    <Box className={style.countyModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          Add Relationship Type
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
        <Box>
          <label className={style.inputLabel}>Name *</label>
          <CustomTextField
            margin="none"
            placeholder="Enter Name"
            fullWidth
            error={errors.name}
            inputProps={{ maxLength: 50 }}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErrors((prev) => {
                return { ...prev, name: false };
              });
            }}
            className={style.textInput}
          />
          {errors.name && (
            <FormHelperText error>
              {MASTER_SETUP_ERROR_MESSAGE.RELATIONSHIP_TYPE_NAME}
            </FormHelperText>
          )}
        </Box>

        <Box style={{ marginTop: "15px" }}>
          <label className={style.inputLabel}>Reverse Relationship *</label>
          <CustomTextField
            margin="none"
            placeholder="Enter Reverse Relationship"
            fullWidth
            error={errors.reverseRelationship}
            inputProps={{ maxLength: 50 }}
            value={reverseRelationship}
            onChange={(e) => {
              setReverseRelationship(e.target.value);
              setErrors((prev) => {
                return { ...prev, reverseRelationship: false };
              });
            }}
            className={style.textInput}
          />
          {errors.reverseRelationship && (
            <FormHelperText error>
              {
                MASTER_SETUP_ERROR_MESSAGE.RELATIONSHIP_TYPE_REVERSE_RELATIONSHIP
              }
            </FormHelperText>
          )}
        </Box>
      </Box>

      <Button
        onClick={handleAddRelationshipType}
        fullWidth
        variant="contained"
        className={`rightAlignedActionBtn ${style.addBtn}`}
      >
        Add
      </Button>
    </Box>
  );
};

export default AddRelationshipTypeModal;
