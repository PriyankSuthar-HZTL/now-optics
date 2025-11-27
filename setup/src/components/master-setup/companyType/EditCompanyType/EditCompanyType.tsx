import style from "./EditCompanyType.module.scss";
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
  TextField,
  Typography,
} from "@mui/material";
import { isNumeric } from "@root/host/src/constants/common.constants";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useForm } from "react-hook-form";
import { AddCompanyTypeProps } from "@/types/Permission.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { FormDataCompanyTypeDTO } from "@/types/masterSetup.types";
import {
  EditCompanyType,
  getCompanyTypeById,
} from "@/service/masterSetup.service";
import { MASTER_SETUP_ERROR_MESSAGE } from "@/constants/master-setup.constant";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddCompanyType = (props: AddCompanyTypeProps) => {
  const [CanTraceFrameChecked, setCanTraceFrameChecked] =
    useState<boolean>(false);
  const [CanAcceptJobChecked, setCanAcceptJobChecked] =
    useState<boolean>(false);
  const [CanOnlyAcceptFinishLensChecked, setCanOnlyAcceptFinishLensChecked] =
    useState<boolean>(false);
  const [
    CanAcceptNonFinishLensWithArcChecked,
    setCanAcceptNonFinishLensWithArcChecked,
  ] = useState<boolean>(false);
  const handleClose = () => {
    props.setModalOpen(false);
  };

  const { showSnackBar } = useSnackBar();

  const handleInputChange = (event: any, type: string) => {
    switch (type) {
      case "CanTraceFrame":
        setCanTraceFrameChecked(event.target.checked);
        break;
      case "CanAcceptJob":
        setCanAcceptJobChecked(event.target.checked);
        break;
      case "CanOnlyAcceptFinishLens":
        setCanOnlyAcceptFinishLensChecked(event.target.checked);
        break;
      case "CanAcceptNonFinishLensWithArc":
        setCanAcceptNonFinishLensWithArcChecked(event.target.checked);
        break;
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<FormDataCompanyTypeDTO>({
    defaultValues: async () => {
      const result = await Promise.all([
        getCompanyTypeById(props.selectedCompanyTypeId),
      ]);
      setCanTraceFrameChecked(!!result[0].data.Result.CanTraceFrame);
      setCanAcceptJobChecked(!!result[0].data.Result.CanAcceptJob);
      setCanOnlyAcceptFinishLensChecked(
        !!result[0].data.Result.CanOnlyAcceptFinishLens
      );
      setCanAcceptNonFinishLensWithArcChecked(
        !!result[0].data.Result.CanAcceptNonFinishLensWithArc
      );
      return result[0].data.Result;
    },
    mode: "onChange",
  });

  const onSubmit = (data: FormDataCompanyTypeDTO) => {
    EditCompanyType(data)
      .then((res: any) => {
        showSnackBar(
          res?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        props.setModalOpen(false);
        props.getCompanyTypeTableData();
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

  const blockInvalidChar = (e: any) =>
    ["e", "E", "+", "-"].includes(e.key) && e.preventDefault();

  const isAlpha = (str: string) => /^(?! +$)[a-zA-Z ]+$/.test(str);
  const isNumber = (val: number) => isNumeric.test(val.toString());

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          Edit Company Type Setup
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
                <InputLabel className={style.inputLabel} htmlFor="Description">
                  Description*
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("Description", {
                    required: true,
                    maxLength: 50,
                  })}
                  placeholder="Enter the description"
                  className={style.textInput}
                  error={!!errors.Description}
                  fullWidth
                />
                {errors.Description &&
                  errors.Description.type === "required" && (
                    <FormHelperText className={style.error}>
                      {MASTER_SETUP_ERROR_MESSAGE.COMPANY_TYPE_DESCRIPTION}
                    </FormHelperText>
                  )}
                {errors.Description &&
                  errors.Description.type === "maxLength" && (
                    <FormHelperText className={style.error}>
                      {
                        MASTER_SETUP_ERROR_MESSAGE.COMPANY_TYPE_DESCRIPTION_MAX_LENGTH
                      }
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="Code">
                  Code*
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("Code", {
                    required: true,
                    maxLength: 4,
                    validate: (value) => isAlpha(value),
                  })}
                  placeholder="Enter the code"
                  className={style.textInput}
                  disabled={true}
                  error={!!errors.Code}
                  fullWidth
                />
                {errors.Code && errors.Code.type === "required" && (
                  <FormHelperText className={style.error}>
                    {MASTER_SETUP_ERROR_MESSAGE.COMPANY_TYPE_CODE}
                  </FormHelperText>
                )}
                {errors.Code && errors.Code.type === "maxLength" && (
                  <FormHelperText className={style.error}>
                    {MASTER_SETUP_ERROR_MESSAGE.COMPANY_TYPE_CODE_MAX_LENGTH}
                  </FormHelperText>
                )}
                {errors.Code && errors.Code.type === "validate" && (
                  <FormHelperText className={style.error}>
                    {MASTER_SETUP_ERROR_MESSAGE.COMPANY_TYPE_VALIDATE}
                  </FormHelperText>
                )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="StatusHotLineReceipt"
                >
                  Status Hot Line Receipt
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("StatusHotLineReceipt", {
                    maxLength: 12,
                  })}
                  placeholder="Enter the status hot line receipt"
                  className={style.textInput}
                  error={!!errors.StatusHotLineReceipt}
                  fullWidth
                />
              </Box>
              {errors.StatusHotLineReceipt &&
                errors.StatusHotLineReceipt.type === "maxLength" && (
                  <FormHelperText className={style.error}>
                    {
                      MASTER_SETUP_ERROR_MESSAGE.COMPANY_TYPE_STATUS_HOT_LINE_RECEIPT
                    }
                  </FormHelperText>
                )}
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="RemoteEdgeLimit"
                >
                  Remote Edge Limit*
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("RemoteEdgeLimit", {
                    required: true,
                    validate: (value) => isNumber(value),
                    max: MASTER_SETUP_ERROR_MESSAGE.COMPANY_TYPE_MAX_REMOTE_EDGE_LIMIT,
                  })}
                  placeholder="Enter the remote edge limit"
                  className={style.textInput}
                  error={!!errors.RemoteEdgeLimit}
                  fullWidth
                />
              </Box>
              {errors.RemoteEdgeLimit &&
                errors.RemoteEdgeLimit.type === "required" && (
                  <FormHelperText className={style.error}>
                    {MASTER_SETUP_ERROR_MESSAGE.COMPANY_TYPE_REMOTE_EdGE_LIMIT}
                  </FormHelperText>
                )}
              {errors.RemoteEdgeLimit &&
                errors.RemoteEdgeLimit.type === "validate" && (
                  <FormHelperText className={style.error}>
                    {
                      MASTER_SETUP_ERROR_MESSAGE.COMPANY_TYPE_NUMBERIC_DATA_TYPE_VALIDATE
                    }
                  </FormHelperText>
                )}
              {errors.RemoteEdgeLimit &&
                errors.RemoteEdgeLimit.type === "max" && (
                  <FormHelperText className={style.error}>
                    {
                      MASTER_SETUP_ERROR_MESSAGE.COMPANY_TYPE_MAX_REMOTE_EDGE_LIMIT_VALIDATE
                    }
                  </FormHelperText>
                )}
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="MaximumPartialRefundPercentage"
                >
                  Maximum Partial Refund Percentage
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("MaximumPartialRefundPercentage", {
                    max: MASTER_SETUP_ERROR_MESSAGE.COMPANY_TYPE_MAX_PARTIAL_REFUND_PERCENTAGE_MAX_VALUE,
                    validate: (value) => {
                      if (value) {
                        return isNumber(value);
                      }
                      return true;
                    },
                  })}
                  placeholder="Enter the maximum partial refund percentage"
                  className={style.textInput}
                  error={!!errors.MaximumPartialRefundPercentage}
                  fullWidth
                />
              </Box>

              {errors.MaximumPartialRefundPercentage &&
                errors.MaximumPartialRefundPercentage.type === "max" && (
                  <FormHelperText className={style.error}>
                    {
                      MASTER_SETUP_ERROR_MESSAGE.COMPANY_TYPE_MAX_PARTIAL_REFUND_PERCENTAGE_VALIDATE
                    }
                  </FormHelperText>
                )}

              {errors.MaximumPartialRefundPercentage &&
                errors.MaximumPartialRefundPercentage.type === "validate" && (
                  <FormHelperText className={style.error}>
                    {
                      MASTER_SETUP_ERROR_MESSAGE.COMPANY_TYPE_NUMBERIC_DATA_TYPE_VALIDATE
                    }
                  </FormHelperText>
                )}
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
                      {...register("CanTraceFrame")}
                      onChange={(e) => handleInputChange(e, "CanTraceFrame")}
                      checked={CanTraceFrameChecked}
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
            <Grid item xs={12} md={12}>
              <Box>
                <FormControlLabel
                  className={style.checkBoxLabel}
                  control={
                    <Checkbox
                      className={style.checkBox}
                      data-testid="islocked-checkbox"
                      size="small"
                      {...register("CanAcceptJob")}
                      onChange={(e) => handleInputChange(e, "CanAcceptJob")}
                      checked={CanAcceptJobChecked}
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Can Accept Job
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
                      {...register("CanOnlyAcceptFinishLens")}
                      onChange={(e) =>
                        handleInputChange(e, "CanOnlyAcceptFinishLens")
                      }
                      checked={CanOnlyAcceptFinishLensChecked}
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Can Only Accept Finish Lens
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
                      {...register("CanAcceptNonFinishLensWithArc")}
                      onChange={(e) =>
                        handleInputChange(e, "CanAcceptNonFinishLensWithArc")
                      }
                      checked={CanAcceptNonFinishLensWithArcChecked}
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Can Accept Non Finish Lens With Arc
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
          UPDATE
        </Button>
      </Box>
    </Box>
  );
};

export default AddCompanyType;
