import {
  Button,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { Box } from "@mui/system";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import style from "./ClaimStatusAddRemark.module.scss";
import {
  UpdateClaimStatusFormDTO,
  UpdateClaimStatusPayload,
} from "../../../types/claims.types";
import { ClaimStatusAddRemarkConstants } from "../../../constants/claims.constants";
import { SelectOption } from "../../../types/common.types";
import { useState } from "react";
import { UpdateClaimStatus } from "../../../service/claims.service";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const ClaimStatusAddRemark = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  formValues: UpdateClaimStatusFormDTO;
  setFormValues: React.Dispatch<React.SetStateAction<UpdateClaimStatusFormDTO>>;
  statusDropdownOptions: SelectOption[];
  getClaimsData: () => void;
}) => {
  const { showSnackBar } = useSnackBar();
  const {
    formValues,
    setFormValues,
    statusDropdownOptions,
    setModalOpen,
    getClaimsData,
  } = props;
  const [addButtonDisabled, setAddButtonDisabled] = useState<boolean>(false);

  const handleClose = () => {
    setModalOpen(false);
    setFormValues({
      ...formValues,
      id: null,
      statusId: {
        value: null,
        error: false,
        errorMessage: ClaimStatusAddRemarkConstants.ERROR.STATUS,
      },
      remark: {
        value: "",
        error: false,
        errorMessage: ClaimStatusAddRemarkConstants.ERROR.REMARK,
      },
    });
  };

  const handleRemarkTextFieldChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setFormValues({
      ...formValues,
      remark: {
        ...formValues.remark,
        value,
        error: false,
      },
    });
  };

  const updateClaimStatus = (data: UpdateClaimStatusPayload) => {
    setAddButtonDisabled(true);
    UpdateClaimStatus(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getClaimsData();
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

    if (formValues.id && formValues.statusId.value) {
      updateClaimStatus({
        claimId: formValues.id!,
        statusId: formValues.statusId.value!,
        remark: formValues.remark.value,
        selectedReasonId: null,
      });
    }
  };

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h2">
          Add Remark
        </Typography>
        <Button
          className={style.crossBtn}
          data-testid="close-button"
          onClick={handleClose}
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
        data-testid="add-remark-form"
      >
        <Box className={style.formGroup}>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel className={style.inputLabel} htmlFor="status">
                New Status *
              </InputLabel>
              <Select
                disabled={true}
                labelId="status"
                id="status"
                name="newStatus"
                value={formValues.statusId.value}
                placeholder={ClaimStatusAddRemarkConstants.PLACEHOLDER.STATUS}
                className={style.selectInput}
                data-testid="add-remark-new-status-select"
                displayEmpty
              >
                {statusDropdownOptions.map((option: SelectOption) => {
                  return (
                    <MenuItem value={option.Id} key={option.Id}>
                      {option.Code}
                    </MenuItem>
                  );
                })}
              </Select>
            </div>
          </div>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel className={style.inputLabel} htmlFor="remarkInput">
                Remark
              </InputLabel>
              <TextField
                className={style.textInput}
                id="remarkInput"
                name="remark"
                type="text"
                value={formValues.remark.value}
                onChange={handleRemarkTextFieldChange}
                data-testid="remark-input"
                multiline
                rows={4}
                placeholder={ClaimStatusAddRemarkConstants.PLACEHOLDER.REMARK}
                error={formValues.remark.error}
              />
              {formValues.remark.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.remark.errorMessage}
                </FormHelperText>
              )}
            </div>
          </div>
        </Box>
        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={style.saveBtn}
          disabled={addButtonDisabled}
          data-testid="save-button"
        >
          Save
        </Button>
      </Box>
    </Box>
  );
};

export default ClaimStatusAddRemark;
