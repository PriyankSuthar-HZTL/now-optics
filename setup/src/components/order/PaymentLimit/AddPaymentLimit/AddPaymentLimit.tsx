import style from "./AddPaymentLimit.module.scss";
import React, { useEffect, useState } from "react";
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
import { AddPaymentLimitProps } from "@/types/Permission.types";
import { FormDataPaymentLimitDTO } from "@/types/order.types";
import {
  DefaultPaymentLimitFormData,
  PaymentLimitErrorConstants,
} from "@/constants/order.constants";
import {
  AddNewPaymentLimit,
  EditPaymentLimit,
  GetCompanyCategoriesDropdown,
  getPaymentLimitById,
} from "@/service/orderSetup.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SelectOption } from "@/types/Store.types";
import MultiSelect from "@/components/common/multiselect/MultiSelect";
import { GetStoreList } from "@/service/scheduler.service";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddPaymentLimit = (props: AddPaymentLimitProps) => {
  const [companyCategorySelectOptions, setCompanyCategorySelectOptions] =
    useState<SelectOption[]>([]);
  const [selectedCompanyCategory, setSelectedCompanyCategory] = useState([]);

  const [storevalueText, setStoreValueText] = useState("");
  const [stores, setStores] = useState<SelectOption[]>([]);
  const [selectStore, setSelectStore] = useState<SelectOption[]>([]);

  const updateStores = () => {
    GetStoreList(storevalueText)
      .then((resp) => {
        setStores(resp.data.Result);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (storevalueText && storevalueText.length >= 3) {
        updateStores();
      }
    }, 1000);
    return () => {
      clearTimeout(timer);
    };
  }, [storevalueText]);

  const handleClose = () => {
    props.setModalOpen(false);
    props.setIsEditMode(false);
  };

  const getPrefilledFieldData = async () => {
    const result = await Promise.all([GetCompanyCategoriesDropdown()]);
    setCompanyCategorySelectOptions(result[0].data.Result);
  };

  useEffect(() => {
    getPrefilledFieldData();
  }, []);

  const { showSnackBar } = useSnackBar();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    setValue,
    clearErrors,
    control,
  } = useForm<FormDataPaymentLimitDTO>({
    defaultValues: props.isEditMode
      ? async () => {
          const result = await Promise.all([
            getPaymentLimitById(props.selectedPaymentLimitId),
          ]);
          setSelectedCompanyCategory(result[0].data.Result.CompanyCategories);
          setSelectStore(result[0].data.Result.Stores);
          return result[0].data.Result;
        }
      : DefaultPaymentLimitFormData,
    mode: "onChange",
  });

  const onSubmit = (data: FormDataPaymentLimitDTO) => {
    const postData = {
      ...data,
      CompanyCategoryIds: selectedCompanyCategory.map(
        (company: any) => company.Id
      ),
      StoreIds: selectStore.map((store: any) => store.Id),
    };
    if (!props.isEditMode) {
      if (!data.CompanyCategoryIds && !data.StoreIds) {
        setError("CompanyCategoryIds", {
          type: "manual",
        });
        setError("StoreIds", {
          type: "manual",
        });
        return;
      } else if (
        Array.isArray(data.CompanyCategoryIds) &&
        data.CompanyCategoryIds.length === 0 &&
        Array.isArray(data.StoreIds) &&
        data.StoreIds.length === 0
      ) {
        setError("CompanyCategoryIds", {
          type: "manual",
        });
        setError("StoreIds", {
          type: "manual",
        });
        return;
      } else if (
        Array.isArray(data.CompanyCategoryIds) &&
        data.CompanyCategoryIds.length === 0 &&
        !data.StoreIds
      ) {
        setError("CompanyCategoryIds", {
          type: "manual",
        });
        setError("StoreIds", {
          type: "manual",
        });
        return;
      } else if (
        Array.isArray(data.StoreIds) &&
        data.StoreIds.length === 0 &&
        !data.CompanyCategoryIds
      ) {
        setError("CompanyCategoryIds", {
          type: "manual",
        });
        setError("StoreIds", {
          type: "manual",
        });
        return;
      }
      AddNewPaymentLimit(postData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getPaymentLimitsTableData();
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
      EditPaymentLimit(postData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getPaymentLimitsTableData();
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

  const validatePercentage = (value: any) => {
    if (Number(value) > 100) {
      return "Percentage value cannot be greater then 100.";
    }
    return true;
  };

  return (
    <Box className={style.appointmentStatusModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props.isEditMode ? "Edit" : "Add"} Payment Limit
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
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="Name">
                  Name*
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("Name", { required: true })}
                  placeholder="Enter the name"
                  className={style.textInput}
                  error={!!errors.Name}
                  fullWidth
                />
                {errors.Name && errors.Name.type === "required" && (
                  <FormHelperText className={style.error}>
                    {PaymentLimitErrorConstants.ERROR.NAME}
                  </FormHelperText>
                )}
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="MaximumNumberOfPayment"
                >
                  Max No. of Payments*
                </InputLabel>
                <TextField
                  variant="outlined"
                  type="number"
                  {...register("MaximumNumberOfPayment", {
                    required: true,
                  })}
                  placeholder="Enter the maximum number of payment"
                  onKeyDown={blockInvalidChar}
                  className={style.textInput}
                  error={!!errors.MaximumNumberOfPayment}
                  fullWidth
                />
                {errors.MaximumNumberOfPayment &&
                  errors.MaximumNumberOfPayment.type === "required" && (
                    <FormHelperText className={style.error}>
                      {PaymentLimitErrorConstants.ERROR.MAX_NO_OF_PAYMENT}
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
          </Grid>
        </Box>
        <Box className={style.formGroup}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={12} xl={5.9} className={style.outerBoundary}>
              <Typography component="h4">Percent of Cost</Typography>
              <Grid container spacing={1}>
                <Grid item xs={4} md={4}>
                  <Box>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="PercentOfCostNewOrder"
                    >
                      New Order*
                    </InputLabel>
                    <TextField
                      variant="outlined"
                      type="number"
                      {...register("PercentOfCostNewOrder", {
                        required: true,
                        validate: validatePercentage,
                      })}
                      placeholder="Enter the new order"
                      className={style.textInput}
                      error={!!errors.PercentOfCostNewOrder}
                      helperText={errors.PercentOfCostNewOrder?.message}
                      onKeyDown={blockInvalidChar}
                      fullWidth
                    />
                    {errors.PercentOfCostNewOrder &&
                      errors.PercentOfCostNewOrder.type === "required" && (
                        <FormHelperText className={style.error}>
                          {
                            PaymentLimitErrorConstants.ERROR
                              .PERCENT_OF_COST_NEW_ORDER
                          }
                        </FormHelperText>
                      )}
                  </Box>
                </Grid>
                <Grid item xs={4} md={4}>
                  <Box>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="PercentOfCostRemakeExchangeOrder"
                    >
                      Remake/ Exchange Order*
                    </InputLabel>
                    <TextField
                      variant="outlined"
                      type="number"
                      {...register("PercentOfCostRemakeExchangeOrder", {
                        required: true,
                        validate: validatePercentage,
                      })}
                      placeholder="Enter the remake order"
                      className={style.textInput}
                      error={!!errors.PercentOfCostRemakeExchangeOrder}
                      helperText={
                        errors.PercentOfCostRemakeExchangeOrder?.message
                      }
                      onKeyDown={blockInvalidChar}
                      fullWidth
                    />
                    {errors.PercentOfCostRemakeExchangeOrder &&
                      errors.PercentOfCostRemakeExchangeOrder.type ===
                        "required" && (
                        <FormHelperText className={style.error}>
                          {
                            PaymentLimitErrorConstants.ERROR
                              .PERCENT_OF_COST_REMAKE_EXCHANGE_ORDER
                          }
                        </FormHelperText>
                      )}
                  </Box>
                </Grid>
                <Grid item xs={4} md={4}>
                  <Box>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="PercentOfCostWarrantyOrder"
                    >
                      Warranty Order*
                    </InputLabel>
                    <TextField
                      variant="outlined"
                      type="number"
                      {...register("PercentOfCostWarrantyOrder", {
                        required: true,
                        validate: validatePercentage,
                      })}
                      placeholder="Enter the warranty order"
                      className={style.textInput}
                      error={!!errors.PercentOfCostWarrantyOrder}
                      helperText={errors.PercentOfCostWarrantyOrder?.message}
                      onKeyDown={blockInvalidChar}
                      fullWidth
                    />
                    {errors.PercentOfCostWarrantyOrder &&
                      errors.PercentOfCostWarrantyOrder.type === "required" && (
                        <FormHelperText className={style.error}>
                          {
                            PaymentLimitErrorConstants.ERROR
                              .PERCENT_OF_COST_WARRANTY_ORDER
                          }
                        </FormHelperText>
                      )}
                  </Box>
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} md={12} xl={5.9} className={style.outerBoundary}>
              <Typography component="h4">Percent of Price</Typography>
              <Grid container spacing={1}>
                <Grid item xs={4} md={4}>
                  <Box>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="PercentOfPriceNewOrder"
                    >
                      New Order*
                    </InputLabel>
                    <TextField
                      variant="outlined"
                      type="number"
                      {...register("PercentOfPriceNewOrder", {
                        required: true,
                        validate: validatePercentage,
                      })}
                      placeholder="Enter the new order"
                      className={style.textInput}
                      error={!!errors.PercentOfPriceNewOrder}
                      helperText={errors.PercentOfPriceNewOrder?.message}
                      onKeyDown={blockInvalidChar}
                      fullWidth
                    />
                    {errors.PercentOfPriceNewOrder &&
                      errors.PercentOfPriceNewOrder.type === "required" && (
                        <FormHelperText className={style.error}>
                          {
                            PaymentLimitErrorConstants.ERROR
                              .PERCENT_OF_PRICE_NEW_ORDER
                          }
                        </FormHelperText>
                      )}
                  </Box>
                </Grid>
                <Grid item xs={4} md={4}>
                  <Box>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="PercentOfPriceRemakeExchangeOrder"
                    >
                      Remake/ Exchange Order*
                    </InputLabel>
                    <TextField
                      variant="outlined"
                      type="number"
                      {...register("PercentOfPriceRemakeExchangeOrder", {
                        required: true,
                        validate: validatePercentage,
                      })}
                      placeholder="Enter the remake order"
                      className={style.textInput}
                      error={!!errors.PercentOfPriceRemakeExchangeOrder}
                      helperText={
                        errors.PercentOfPriceRemakeExchangeOrder?.message
                      }
                      onKeyDown={blockInvalidChar}
                      fullWidth
                    />
                    {errors.PercentOfPriceRemakeExchangeOrder &&
                      errors.PercentOfPriceRemakeExchangeOrder.type ===
                        "required" && (
                        <FormHelperText className={style.error}>
                          {
                            PaymentLimitErrorConstants.ERROR
                              .PERCENT_OF_PRICE_REMAKE_EXCHANGE_ORDER
                          }
                        </FormHelperText>
                      )}
                  </Box>
                </Grid>
                <Grid item xs={4} md={4}>
                  <Box>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="PercentOfPriceWarrantyOrder"
                    >
                      Warranty Order*
                    </InputLabel>
                    <TextField
                      variant="outlined"
                      type="number"
                      {...register("PercentOfPriceWarrantyOrder", {
                        required: true,
                        validate: validatePercentage,
                      })}
                      placeholder="Enter the warranty order"
                      className={style.textInput}
                      error={!!errors.PercentOfPriceWarrantyOrder}
                      helperText={errors.PercentOfPriceWarrantyOrder?.message}
                      onKeyDown={blockInvalidChar}
                      fullWidth
                    />
                    {errors.PercentOfPriceWarrantyOrder &&
                      errors.PercentOfPriceWarrantyOrder.type ===
                        "required" && (
                        <FormHelperText className={style.error}>
                          {
                            PaymentLimitErrorConstants.ERROR
                              .PERCENT_OF_PRICE_WARRANTY_ORDER
                          }
                        </FormHelperText>
                      )}
                  </Box>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>
        <Box className={style.formGroup}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6} className={style.multiselectContainer}>
              <Box>
                <Controller
                  {...register("CompanyCategoryIds")}
                  control={control}
                  render={({ field, fieldState }) => (
                    <MultiSelect
                      label={
                        <InputLabel
                          className={style.inputLabel}
                          htmlFor="CompanyCategoryIds"
                        >
                          Company Type
                        </InputLabel>
                      }
                      placeHolderText={"Select company types"}
                      changeHandler={(newValue: any) => {
                        setSelectedCompanyCategory(newValue);
                        clearErrors("CompanyCategoryIds");
                        clearErrors("StoreIds");
                        setValue("CompanyCategoryIds", newValue);
                      }}
                      list={companyCategorySelectOptions}
                      keyName="CompanyCategoryIds"
                      value={selectedCompanyCategory}
                      err={{ error: !!errors.CompanyCategoryIds }}
                    />
                  )}
                />
                {errors.CompanyCategoryIds && (
                  <FormHelperText className={style.error}>
                    {PaymentLimitErrorConstants.ERROR.COMPANY_TYPE_OR_STORE}
                  </FormHelperText>
                )}
              </Box>
            </Grid>
            <Grid item xs={12} md={6} className={style.multiselectContainer}>
              <Box>
                <Controller
                  {...register("StoreIds")}
                  control={control}
                  render={({ field, fieldState }) => (
                    <MultiSelect
                      label={
                        <InputLabel
                          className={style.inputLabel}
                          htmlFor="StoreIds"
                        >
                          Store
                        </InputLabel>
                      }
                      placeHolderText={"Select stores"}
                      changeHandler={(newValue: any) => {
                        setSelectStore(newValue);
                        clearErrors("StoreIds");
                        clearErrors("CompanyCategoryIds");
                        setValue("StoreIds", newValue);
                      }}
                      list={stores}
                      keyName="orderStore"
                      value={selectStore}
                      onChange={setStoreValueText}
                      err={{ error: !!errors.CompanyCategoryIds }}
                    />
                  )}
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

export default AddPaymentLimit;
