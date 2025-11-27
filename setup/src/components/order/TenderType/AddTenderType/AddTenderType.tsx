import style from "./AddTenderType.module.scss";
import React, { useEffect, useState } from "react";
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
import { AddTenderTypesProps } from "@/types/Permission.types";
import { FormDataTenderTypeSetupDTO } from "@/types/order.types";
import {
  DefaultTenderTypeSetupFormData,
  TenderTypeSetupErrorConstants,
} from "@/constants/order.constants";
import {
  AddNewTenderType,
  EditTenderType,
  getTenderTypeById,
} from "@/service/orderSetup.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SelectOption } from "@/types/Store.types";
import { getAllMasterLookupByType } from "@root/host/src/service/common.service";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddTenderType = (props: AddTenderTypesProps) => {
  const [paymentCategorySelectOptions, setPaymentCategorySelectOptions] =
    useState<SelectOption[]>([]);
  const [selectedPaymentCategory, setSelectedPaymentCategory] = useState("");
  const [isClosingChecked, setisClosingChecked] = useState<boolean>(false);
  const [isOnlineAccepedChecked, setisOnlineAccepedChecked] =
    useState<boolean>(false);

  const handleInputChange = (event: any, type: string) => {
    switch (type) {
      case "PaymentCategoryId":
        const selectedValue = event.target.value;
        setSelectedPaymentCategory(selectedValue);
        break;
      case "isClosing":
        setisClosingChecked(event.target.checked);
        break;
      case "IsOnlineAccepted":
        setisOnlineAccepedChecked(event.target.checked);
        break;
    }
  };

  const handleClose = () => {
    props.setModalOpen(false);
    props.setIsEditMode(false);
  };

  const getPrefilledFieldData = async () => {
    const result = await Promise.all([
      getAllMasterLookupByType("PaymentCategory"),
    ]);
    setPaymentCategorySelectOptions(result[0].data.Result);
  };

  useEffect(() => {
    getPrefilledFieldData();
  }, []);

  const { showSnackBar } = useSnackBar();

  const {
    register,
    handleSubmit,
    formState: { errors },
    clearErrors,
  } = useForm<FormDataTenderTypeSetupDTO>({
    defaultValues: props.isEditMode
      ? async () => {
          const result = await Promise.all([
            getTenderTypeById(props.selectedTenderTypeData?.Id),
          ]);
          setSelectedPaymentCategory(result[0].data.Result.PaymentCategoryId);
          setisClosingChecked(!!result[0].data.Result.IsClosing);
          setisOnlineAccepedChecked(!!result[0].data.Result.IsOnlineAccepted);
          return result[0].data.Result;
        }
      : DefaultTenderTypeSetupFormData,
    mode: "onChange",
  });

  const onSubmit = (data: FormDataTenderTypeSetupDTO) => {
    if (!props.isEditMode) {
      AddNewTenderType(data)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getTenderTypeTableData();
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
      EditTenderType(data)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getTenderTypeTableData();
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

  const isAlpha = (str: string) => /^(?! +$)[a-zA-Z ]+$/.test(str);

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props.isEditMode ? "Edit" : "Add"} Tender Type Setup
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
                    maxLength: 4,
                    validate: (value) => isAlpha(value),
                  })}
                  placeholder="Enter the code"
                  className={style.textInput}
                  error={!!errors.Code}
                  fullWidth
                  disabled={props.isEditMode}
                />
                {errors.Code && errors.Code.type === "maxLength" && (
                  <FormHelperText className={style.error}>
                    {TenderTypeSetupErrorConstants.ERROR.CODE_MAX_LENGTH}
                  </FormHelperText>
                )}
                {errors.Code && errors.Code.type === "required" && (
                  <FormHelperText className={style.error}>
                    {TenderTypeSetupErrorConstants.ERROR.CODE}
                  </FormHelperText>
                )}
                {errors.Code && errors.Code.type === "validate" && (
                  <FormHelperText className={style.error}>
                    {TenderTypeSetupErrorConstants.ERROR.CODE_ALPHABET}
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
                    maxLength: 30,
                  })}
                  placeholder="Enter the description"
                  className={style.textInput}
                  error={!!errors.Description}
                  fullWidth
                />
                {errors.Description &&
                  errors.Description.type === "maxLength" && (
                    <FormHelperText className={style.error}>
                      {
                        TenderTypeSetupErrorConstants.ERROR
                          .DESCRIPTION_MAX_LENGTH
                      }
                    </FormHelperText>
                  )}
                {errors.Description &&
                  errors.Description.type === "required" && (
                    <FormHelperText className={style.error}>
                      {TenderTypeSetupErrorConstants.ERROR.DESCRIPTION}
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="PaymentCategoryId"
                >
                  Payment Category*
                </InputLabel>
                <Select
                  labelId="bIPaymentCategoryId"
                  id="bIPaymentCategoryId"
                  {...register("PaymentCategoryId", { required: true })}
                  className={`${style.selectInput} ${
                    props.isEditMode && style.disabledMenu
                  }`}
                  data-testid="payment-category-id"
                  displayEmpty
                  size="small"
                  fullWidth
                  disabled={props.isEditMode}
                  onChange={(e) => {
                    handleInputChange(e, "PaymentCategoryId");
                    clearErrors("PaymentCategoryId");
                  }}
                  value={selectedPaymentCategory}
                  error={!!errors.PaymentCategoryId}
                >
                  <MenuItem value="" disabled>
                    {" "}
                    <p className={style.disabledMenuItem}>
                      Select payment category
                    </p>{" "}
                  </MenuItem>
                  {paymentCategorySelectOptions.map((option: SelectOption) => {
                    return (
                      <MenuItem
                        value={option.Id}
                        key={option.Id}
                        className={style.menuItem}
                      >
                        {option.Description}
                      </MenuItem>
                    );
                  })}
                </Select>
                {errors.PaymentCategoryId &&
                  errors.PaymentCategoryId.type === "required" && (
                    <FormHelperText className={style.error}>
                      {TenderTypeSetupErrorConstants.ERROR.PAYMENT_CATEGORY}
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="D365reference"
                >
                  D365 Mapping*
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("D365reference", {
                    required: true,
                    maxLength: 100,
                  })}
                  placeholder="Enter the d365 mapping"
                  className={style.textInput}
                  error={!!errors.D365reference}
                  fullWidth
                />
                {errors.D365reference &&
                  errors.D365reference.type === "required" && (
                    <FormHelperText className={style.error}>
                      {TenderTypeSetupErrorConstants.ERROR.D365_MAPPING}
                    </FormHelperText>
                  )}
                {errors.D365reference &&
                  errors.D365reference.type === "maxLength" && (
                    <FormHelperText className={style.error}>
                      {
                        TenderTypeSetupErrorConstants.ERROR
                          .D365_MAPPING_MAX_LENGTH
                      }
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="Posreference">
                  Clover Mapping*
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("Posreference", {
                    required: true,
                    maxLength: 100,
                  })}
                  placeholder="Enter the clover mapping"
                  className={style.textInput}
                  error={!!errors.Posreference}
                  fullWidth
                />
                {errors.Posreference &&
                  errors.Posreference.type === "required" && (
                    <FormHelperText className={style.error}>
                      {TenderTypeSetupErrorConstants.ERROR.CLOVER_MAPPING}
                    </FormHelperText>
                  )}
                {errors.Posreference &&
                  errors.Posreference.type === "maxLength" && (
                    <FormHelperText className={style.error}>
                      {
                        TenderTypeSetupErrorConstants.ERROR
                          .CLOVER_MAPPING_MAX_LENGTH
                      }
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="OnLineReference"
                >
                  Brain Tree mapping*
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("OnLineReference", {
                    required: true,
                    maxLength: 100,
                  })}
                  placeholder="Enter the brain tree mapping"
                  className={style.textInput}
                  error={!!errors.OnLineReference}
                  fullWidth
                />
                {errors.OnLineReference &&
                  errors.OnLineReference.type === "required" && (
                    <FormHelperText className={style.error}>
                      {TenderTypeSetupErrorConstants.ERROR.BRAIN_TREE_MAPPING}
                    </FormHelperText>
                  )}
                {errors.OnLineReference &&
                  errors.OnLineReference.type === "maxLength" && (
                    <FormHelperText className={style.error}>
                      {
                        TenderTypeSetupErrorConstants.ERROR
                          .BRAIN_TREE_MAPPING_MAX_LENGTH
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
                      {...register("IsClosing")}
                      onChange={(e) => handleInputChange(e, "isClosing")}
                      checked={isClosingChecked}
                      disabled={props.isEditMode}
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>Is Closing</span>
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
                      {...register("IsOnlineAccepted")}
                      onChange={(e) => handleInputChange(e, "IsOnlineAccepted")}
                      checked={isOnlineAccepedChecked}
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Is Online Accepted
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

export default AddTenderType;
