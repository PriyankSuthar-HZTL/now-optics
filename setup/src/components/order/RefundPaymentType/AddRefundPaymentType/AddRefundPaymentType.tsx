import style from "./AddRefundPaymentType.module.scss";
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
  Typography,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { Controller, useForm } from "react-hook-form";
import { AddRefundPaymentTypesProps } from "@/types/Permission.types";
import { FormDataRefundPaymentTypeSetupDTO } from "@/types/order.types";
import {
  DefaultRefundPaymentTypeSetupFormData,
  RefundPaymentTypeSetupErrorConstants,
} from "@/constants/order.constants";
import {
  AddNewRefundPaymentType,
  EditRefundPaymentType,
  GetCompanyCategoriesDropdown,
  GetRefundTypeDropdown,
  GetpaymentTypeDropdown,
  getRefundPaymentTypeById,
} from "@/service/orderSetup.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SelectOption } from "@/types/Store.types";
import MultiSelect from "@/components/common/multiselect/MultiSelect";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddRefundPaymentType = (props: AddRefundPaymentTypesProps) => {
  const [refundTypeSelectOptions, setRefundTypeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [paymentTypeSelectOptions, setPaymentTypeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [companyCategorySelectOptions, setCompanyCategorySelectOptions] =
    useState<SelectOption[]>([]);

  const [selectedRefundType, setSelectedRefundType] = useState("");
  const [selectedPaymentType, setSelectedPaymentType] = useState("");
  const [selectedCompanyCategory, setSelectedCompanyCategory] = useState<
    SelectOption[]
  >([]);
  const [isRequiresOverrideChecked, setisRequiresOverrideChecked] =
    useState<boolean>(false);
  const [isIsValidForTerminalChecked, setisIsValidForTerminalChecked] =
    useState<boolean>(false);
  const [isValidOnlyForSameDayChecked, setIsValidOnlyForSameDayChecked] =
    useState<boolean>(false);
  const { showSnackBar } = useSnackBar();

  const handleInputChange = (event: any, type: string) => {
    switch (type) {
      case "RefundTypeId":
        setSelectedRefundType(event.target.value);
        break;
      case "PaymentTypeId":
        setSelectedPaymentType(event.target.value);
        break;
      case "RequiresOverride":
        setisRequiresOverrideChecked(event.target.checked);
        break;
      case "IsValidForTerminal":
        setisIsValidForTerminalChecked(event.target.checked);
        break;
      case "IsValidOnlyForSameDay":
        setIsValidOnlyForSameDayChecked(event.target.checked);
        break;
    }
  };

  const handleClose = () => {
    props.setModalOpen(false);
    props.setIsEditMode(false);
  };

  const getPrefilledFieldData = async () => {
    const result = await Promise.all([
      GetRefundTypeDropdown(),
      GetpaymentTypeDropdown(),
      GetCompanyCategoriesDropdown(),
    ]);
    setRefundTypeSelectOptions(result[0].data.Result);
    setPaymentTypeSelectOptions(result[1].data.Result);
    setCompanyCategorySelectOptions(result[2].data.Result);
  };

  useEffect(() => {
    getPrefilledFieldData();
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    control,
    clearErrors,
  } = useForm<FormDataRefundPaymentTypeSetupDTO>({
    defaultValues: props.isEditMode
      ? async () => {
          const result = await Promise.all([
            getRefundPaymentTypeById(props.selectedRefundPaymentTypeData?.Id),
            GetCompanyCategoriesDropdown(),
          ]);
          setSelectedRefundType(result[0].data.Result.RefundTypeId);
          setSelectedPaymentType(result[0].data.Result.PaymentTypeId);
          setisRequiresOverrideChecked(
            !!result[0].data.Result.RequiresOverride
          );
          setisIsValidForTerminalChecked(
            !!result[0].data.Result.IsValidForTerminal
          );
          setIsValidOnlyForSameDayChecked(
            !!result[0].data.Result.IsValidOnlyForSameDay
          );
          const SelectedCompanyCategoryData = result[1].data.Result.filter(
            (obj: any) =>
              result[0].data.Result.CompanyCategoryMappings.includes(obj.Id)
          );
          setSelectedCompanyCategory(SelectedCompanyCategoryData);
          return {
            ...result[0].data.Result,
            CompanyCategories: SelectedCompanyCategoryData,
          };
        }
      : DefaultRefundPaymentTypeSetupFormData,
    mode: "onChange",
  });

  const onSubmit = (data: FormDataRefundPaymentTypeSetupDTO) => {
    const postData = {
      Id: data.Id,
      IsValidForTerminal: data.IsValidForTerminal,
      IsValidOnlyForSameDay: data.IsValidOnlyForSameDay,
      PaymentTypeId: data.PaymentTypeId,
      RefundTypeId: data.RefundTypeId,
      RequiresOverride: data.RequiresOverride,
      CompanyCategoryMappings: selectedCompanyCategory.map((obj) => obj.Id),
    };
    if (!props.isEditMode) {
      AddNewRefundPaymentType(postData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getRefundPaymentTypeTableData();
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
      EditRefundPaymentType(postData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getRefundPaymentTypeTableData();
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
          {props.isEditMode ? "Edit" : "Add"} Refund Payment Type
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
                <InputLabel className={style.inputLabel} htmlFor="RefundTypeId">
                  Refund Type*
                </InputLabel>
                <Select
                  labelId="bIRefundTypeId"
                  id="bIRefundTypeId"
                  {...register("RefundTypeId", { required: true })}
                  className={`${style.selectInput} ${
                    props.isEditMode && style.disabledMenu
                  }`}
                  data-testid="payment-category-id"
                  displayEmpty
                  size="small"
                  fullWidth
                  onChange={(e) => {
                    handleInputChange(e, "RefundTypeId");
                    clearErrors("RefundTypeId");
                  }}
                  value={selectedRefundType}
                  error={!!errors.RefundTypeId}
                  disabled={props.isEditMode}
                >
                  <MenuItem value="" disabled>
                    {" "}
                    <p className={style.disabledMenuItem}>
                      Select refund type
                    </p>{" "}
                  </MenuItem>
                  {refundTypeSelectOptions.map((option: SelectOption) => {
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
                {errors.RefundTypeId &&
                  errors.RefundTypeId.type === "required" && (
                    <FormHelperText className={style.error}>
                      {RefundPaymentTypeSetupErrorConstants.ERROR.REFUND_TYPE}
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="PaymentTypeId"
                >
                  Payment Type*
                </InputLabel>
                <Select
                  labelId="bIPaymentTypeId"
                  id="bIPaymentTypeId"
                  {...register("PaymentTypeId", { required: true })}
                  className={`${style.selectInput} ${
                    props.isEditMode && style.disabledMenu
                  }`}
                  data-testid="payment-category-id"
                  displayEmpty
                  size="small"
                  fullWidth
                  onChange={(e) => {
                    handleInputChange(e, "PaymentTypeId");
                    clearErrors("PaymentTypeId");
                  }}
                  value={selectedPaymentType}
                  error={!!errors.PaymentTypeId}
                  disabled={props.isEditMode}
                >
                  <MenuItem value="" disabled>
                    {" "}
                    <p className={style.disabledMenuItem}>
                      Select payment type
                    </p>{" "}
                  </MenuItem>
                  {paymentTypeSelectOptions.map((option: SelectOption) => {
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
                {errors.PaymentTypeId &&
                  errors.PaymentTypeId.type === "required" && (
                    <FormHelperText className={style.error}>
                      {RefundPaymentTypeSetupErrorConstants.ERROR.PAYMENT_TYPE}
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12} className={style.multiselectContainer}>
              <Box>
                <Controller
                  {...register("CompanyCategoryMappings")}
                  control={control}
                  rules={{
                    required: true,
                  }}
                  render={({ field, fieldState }) => (
                    <MultiSelect
                      label={
                        <InputLabel
                          className={style.inputLabel}
                          htmlFor="CompanyCategoryMappings"
                        >
                          Company Categories*
                        </InputLabel>
                      }
                      placeHolderText={"Select company categories"}
                      changeHandler={(newValue: any) => {
                        setSelectedCompanyCategory(newValue);
                        clearErrors("CompanyCategoryMappings");
                        setValue("CompanyCategoryMappings", newValue);
                      }}
                      list={companyCategorySelectOptions}
                      keyName="CompanyCategoryMappings"
                      value={selectedCompanyCategory}
                      err={{
                        error: fieldState.error ? true : false,
                        errorMessage:
                          RefundPaymentTypeSetupErrorConstants.ERROR
                            .COMPANY_CATEGORIES,
                      }}
                    />
                  )}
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
                      {...register("RequiresOverride")}
                      onChange={(e) => handleInputChange(e, "RequiresOverride")}
                      checked={isRequiresOverrideChecked}
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Requires Override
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
                      {...register("IsValidForTerminal")}
                      onChange={(e) =>
                        handleInputChange(e, "IsValidForTerminal")
                      }
                      checked={isIsValidForTerminalChecked}
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Is Valid for Terminal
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
                      {...register("IsValidOnlyForSameDay")}
                      onChange={(e) =>
                        handleInputChange(e, "IsValidOnlyForSameDay")
                      }
                      checked={isValidOnlyForSameDayChecked}
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Is Valid for Same Day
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

export default AddRefundPaymentType;
