import style from "./AddRefundReason.module.scss";
import React, { useState } from "react";
import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useForm } from "react-hook-form";
import { AddRefundReasonProps } from "@/types/Permission.types";
import { FormDataRefundReasonSetupDTO } from "@/types/order.types";
import {
  DefaultRefundReasonSetupFormData,
  RefundReasonErrorConstants,
} from "@/constants/order.constants";
import {
  AddNewRefundReason,
  EditRefundReason,
  getRefundReasonTypeById,
} from "@/service/orderSetup.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddRefundReason = (props: AddRefundReasonProps) => {
  const [freeTextAllowed, setFreeTextAllowed] = useState<boolean>(false);
  const [eligibleForPartialRefund, setEligibleForPartialRefund] =
    useState<boolean>(false);
  const [eligibleForFullRefund, setEligibleForFullRefund] =
    useState<boolean>(false);

  const { showSnackBar } = useSnackBar();

  const handleClose = () => {
    props.setModalOpen(false);
    props.setIsEditMode(false);
  };

  const handleInputChange = (event: any, type: string) => {
    switch (type) {
      case "IsFreeTextAllowed":
        setFreeTextAllowed(event.target.value === "Yes" ? true : false);
        break;
      case "EligibleForFullRefund":
        setEligibleForFullRefund(event.target.checked);
        break;
      case "EligibleForPartialRefund":
        setEligibleForPartialRefund(event.target.checked);
        break;
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    control,
    clearErrors,
  } = useForm<FormDataRefundReasonSetupDTO>({
    defaultValues: props.isEditMode
      ? async () => {
          const result = await getRefundReasonTypeById(
            props.selectedRefundReasonId
          );
          setFreeTextAllowed(result.data.Result.IsFreeTextAllowed);
          setEligibleForFullRefund(result.data.Result.EligibleForFullRefund);
          setEligibleForPartialRefund(
            result.data.Result.EligibleForPartialRefund
          );
          return {
            ...result.data.Result,
          };
        }
      : DefaultRefundReasonSetupFormData,
    mode: "onChange",
  });

  const onSubmit = (data: FormDataRefundReasonSetupDTO) => {
    const postData = {
      ...data,
      IsFreeTextAllowed: freeTextAllowed,
      PostOrderHourLimit: data.PostOrderHourLimit
        ? parseInt(data?.PostOrderHourLimit.toString())
        : null,
    };
    if (!props.isEditMode) {
      AddNewRefundReason(postData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getRefundReasonTableData();
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else {
      EditRefundReason(postData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getRefundReasonTableData();
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props.isEditMode ? "Edit" : "Add"} Refund Reason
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
          <Grid container>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="Code">
                  Code*
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("Code", { required: true, maxLength: 100 })}
                  placeholder="Enter the code"
                  className={style.textInput}
                  error={!!errors.Code}
                  disabled={props.isEditMode}
                  fullWidth
                />
                {errors.Code && errors.Code.type === "maxLength" && (
                  <FormHelperText className={style.error}>
                    {RefundReasonErrorConstants.ERROR.CODE_MAX_LENGTH}
                  </FormHelperText>
                )}
                {errors.Code && errors.Code.type === "required" && (
                  <FormHelperText className={style.error}>
                    {RefundReasonErrorConstants.ERROR.CODE}
                  </FormHelperText>
                )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="Description">
                  Description*
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("Description", {
                    required: true,
                    maxLength: 100,
                  })}
                  placeholder="Enter the description"
                  className={style.textInput}
                  error={!!errors.Description}
                  fullWidth
                />
                {errors.Description &&
                  errors.Description.type === "maxLength" && (
                    <FormHelperText className={style.error}>
                      {RefundReasonErrorConstants.ERROR.DESCRIPTION_MAX_LENGTH}
                    </FormHelperText>
                  )}
                {errors.Description &&
                  errors.Description.type === "required" && (
                    <FormHelperText className={style.error}>
                      {RefundReasonErrorConstants.ERROR.DESCRIPTION}
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="IsFreeTextAllowed"
                >
                  Is Free Text Allowed
                </InputLabel>
                <Select
                  labelId="IsFreeTextAllowed"
                  id="LIsFreeTextAllowed"
                  {...register("IsFreeTextAllowed")}
                  className={style.selectInput}
                  displayEmpty
                  size="small"
                  fullWidth
                  onChange={(e) => {
                    handleInputChange(e, "IsFreeTextAllowed");
                    clearErrors("IsFreeTextAllowed");
                  }}
                  value={freeTextAllowed ? "Yes" : "No"}
                  error={!!errors.IsFreeTextAllowed}
                >
                  <MenuItem
                    value={"Yes"}
                    key={"Yes"}
                    className={style.menuItem}
                  >
                    Yes
                  </MenuItem>
                  <MenuItem value={"No"} key={"No"} className={style.menuItem}>
                    No
                  </MenuItem>
                </Select>
                {errors.IsFreeTextAllowed &&
                  errors.IsFreeTextAllowed.type === "required" && (
                    <FormHelperText className={style.error}>
                      {RefundReasonErrorConstants.ERROR.IS_FREE_TEXT_ALLOWED}
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <InputLabel className={style.sectionHeading}>
                Refund Type
              </InputLabel>
              <Box>
                <FormControlLabel
                  className={style.checkBoxLabel}
                  control={
                    <Checkbox
                      className={style.checkBox}
                      data-testid="islocked-checkbox"
                      size="small"
                      {...register("EligibleForPartialRefund")}
                      onChange={(e) =>
                        handleInputChange(e, "EligibleForPartialRefund")
                      }
                      checked={eligibleForPartialRefund}
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Eligible For Partial Refund
                    </span>
                  }
                />
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <FormControlLabel
                  className={style.checkBoxLabel}
                  control={
                    <Checkbox
                      className={style.checkBox}
                      data-testid="islocked-checkbox"
                      size="small"
                      {...register("EligibleForFullRefund")}
                      onChange={(e) =>
                        handleInputChange(e, "EligibleForFullRefund")
                      }
                      checked={eligibleForFullRefund}
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Eligible For Full Refund
                    </span>
                  }
                />
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="PostOrderHourLimit"
                >
                  Post Order Hour Limit
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("PostOrderHourLimit")}
                  placeholder="Enter the Post Order Hour Limit"
                  className={style.textInput}
                  error={!!errors.PostOrderHourLimit}
                  fullWidth
                  inputProps={{
                    pattern: "[0-9]*",
                  }}
                  onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                    e.target.value = e.target.value.replace(/\D/g, "");
                  }}
                />
                {errors.PostOrderHourLimit &&
                  errors.PostOrderHourLimit.type === "required" && (
                    <FormHelperText className={style.error}>
                      {RefundReasonErrorConstants.ERROR.POST_ORDER_HOUR_LIMIT}
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
          </Grid>
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`${style.updateBtn} rightAlignedActionBtn`}
        >
          {props.isEditMode ? "UPDATE" : "ADD"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddRefundReason;
