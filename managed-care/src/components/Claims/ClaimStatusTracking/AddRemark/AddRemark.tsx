import { Button, InputLabel, TextField, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import style from "./AddRemark.module.scss";
import { ClaimStatusAddRemarkConstants } from "../../../../constants/claims.constants";
import { useState } from "react";
import { useSnackBar } from "../../../../contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "../../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../../host/src/constants/auth.constants";
import { AddClaimStatusTrackingRemarkPayload } from "../../../../types/claims.types";
import { AddClaimStatusTrackingRemark } from "../../../../service/claims.service";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddRemark = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  claimId: number;
  getClaimStatusTrackingGridData: (claimId: number) => void;
}) => {
  const { showSnackBar } = useSnackBar();
  const { setModalOpen, claimId, getClaimStatusTrackingGridData } = props;
  const [addButtonDisabled, setAddButtonDisabled] = useState<boolean>(false);
  const [formValues, setFormValues] = useState<{
    remark: {
      value: string;
      error: boolean;
      errorMessage: string;
    };
  }>({
    remark: {
      value: "",
      error: false,
      errorMessage: ClaimStatusAddRemarkConstants.ERROR.REMARK,
    },
  });

  const handleClose = () => {
    setModalOpen(false);
  };

  const handleRemarkTextFieldChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { value } = e.target;
    setFormValues({
      ...formValues,
      remark: {
        ...formValues.remark,
        value,
        error: false,
      },
    });
  };

  const addRemark = (data: AddClaimStatusTrackingRemarkPayload) => {
    setAddButtonDisabled(true);
    AddClaimStatusTrackingRemark(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getClaimStatusTrackingGridData(claimId!);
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

    if (claimId) {
      addRemark({
        claimId: claimId!,
        remark: formValues.remark.value,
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
            </div>
          </div>
        </Box>
        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.saveBtn}`}
          disabled={addButtonDisabled}
          data-testid="save-button"
        >
          Save
        </Button>
      </Box>
    </Box>
  );
};

export default AddRemark;
