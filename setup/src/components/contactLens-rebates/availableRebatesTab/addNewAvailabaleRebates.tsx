import dynamic from "next/dynamic";
import style from "./addNewAvailableRebates.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useEffect, useRef, useState } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import plusCircleOutlineIcon from "../../../../../assets/Images/icons/plusCircleOutlineIcon.svg";
import minusCircleOutlineIcon from "../../../../../assets/Images/icons/minusCircleOutlineIcon.svg";
import {
  AlertColor,
  Autocomplete,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  InputAdornment,
  InputLabel,
  TextField,
} from "@mui/material";
import Image from "next/image";
import {
  getProductDropdownForRebate,
  saveAvailableRebate,
  updateAvailableRebate,
} from "@/service/contactLensRebates.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  DEBOUNCE_TIME,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  addNewRebatePropsDTO,
  availableRebatePayload,
} from "@/types/contactLensRebates.types";
const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddNewAvailableRebate = ({
  editMode,
  setModalOpen,
  setEditMode,
  formData,
  getRebateGridData,
  setFormData,
}: addNewRebatePropsDTO) => {
  const { showSnackBar } = useSnackBar();
  const [isProductLoading, setIsProductLoading] = useState<boolean>(false);
  const [errorText, setErrorText] = useState<string[]>([]);
  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const {
    register,
    control,
    getValues,
    formState: { errors },
  } = useForm<any>({
    defaultValues: {
      availableRebates: [
        {
          id: formData?.id || 0,
          manufacturerId: formData?.manufacturer || null,
          brandId: formData?.brand?.Id || null,
          annualNewWearer: formData?.annualNewWearer || null,
          sixMonthNewWearer: formData?.sixMonthNewWearer || null,
          threeMonthNewWearer: formData?.threeMonthNewWearer || null,
          annualRepurchase: formData?.annualRepurchase || null,
          isExclusive: formData?.isExclusive || false,
          product: {
            subBrand: formData?.subBrand?.Id || null,
            selectedProduct: formData?.subBrand || null,
            options: formData ? [formData.subBrand] : [],
            inputValue: "",
          },
        },
      ],
    },
  });
  const {
    fields: rebatesFields,
    remove: removeRebatesField,
    append: appendRebatesFields,
  } = useFieldArray({
    control,
    name: "availableRebates",
  });

  const validateFormData = () => {
    const rebates = getValues().availableRebates;
    let isValid = true;
    const errorsArray: string[] = [];
    rebates.forEach((rebate: any, index: number) => {
      if (!rebate.product?.subBrand) {
        isValid = false;
        errorsArray[index] = "Product is required.";
      } else if (
        !rebate.annualNewWearer &&
        !rebate.sixMonthNewWearer &&
        !rebate.threeMonthNewWearer &&
        !rebate.annualRepurchase
      ) {
        isValid = false;
        errorsArray[index] = "Must fill out at least one rebate field.";
      } else {
        errorsArray[index] = "";
      }
    });
    setErrorText(errorsArray);
    return isValid;
  };

  const saveFormData = (payload: availableRebatePayload[]) => {
    saveAvailableRebate(payload)
      .then((response) => {
        getRebateGridData();
        setFormData(null);
        showSnackBar(
          response.data?.SuccessMessage || "Rebate saved successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setModalOpen(false);
      })
      .catch((err: any) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const updatedFormData = (payload: availableRebatePayload) => {
    updateAvailableRebate(payload)
      .then((response) => {
        getRebateGridData();
        setFormData(null);
        showSnackBar(
          response.data?.SuccessMessage || "Rebate updated successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setModalOpen(false);
        setEditMode(false);
      })
      .catch((err: any) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, []);

  const handleSubmit = (edit: boolean) => {
    const isValid = validateFormData();
    if (!isValid) return;
    const { availableRebates } = getValues();
    const payload = availableRebates.map((rebate: any) => {
      return {
        id: editMode ? +rebate?.id : 0,
        manufacturerId: rebate.manufacturerId,
        brandId: +rebate.brandId || null,
        subBrandId: +rebate.product.subBrand || null,
        annualNewWearer: +rebate.annualNewWearer || null,
        sixMonthNewWearer: +rebate.sixMonthNewWearer || null,
        threeMonthNewWearer: +rebate.threeMonthNewWearer || null,
        annualRepurchase: +rebate.annualRepurchase || null,
        isExclusive: rebate.isExclusive,
      };
    });
    if (edit) updatedFormData(payload[0]);
    else saveFormData(payload);
  };

  return (
    <div className={style.addNewAvailableRebateContainer}>
      <div className={style.addNewManufacturerHeader}>
        <p className={style.addNewHeading}>
          {!editMode ? "Add new rebate" : "Update rebate"}
        </p>
        <div className={style.closeIcon}>
          <div
            onClick={() => {
              setModalOpen(false);
              setEditMode(false);
              setFormData(null);
            }}
            style={{ cursor: "pointer" }}
          >
            {" "}
            <IconSVG
              width="12"
              height="12"
              viewBox="0 0 15 15"
              fill="#4d4d4d"
              name="modal_cross"
            />
          </div>
        </div>
      </div>
      <div className={style.addNewAvailableRebateForm}>
        {rebatesFields.map((field, index) => {
          return (
            <>
              <div
                className={style.addNewAvailableRebateFormFields}
                key={field.id}
              >
                <Controller
                  name={`availableRebates[${index}].product`}
                  control={control}
                  render={({ field, fieldState }) => (
                    <div className={style.inputFieldContainer}>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="product"
                      >
                        Product
                      </InputLabel>
                      <Autocomplete
                        value={field.value?.selectedProduct || null}
                        className={style.autocomplete}
                        classes={{
                          root: `${
                            errorText[index] &&
                            errorText[index] === "Product is required." &&
                            style.autocompleteError
                          }`,
                        }}
                        options={field.value?.options || []}
                        getOptionLabel={(option: any) =>
                          option?.Description || ""
                        }
                        inputValue={field.value?.inputValue || ""}
                        onInputChange={(_event, value, reason) => {
                          setIsProductLoading(true);
                          field.onChange({
                            ...field.value,
                            inputValue: value,
                          });
                          if (debounceTimeoutRef.current) {
                            clearTimeout(debounceTimeoutRef.current);
                          }
                          if (!value) {
                            field.onChange({
                              subBrand: null,
                              selectedProduct: null,
                              inputValue: value,
                            });
                          } else if (value.length >= 3 && reason === "input") {
                            debounceTimeoutRef.current = setTimeout(() => {
                              getProductDropdownForRebate(value)
                                .then((response) => {
                                  setIsProductLoading(false);
                                  field.onChange({
                                    ...field.value,
                                    options: response.data.Result,
                                    inputValue: value,
                                  });
                                })
                                .catch((err) => {
                                  setIsProductLoading(false);
                                  showSnackBar(
                                    err.response
                                      ? err?.response?.data?.Error?.Message
                                      : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
                                    SNACKBAR_COLOR_TYPE.ERROR as AlertColor
                                  );
                                });
                            }, DEBOUNCE_TIME);
                          }
                        }}
                        onChange={(event, value) => {
                          if (value)
                            setErrorText((prev) =>
                              prev.map((_, i) => (i === index ? "" : _))
                            );
                          field.onChange({
                            ...field.value,
                            subBrand: value?.Id,
                            selectedProduct: value,
                          });
                        }}
                        loading={isProductLoading}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            placeholder="Search product"
                            variant="outlined"
                            name="productId"
                            id="productId"
                          />
                        )}
                      />
                      {fieldState.error && (
                        <FormHelperText className={style.errorHelperText}>
                          {fieldState.error ? fieldState.error.message : ""}
                        </FormHelperText>
                      )}
                    </div>
                  )}
                />
                <Controller
                  name={`availableRebates[${index}].annualNewWearer`}
                  control={control}
                  render={({ field, fieldState }) => (
                    <div className={style.inputFieldContainer}>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="annualNewWearer"
                      >
                        Annual New Wearer
                      </InputLabel>
                      <TextField
                        variant="outlined"
                        fullWidth
                        className={style.inputField}
                        value={field.value}
                        {...register(
                          `availableRebates[${index}].annualNewWearer`
                        )}
                        onChange={(e) => field.onChange(e.target.value)}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">$</InputAdornment>
                          ),
                        }}
                      />
                      {fieldState.error && (
                        <FormHelperText className={style.errorHelperText}>
                          {fieldState.error ? fieldState.error.message : ""}
                        </FormHelperText>
                      )}
                    </div>
                  )}
                />
                <Controller
                  name={`availableRebates[${index}].sixMonthNewWearer`}
                  control={control}
                  render={({ field, fieldState }) => (
                    <div className={style.inputFieldContainer}>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="sixMonthNewWearer"
                      >
                        6 Month New Wearer
                      </InputLabel>
                      <TextField
                        variant="outlined"
                        fullWidth
                        className={style.inputField}
                        value={field.value}
                        {...register(
                          `availableRebates[${index}].sixMonthNewWearer`
                        )}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">$</InputAdornment>
                          ),
                        }}
                        onChange={(e) => field.onChange(e.target.value)}
                      />
                      {fieldState.error && (
                        <FormHelperText className={style.errorHelperText}>
                          {fieldState.error ? fieldState.error.message : ""}
                        </FormHelperText>
                      )}
                    </div>
                  )}
                />
                <Controller
                  name={`availableRebates[${index}].threeMonthNewWearer`}
                  control={control}
                  render={({ field, fieldState }) => (
                    <div className={style.inputFieldContainer}>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="threeMonthNewWearer"
                      >
                        3 Month New Wearer
                      </InputLabel>
                      <TextField
                        variant="outlined"
                        fullWidth
                        className={style.inputField}
                        value={field.value}
                        {...register(
                          `availableRebates[${index}].threeMonthNewWearer`
                        )}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">$</InputAdornment>
                          ),
                        }}
                        onChange={(e) => field.onChange(e.target.value)}
                      />
                      {fieldState.error && (
                        <FormHelperText className={style.errorHelperText}>
                          {fieldState.error ? fieldState.error.message : ""}
                        </FormHelperText>
                      )}
                    </div>
                  )}
                />
                <Controller
                  name={`availableRebates[${index}].annualRepurchase`}
                  control={control}
                  render={({ field, fieldState }) => (
                    <div className={style.inputFieldContainer}>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="annualRepurchase"
                      >
                        Annual Repurchase
                      </InputLabel>
                      <TextField
                        variant="outlined"
                        fullWidth
                        className={style.inputField}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">$</InputAdornment>
                          ),
                        }}
                        value={field.value}
                        {...register(
                          `availableRebates[${index}].annualRepurchase`
                        )}
                        onChange={(e) => field.onChange(e.target.value)}
                      />
                      {fieldState.error && (
                        <FormHelperText className={style.errorHelperText}>
                          {fieldState.error ? fieldState.error.message : ""}
                        </FormHelperText>
                      )}
                    </div>
                  )}
                />
                <Controller
                  name={`availableRebates[${index}].isExclusive`}
                  control={control}
                  render={({ field, fieldState }) => (
                    <div className={style.checkboxContainer}>
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={field.value}
                            onChange={(e) => field.onChange(e.target.checked)}
                            value={field.value}
                            className={style.checkbox}
                          />
                        }
                        label="Is Exclusive"
                      />
                    </div>
                  )}
                />
                {rebatesFields.length > 1 && (
                  <div className={style.minusIcon}>
                    {index !== 0 ? (
                      <div
                        className={style.minusIconContainer}
                        onClick={() => removeRebatesField(index)}
                      >
                        <Image
                          src={minusCircleOutlineIcon}
                          width={20}
                          height={20}
                          alt={"Remove"}
                        />
                      </div>
                    ) : (
                      <div style={{ width: "20px" }}></div>
                    )}
                  </div>
                )}
              </div>
              {errorText[index] && (
                <FormHelperText className={style.errorHelperText}>
                  {errorText[index]}
                </FormHelperText>
              )}
            </>
          );
        })}
        {!editMode && (
          <div className={style.plusIcon}>
            <div
              className={style.plusIconContainer}
              onClick={() =>
                appendRebatesFields({
                  id: rebatesFields.length,
                  manufacturerId: null,
                  brandId: null,
                  subBrandId: null,
                  annualNewWearer: null,
                  sixMonthNewWearer: null,
                  threeMonthNewWearer: null,
                  annualRepurchase: null,
                  isExclusive: false,
                })
              }
            >
              <Image
                src={plusCircleOutlineIcon}
                width={20}
                height={20}
                alt={"Add"}
              />
            </div>
          </div>
        )}
      </div>
      <div className={style.actionContainer}>
        {editMode ? (
          <button
            className={style.addNewAvailableRebateButton}
            onClick={() => {
              handleSubmit(true);
            }}
          >
            Update
          </button>
        ) : (
          <button
            className={style.addNewAvailableRebateButton}
            onClick={() => {
              handleSubmit(false);
            }}
          >
            Add
          </button>
        )}
      </div>
    </div>
  );
};

export default AddNewAvailableRebate;
