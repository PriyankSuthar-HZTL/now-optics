import style from "./EditProductType.module.scss";
import React from "react";
import {
  AlertColor,
  Box,
  Button,
  FormHelperText,
  Grid,
  InputLabel,
  TextField,
  Typography,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { Controller, useForm } from "react-hook-form";
import { EditProductTypeProps } from "@/types/Permission.types";
import { FormDataProductTypeSetupDTO } from "@/types/order.types";
import {
  DefaultTenderTypeSetupFormData,
  ProductTypeErrorConstants,
} from "@/constants/order.constants";
import { EditProductTypeData } from "@/service/orderSetup.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const EditProductType = (props: EditProductTypeProps) => {
  const handleClose = () => {
    props.setModalOpen(false);
    props.setIsEditMode(false);
  };

  const { showSnackBar } = useSnackBar();

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm<FormDataProductTypeSetupDTO>({
    defaultValues: props.isEditMode
      ? props.selectedProductTypeData
      : DefaultTenderTypeSetupFormData,
    mode: "onChange",
  });

  const onSubmit = (data: FormDataProductTypeSetupDTO) => {
    EditProductTypeData(data)
      .then((res: any) => {
        showSnackBar(
          res?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        props.setModalOpen(false);
        props.getProductTypeTableData();
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const validateDefaultPromiseDays = (value: any) => {
    if (Number(value) > 50) {
      return "Default promise days cannot be greater then 50.";
    } else if (Number(value) < 0) {
      return "Default promise days cannot be less 0.";
    }
    return true;
  };

  const blockInvalidChar = (e: any) =>
    ["e", "E", "+", "-"].includes(e.key) && e.preventDefault();

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          Edit Product Type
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
                  Code
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("Code")}
                  placeholder="Enter the code"
                  className={style.textInput}
                  error={!!errors.Code}
                  fullWidth
                  disabled={props.isEditMode}
                />
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="Description">
                  Description
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("Description")}
                  placeholder="Enter the description"
                  className={style.textInput}
                  error={!!errors.Description}
                  fullWidth
                  disabled={props.isEditMode}
                />
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="PaymentLimitPercentAboveCost"
                >
                  Payment Limit Percent Above Cost
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("PaymentLimitPercentAboveCost")}
                  placeholder="Enter the payment limit percent above cost"
                  className={style.textInput}
                  error={!!errors.PaymentLimitPercentAboveCost}
                  fullWidth
                  disabled={props.isEditMode}
                />
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="PaymentLimitPercentOfPrice"
                >
                  Payment Limit Percent Of Price
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("PaymentLimitPercentOfPrice")}
                  placeholder="Enter the payment limit percent of price"
                  className={style.textInput}
                  error={!!errors.PaymentLimitPercentOfPrice}
                  fullWidth
                  disabled={props.isEditMode}
                />
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="DefaultPromiseDays"
                >
                  Default Promise Days*
                </InputLabel>
                <Controller
                  name="DefaultPromiseDays"
                  control={control}
                  rules={{
                    required: true,
                    validate: validateDefaultPromiseDays,
                  }}
                  render={({ field }) => (
                    <TextField
                      variant="outlined"
                      type="number"
                      onKeyDown={blockInvalidChar}
                      {...field}
                      className={style.textInput}
                      placeholder="Enter the default promise days"
                      fullWidth
                      error={!!errors.DefaultPromiseDays}
                      helperText={errors.DefaultPromiseDays?.message}
                    />
                  )}
                />
                {errors.DefaultPromiseDays &&
                  errors.DefaultPromiseDays.type === "required" && (
                    <FormHelperText className={style.error}>
                      {ProductTypeErrorConstants.ERROR.DEFAULT_PROMISE_DAYS}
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
          UPDATE
        </Button>
      </Box>
    </Box>
  );
};

export default EditProductType;
