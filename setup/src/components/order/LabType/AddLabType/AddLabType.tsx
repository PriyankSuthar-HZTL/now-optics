import style from "./AddLabType.module.scss";
import React from "react";
import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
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
import { useForm } from "react-hook-form";
import { AddLabTypesProps } from "@/types/Permission.types";
import { FormDataLabTypeSetupDTO } from "@/types/order.types";
import {
  DefaultLabTypeSetupFormData,
  LabTypeSetupErrorConstants,
} from "@/constants/order.constants";
import { AddNewLabType, EditLabType } from "@/service/orderSetup.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddLabType = (props: AddLabTypesProps) => {
  const handleClose = () => {
    props.setModalOpen(false);
    props.setIsEditMode(false);
  };

  const { showSnackBar } = useSnackBar();

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<FormDataLabTypeSetupDTO>({
    defaultValues: props.isEditMode
      ? props.selectedLabTypeData
      : DefaultLabTypeSetupFormData,
    mode: "onChange",
  });

  const onSubmit = (data: FormDataLabTypeSetupDTO) => {
    if (!props.isEditMode) {
      AddNewLabType(data)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getLabTypeTableData();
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
      EditLabType(data)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getLabTypeTableData();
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

  const blockInvalidChar = (e: any) =>
    ["e", "E", "+", "-"].includes(e.key) && e.preventDefault();

  const isAlpha = (str: string) => /^(?! +$)[a-zA-Z ]+$/.test(str);

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props.isEditMode ? "Edit" : "Add"} Lab Type Setup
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
                  {...register("Code", {
                    required: true,
                    maxLength: 50,
                    validate: (value) => isAlpha(value),
                  })}
                  placeholder="Enter the code"
                  className={style.textInput}
                  disabled={props.isEditMode}
                  error={!!errors.Code}
                  fullWidth
                />
                {errors.Code && errors.Code.type === "required" && (
                  <FormHelperText className={style.error}>
                    {LabTypeSetupErrorConstants.ERROR.CODE}
                  </FormHelperText>
                )}
                {errors.Code && errors.Code.type === "maxLength" && (
                  <FormHelperText className={style.error}>
                    {LabTypeSetupErrorConstants.ERROR.CODE_MAX_LENGTH}
                  </FormHelperText>
                )}
                {errors.Code && errors.Code.type === "validate" && (
                  <FormHelperText className={style.error}>
                    {LabTypeSetupErrorConstants.ERROR.CODE_ALPHABET}
                  </FormHelperText>
                )}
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
                />
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="Ranking">
                  Ranking*
                </InputLabel>
                <TextField
                  variant="outlined"
                  type="number"
                  onKeyDown={blockInvalidChar}
                  {...register("Ranking", { required: true, maxLength: 9 })}
                  placeholder="Enter the ranking"
                  className={style.textInput}
                  error={!!errors.Ranking}
                  fullWidth
                />
                {errors.Ranking && errors.Ranking.type === "required" && (
                  <FormHelperText className={style.error}>
                    {LabTypeSetupErrorConstants.ERROR.RANKING}
                  </FormHelperText>
                )}
                {errors.Ranking && errors.Ranking.type === "maxLength" && (
                  <FormHelperText className={style.error}>
                    {LabTypeSetupErrorConstants.ERROR.RANKING_MAX_LENGTH}
                  </FormHelperText>
                )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="RxidelayInMinutes"
                >
                  RXI Delay In Minutes*
                </InputLabel>
                <TextField
                  variant="outlined"
                  type="number"
                  onKeyDown={blockInvalidChar}
                  {...register("RxidelayInMinutes", {
                    required: true,
                    maxLength: 9,
                  })}
                  placeholder="Enter the RXI delay in minutes"
                  className={style.textInput}
                  error={!!errors.RxidelayInMinutes}
                  fullWidth
                />

                {errors.RxidelayInMinutes &&
                  errors.RxidelayInMinutes.type === "required" && (
                    <FormHelperText className={style.error}>
                      {LabTypeSetupErrorConstants.ERROR.RX_DELAY_IN_MINUTES}
                    </FormHelperText>
                  )}
                {errors.RxidelayInMinutes &&
                  errors.RxidelayInMinutes.type === "maxLength" && (
                    <FormHelperText className={style.error}>
                      {
                        LabTypeSetupErrorConstants.ERROR
                          .RX_DELAY_IN_MINUTES_MAX_LENGTH
                      }
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="RemoteEdgeLimit"
                >
                  Remote Edge Limit
                </InputLabel>
                <TextField
                  variant="outlined"
                  type="number"
                  onKeyDown={blockInvalidChar}
                  {...register("RemoteEdgeLimit", {
                    maxLength: 9,
                  })}
                  placeholder="Enter the remote edge limit"
                  className={style.textInput}
                  error={!!errors.RemoteEdgeLimit}
                  fullWidth
                />
                {errors.RemoteEdgeLimit &&
                  errors.RemoteEdgeLimit.type === "maxLength" && (
                    <FormHelperText className={style.error}>
                      {
                        LabTypeSetupErrorConstants.ERROR
                          .REMOTE_EDGE_LIMIT_MAX_LENGTH
                      }
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
            <Grid item xs={6} md={6}>
              <Box>
                <FormControlLabel
                  className={style.checkBoxLabel}
                  control={
                    <Checkbox
                      className={style.checkBox}
                      data-testid="islocked-checkbox"
                      size="small"
                      {...register("IsSameDayServiceEnabled")}
                      defaultChecked={getValues("IsSameDayServiceEnabled")}
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Is Same Day Service Enabled
                    </span>
                  }
                />
              </Box>
            </Grid>
            <Grid item xs={6} md={6}>
              <Box>
                <FormControlLabel
                  className={style.checkBoxLabel}
                  control={
                    <Checkbox
                      className={style.checkBox}
                      data-testid="islocked-checkbox"
                      size="small"
                      {...register("IsStoreMappingEnabled")}
                      defaultChecked={getValues("IsStoreMappingEnabled")}
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Is Store Mapping Enabled
                    </span>
                  }
                />
              </Box>
            </Grid>
            <Grid item xs={6} md={6}>
              <Box>
                <FormControlLabel
                  className={style.checkBoxLabel}
                  control={
                    <Checkbox
                      className={style.checkBox}
                      data-testid="islocked-checkbox"
                      size="small"
                      {...register("CanTraceFrame")}
                      defaultChecked={getValues("CanTraceFrame")}
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Can Trace Frame
                    </span>
                  }
                />
              </Box>
            </Grid>
          </Grid>
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.updateBtn}`}
        >
          {props.isEditMode ? "UPDATE" : "ADD"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddLabType;
