import { Button, InputLabel, TextField, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import style from "./AddNewBillingClaimStatus.module.scss";
import { useEffect, useState } from "react";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import {
  AddNewBillingClaimStatusConstants,
  BILLING_CLAIM_DESCRIPTION_MAX_LENGTH,
  BILLING_CLAIM_STATUS_MAX_LENGTH,
} from "@/constants/billingClaim.constants";
import {
  AddNewBillingClaimStatusFormDTO,
  BillingClaimPayload,
} from "@/types/billingClaim";
import {
  AddBilingClaimStatus,
  GetBillingClaimStatusById,
  UpdateBillingClaimStatus,
} from "@/service/billingClaimStatus.service";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddNewBillingClaimStatus = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isBillingClaimEditMode: boolean;
  editBillingClaimId: number;
  getBillingClaimData: () => void;
}) => {
  const { showSnackBar } = useSnackBar();
  const {
    getBillingClaimData,
    editBillingClaimId,
    isBillingClaimEditMode,
    setModalOpen,
  } = props;
  const handleClose = () => setModalOpen(false);
  const [addButtonDisabled, setAddButtonDisabled] = useState<boolean>(false);
  const [formValues, setFormValues] = useState<AddNewBillingClaimStatusFormDTO>(
    {
      status: {
        value: "",
        error: false,
        errorMessage: AddNewBillingClaimStatusConstants.ERROR.STATUS,
      },
      description: {
        value: "",
        error: false,
        errorMessage: AddNewBillingClaimStatusConstants.ERROR.DESCRIPTION,
      },
    }
  );

  const handleTextFieldChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value,
        error: false,
      },
    });
  };

  const validateForm = () => {
    let isValid = true;
    const updatedFormValues = { ...formValues };
    if (!formValues.status.value || formValues.status.value === "") {
      updatedFormValues.status.error = true;
      updatedFormValues.status.errorMessage =
        AddNewBillingClaimStatusConstants.ERROR.STATUS;
      isValid = false;
    }
    if (
      formValues.description.value.length > BILLING_CLAIM_DESCRIPTION_MAX_LENGTH
    ) {
      updatedFormValues.description.error = true;
      updatedFormValues.description.errorMessage =
        AddNewBillingClaimStatusConstants.ERROR.DESCRIPTION_INVALID;
      isValid = false;
    }
    setFormValues(updatedFormValues);
    return isValid;
  };

  const addNewBillingClaimStatus = async (data: BillingClaimPayload) => {
    AddBilingClaimStatus(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getBillingClaimData();
        setAddButtonDisabled(false);
        handleClose();
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setAddButtonDisabled(false);
      });
  };

  const updateNewBillingClaimStatus = async (data: BillingClaimPayload) => {
    UpdateBillingClaimStatus(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getBillingClaimData();
        setAddButtonDisabled(false);
        handleClose();
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setAddButtonDisabled(false);
      });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isFormValid = validateForm();
    if (isFormValid) {
      setAddButtonDisabled(true);
      const payload: BillingClaimPayload = {
        name: formValues.status.value,
        isEditable: true,
        isActive: true,
        description: formValues.description.value,
      };
      if (isBillingClaimEditMode && editBillingClaimId) {
        updateNewBillingClaimStatus({ ...payload, id: editBillingClaimId });
      } else {
        addNewBillingClaimStatus(payload);
      }
    }
  };

  const getBillingClaimStatusById = async (id: number) => {
    GetBillingClaimStatusById(id)
      .then((res) => {
        const data = res?.data?.Result;
        setFormValues({
          ...formValues,
          status: {
            ...formValues.status,
            value: data?.Name,
          },
          description: {
            ...formValues.description,
            value: data?.Description,
          },
        });
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    if (isBillingClaimEditMode && editBillingClaimId) {
      getBillingClaimStatusById(editBillingClaimId);
    }
  }, []);

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {isBillingClaimEditMode
            ? "Edit Billing Claim Status"
            : "Add New Billing Claim Status"}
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
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Box className={style.formGroup}>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewBillingClaimStatus"
              >
                Status *
              </InputLabel>
              <TextField
                className={style.textField}
                id="addNewBillingClaimStatus"
                required
                name="status"
                type="text"
                value={formValues.status.value}
                onChange={handleTextFieldChange}
                placeholder={
                  AddNewBillingClaimStatusConstants.PLACEHOLDER.STATUS
                }
                inputProps={{
                  maxLength: BILLING_CLAIM_STATUS_MAX_LENGTH,
                }}
                error={formValues.status.error}
                helperText={
                  formValues.status.error && formValues.status.errorMessage
                }
              />
            </div>
          </div>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewBillingClaimDescription"
              >
                Status Description
              </InputLabel>
              <TextField
                className={style.textField}
                id="addNewBillingClaimDescription"
                required
                name="description"
                type="text"
                multiline
                rows={4}
                inputProps={{
                  maxLength: BILLING_CLAIM_DESCRIPTION_MAX_LENGTH,
                }}
                value={formValues.description.value}
                onChange={handleTextFieldChange}
                placeholder={
                  AddNewBillingClaimStatusConstants.PLACEHOLDER
                    .STATUS_DESCRIPTION
                }
                error={formValues.description.error}
                helperText={
                  formValues.description.error &&
                  formValues.description.errorMessage
                }
              />
            </div>
          </div>
        </Box>
        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.addBtn}`}
          disabled={addButtonDisabled}
        >
          {isBillingClaimEditMode ? `Update` : `Add`}
        </Button>
      </Box>
    </Box>
  );
};

export default AddNewBillingClaimStatus;
