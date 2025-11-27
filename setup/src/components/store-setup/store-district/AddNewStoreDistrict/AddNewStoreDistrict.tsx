import * as React from "react";
import dynamic from "next/dynamic";

import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";
import {
  AddNewStoreDistrictFormDTO,
  StoreDistrictData,
} from "@/types/storeDistrict.types";

import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { formFields } from "@/constants/storeDistrict.constants";

import {
  AlertColor,
  Box,
  Button,
  InputLabel,
  TextField,
  Typography,
} from "@mui/material";
import style from "./AddNewStoreDistrict.module.scss";

import {
  GetStoreDistrictById,
  SaveStoreDistrict,
  UpdateStoreDistrict,
} from "../../../../service/storedistrict.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { districtValidation } from "@/utils/formValidation";
import { checkAllRequiredFieldsForStoreDistrictForm } from "@/utils/helper";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddNewStoreDistrict = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  getStoreDistrictData: () => void;
  editStoreDistrictId?: Number;
  isStoreDistrictEditMode?: boolean;
}) => {
  const { showSnackBar } = useSnackBar();
  const { isStoreDistrictEditMode, editStoreDistrictId, getStoreDistrictData } =
    props;
  const [addButtonDisabled, setAddButtonDisabled] =
    React.useState<boolean>(false);
  const [storeForm, setStoreForm] = React.useState<AddNewStoreDistrictFormDTO>({
    description: {
      value: "",
      error: "",
    },
    districtNumber: {
      value: "",
      error: "",
    },
  });

  const handleClose = () => props.setModalOpen(false);

  const handleTextFieldChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    keyName: string
  ) => {
    const error = districtValidation[
      keyName as keyof typeof districtValidation
    ](e.target.value);
    setStoreForm({
      ...storeForm,
      [keyName]: {
        error,
        value: e.target.value,
      },
    });
  };

  const addNewStoreDistrict = async (data: StoreDistrictData) => {
    SaveStoreDistrict(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setAddButtonDisabled(false);
        props.setModalOpen(false);
        getStoreDistrictData();
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setAddButtonDisabled(false);
      });
  };

  const getStoreDistrictDetailsById = async () => {
    GetStoreDistrictById(props.editStoreDistrictId as number)
      .then((res) => {
        const data = res?.data?.Result;
        setStoreForm({
          ...storeForm,
          description: {
            ...storeForm.description,
            value: data?.Description,
          },
          districtNumber: {
            ...storeForm.districtNumber,
            value: data?.DistrictNumber,
          },
        });
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const updateStoreDistrict = async (data: StoreDistrictData) => {
    UpdateStoreDistrict(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getStoreDistrictData();
        setAddButtonDisabled(false);
        props.setModalOpen(false);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setAddButtonDisabled(false);
      });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const noError = checkAllRequiredFieldsForStoreDistrictForm(
      storeForm,
      setStoreForm
    );
    if (!noError) return;

    setAddButtonDisabled(true);
    const newStoreDistrict = {
      districtNumber: storeForm.districtNumber.value,
      description: storeForm.description.value,
    };

    if (props.isStoreDistrictEditMode && props.editStoreDistrictId) {
      let newData = {
        ...newStoreDistrict,
        Id: props.editStoreDistrictId,
      };
      updateStoreDistrict(newData);
    } else {
      addNewStoreDistrict(newStoreDistrict);
    }
  };

  React.useEffect(() => {
    if (isStoreDistrictEditMode && editStoreDistrictId) {
      getStoreDistrictDetailsById();
    }
  }, [isStoreDistrictEditMode, editStoreDistrictId]);

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h2">
          {isStoreDistrictEditMode
            ? "Edit Store District"
            : "Add Store District"}
        </Typography>
        <Button
          className={style.crossBtn}
          data-testid="add-new-store-district-modal-close-button"
          onClick={handleClose}
          aria-label="close"
        >
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        data-testid="add-new-store-district-form"
      >
        <Box className={style.formGroup}>
          <div className={style.formRowContainer}>
            {formFields.map((field, index) => (
              <div key={index} className={style.formFieldContainer}>
                <InputLabel className={style.inputLabel} htmlFor={field.id}>
                  {field.label}
                </InputLabel>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  disabled={
                    isStoreDistrictEditMode && field.id === "districtNumber"
                  }
                  id={field.id}
                  placeholder={field.placeholder}
                  name={field.name}
                  type={field.type}
                  className={style.textInput}
                  value={
                    storeForm[field.id as keyof AddNewStoreDistrictFormDTO]
                      .value
                  }
                  onChange={(e) => handleTextFieldChange(e, field.name)}
                  data-testid={`add-new-store-district-${field.name}`}
                  error={Boolean(
                    storeForm[field.id as keyof typeof storeForm].error
                  )}
                  helperText={
                    storeForm[field.id as keyof typeof storeForm].error
                  }
                />
              </div>
            ))}
          </div>
        </Box>
        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.addButton}`}
          data-testid="add-new-store-district-submit-button"
          disabled={addButtonDisabled}
        >
          {isStoreDistrictEditMode ? "Save" : "Add"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddNewStoreDistrict;
