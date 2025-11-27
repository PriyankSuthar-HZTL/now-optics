import {
  Button,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
  Typography,
} from "@mui/material";
import { Box } from "@mui/system";
import dynamic from "next/dynamic";
import style from "./AddNewWarrantySetup.module.scss";
import { useEffect, useState } from "react";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  AddNewWarrantySetupDetails,
  GetDiscountTypeDropdown,
  GetProductTypeDropdown,
  GetWarrantyPlanDropdown,
  GetWarrantySetupById,
  UpdateWarrantySetup,
} from "@/service/warrantySetup.service";
import { SelectOption } from "@/types/Store.types";
import {
  AddNewWarrantySetupConstants,
  REMARK_MAX_LENGTH,
} from "@/constants/warrantySetup.constants";
import { WarrantySetupPayload } from "@/types/warrantySetup.types";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddNewWarrantySetup = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isWarrantySetupEditMode: boolean;
  editWarrantySetupId: number;
  getWarrantySetupData: () => void;
}) => {
  const { showSnackBar } = useSnackBar();
  const {
    getWarrantySetupData,
    editWarrantySetupId,
    isWarrantySetupEditMode,
    setModalOpen,
  } = props;
  const handleClose = () => setModalOpen(false);
  const [addButtonDisabled, setAddButtonDisabled] = useState<boolean>(false);
  const [formValues, setFormValues] = useState<any>({
    plan: {
      value: "",
      error: false,
      errorMessage: AddNewWarrantySetupConstants.ERROR.PLAN,
    },
    productType: {
      value: "",
      error: false,
      errorMessage: AddNewWarrantySetupConstants.ERROR.PRODUCT_TYPE,
    },
    validity: {
      value: "",
      error: false,
      errorMessage: AddNewWarrantySetupConstants.ERROR.VALIDITY,
    },
    discountType: {
      value: "",
      error: false,
      errorMessage: AddNewWarrantySetupConstants.ERROR.DISCOUNT_TYPE,
    },
    discountValue: {
      value: "",
      error: false,
      errorMessage: AddNewWarrantySetupConstants.ERROR.DISCOUNT_VALUE,
    },
    remark: {
      value: "",
      error: false,
      errorMessage: AddNewWarrantySetupConstants.ERROR.REMARK,
    },
  });
  const [productTypeSelectOptions, setProductTypeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [planeSelectOptions, setPlanSelectOptions] = useState<SelectOption[]>(
    []
  );
  const [discountTypeSelectOptions, setDiscountTypeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const handleTextFieldChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value,
        error: false,
      },
    });
  };

  const handleSelectChange = (e: SelectChangeEvent) => {
    const { name, value } = e.target;
    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value,
        error: false,
      },
    });
  };
  const validateForm = () => {
    let isValid = true;
    const updatedFormValues = { ...formValues };

    if (!formValues.plan.value || formValues.plan.value === "") {
      updatedFormValues.plan.error = true;
      updatedFormValues.plan.errorMessage =
        AddNewWarrantySetupConstants.ERROR.PLAN;
      isValid = false;
    }

    if (!formValues.productType.value || formValues.productType.value === "") {
      updatedFormValues.productType.error = true;
      updatedFormValues.productType.errorMessage =
        AddNewWarrantySetupConstants.ERROR.PRODUCT_TYPE;
      isValid = false;
    }
    if (!formValues.validity.value || formValues.validity.value === "") {
      updatedFormValues.validity.error = true;
      updatedFormValues.validity.errorMessage =
        AddNewWarrantySetupConstants.ERROR.VALIDITY;
      isValid = false;
    } else if (formValues.validity.value < 1) {
      updatedFormValues.validity.error = true;
      updatedFormValues.validity.errorMessage =
        AddNewWarrantySetupConstants.ERROR.INVALID_VALIDITY;
      isValid = false;
    }
    if (
      !formValues.discountType.value ||
      formValues.discountType.value === ""
    ) {
      updatedFormValues.discountType.error = true;
      updatedFormValues.discountType.errorMessage =
        AddNewWarrantySetupConstants.ERROR.DISCOUNT_TYPE;
      isValid = false;
    }
    if (
      !formValues.discountValue.value ||
      formValues.discountValue.value === ""
    ) {
      updatedFormValues.discountValue.error = true;
      updatedFormValues.discountValue.errorMessage =
        AddNewWarrantySetupConstants.ERROR.DISCOUNT_VALUE;
      isValid = false;
    } else if (
      formValues.discountValue.value < 0 ||
      formValues.discountValue.value > 100
    ) {
      updatedFormValues.discountValue.error = true;
      updatedFormValues.discountValue.errorMessage =
        AddNewWarrantySetupConstants.ERROR.INVALID_DISCOUNT;
      isValid = false;
    }
    setFormValues(updatedFormValues);
    return isValid;
  };

  const addNewWarrantySetup = async (data: WarrantySetupPayload) => {
    AddNewWarrantySetupDetails(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getWarrantySetupData();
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

  const updateNewWarrantySetup = async (data: WarrantySetupPayload) => {
    UpdateWarrantySetup(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getWarrantySetupData();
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
  useEffect(() => {
    GetWarrantyPlanDropdown()
      .then((data) => {
        setPlanSelectOptions(data?.data?.Result);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
    GetDiscountTypeDropdown()
      .then((data) => {
        setDiscountTypeSelectOptions(data?.data?.Result);
      })
      .catch((err) => {
        err.response
          ? err.response.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor;
      });
    GetProductTypeDropdown()
      .then((data) => {
        setProductTypeSelectOptions(data?.data?.Result);
      })
      .catch((err) => {
        err.response
          ? err.response.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor;
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isFormValid = validateForm();
    if (isFormValid) {
      setAddButtonDisabled(true);
      const payload: WarrantySetupPayload = {
        WarrantyMasterProductId: formValues.plan.value,
        ProductTypeId: formValues.productType.value,
        DiscountTypeId: parseInt(formValues.discountType.value),
        DiscountValue: parseFloat(formValues.discountValue.value),
        ValidityPeriodInDays: parseInt(formValues.validity.value),
        Remark: formValues.remark.value,
      };
      if (isWarrantySetupEditMode && editWarrantySetupId) {
        updateNewWarrantySetup({ ...payload, Id: editWarrantySetupId });
      } else {
        addNewWarrantySetup(payload);
      }
    }
  };

  const getBillingClaimStatusById = async (id: number) => {
    GetWarrantySetupById(id)
      .then((res) => {
        const data = res?.data?.Result;
        setFormValues({
          ...formValues,
          plan: {
            ...formValues.plan,
            value: data?.WarrantyMasterProductId,
          },
          productType: {
            ...formValues.productType,
            value: data?.ProductTypeId,
          },
          validity: {
            ...formValues.validity,
            value: data?.ValidityPeriodInDays,
          },
          discountType: {
            ...formValues.discountType,
            value: data?.DiscountTypeId,
          },
          discountValue: {
            ...formValues.discountValue,
            value: data?.DiscountValue,
          },
          remark: {
            ...formValues.remark,
            value: data?.Remark,
          },
        });
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    if (isWarrantySetupEditMode && editWarrantySetupId) {
      getBillingClaimStatusById(editWarrantySetupId);
    }
  }, []);
  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {isWarrantySetupEditMode
            ? "Edit Warranty Details"
            : "Add Warranty Details"}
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
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Box className={style.formGroup}>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel className={style.inputLabel} htmlFor="addNewplan">
                Plan *
              </InputLabel>
              <Select
                labelId="addNewplan"
                id="addNewplan"
                name="plan"
                value={formValues.plan.value}
                placeholder={AddNewWarrantySetupConstants.PLACEHOLDER.PLAN}
                onChange={handleSelectChange}
                className={style.selectInput}
                displayEmpty
                error={formValues.plan.error}
              >
                <MenuItem value={""} disabled>
                  {AddNewWarrantySetupConstants.PLACEHOLDER.PLAN}
                </MenuItem>
                {planeSelectOptions.map((option: SelectOption) => {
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
              {formValues.plan.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.plan.errorMessage}
                </FormHelperText>
              )}
            </div>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewProductType"
              >
                Product Type *
              </InputLabel>
              <Select
                labelId="addNewProductType"
                id="addNewProductType"
                name="productType"
                value={formValues.productType.value}
                placeholder={
                  AddNewWarrantySetupConstants.PLACEHOLDER.PRODUCT_TYPE
                }
                onChange={handleSelectChange}
                className={style.selectInput}
                data-testid="product-type-select"
                displayEmpty
                error={formValues.productType.error}
              >
                <MenuItem value={""} disabled>
                  {AddNewWarrantySetupConstants.PLACEHOLDER.PRODUCT_TYPE}
                </MenuItem>
                {productTypeSelectOptions.map((option: SelectOption) => {
                  return (
                    <MenuItem
                      value={option.Id}
                      key={option.Id}
                      data-testid="product-type-option"
                      className={style.menuItem}
                    >
                      {option.Description}
                    </MenuItem>
                  );
                })}
              </Select>
              {formValues.productType.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.productType.errorMessage}
                </FormHelperText>
              )}
            </div>
          </div>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel className={style.inputLabel} htmlFor="addNewValidity">
                Validity *
              </InputLabel>
              <TextField
                className={style.textField}
                id="addNewValidity"
                required
                name="validity"
                type="text"
                value={formValues.validity.value}
                onChange={handleTextFieldChange}
                placeholder={AddNewWarrantySetupConstants.PLACEHOLDER.VALIDITY}
                error={formValues.validity.error}
                onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                  e.target.value = e.target.value.replace(/\D/g, "");
                }}
                inputProps={{
                  pattern: "[0-9]*",
                  maxLength: 6,
                }}
              />
              {formValues.validity.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.validity.errorMessage}
                </FormHelperText>
              )}
            </div>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewDiscountType"
              >
                Discount Type *
              </InputLabel>
              <Select
                labelId="addNewDiscountType"
                id="addNewDiscountType"
                name="discountType"
                value={formValues.discountType.value}
                placeholder={
                  AddNewWarrantySetupConstants.PLACEHOLDER.DISCOUNT_TYPE
                }
                onChange={handleSelectChange}
                className={style.selectInput}
                displayEmpty
                error={formValues.discountType.error}
              >
                <MenuItem value={""} disabled>
                  {AddNewWarrantySetupConstants.PLACEHOLDER.DISCOUNT_TYPE}
                </MenuItem>
                {discountTypeSelectOptions.map((option: SelectOption) => {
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
              {formValues.discountType.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.discountType.errorMessage}
                </FormHelperText>
              )}
            </div>
          </div>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewDiscountValue"
              >
                Discount Value *
              </InputLabel>
              <TextField
                className={style.textField}
                id="addNewDiscountValue"
                required
                name="discountValue"
                type="text"
                value={formValues.discountValue.value}
                onChange={handleTextFieldChange}
                placeholder={
                  AddNewWarrantySetupConstants.PLACEHOLDER.DISCOUNT_VALUE
                }
                onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                  e.target.value = e.target.value.replace(/[^0-9.]/g, "");

                  const decimalCount = (e.target.value.match(/\./g) || [])
                    .length;
                  if (decimalCount > 1) {
                    e.target.value = e.target.value.slice(0, -1);
                  }
                }}
                inputProps={{
                  pattern: "[0-9]*",
                  maxLength: 5,
                }}
                error={formValues.discountValue.error}
              />
              {formValues.discountValue.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.discountValue.errorMessage}
                </FormHelperText>
              )}
            </div>
            <div className={style.formFieldContainer}>
              <InputLabel className={style.inputLabel} htmlFor="addNewRemark">
                Remark
              </InputLabel>
              <TextField
                className={style.textField}
                id="addNewRemark"
                required
                name="remark"
                type="text"
                value={formValues.remark.value}
                onChange={handleTextFieldChange}
                placeholder={AddNewWarrantySetupConstants.PLACEHOLDER.REMARK}
                inputProps={{
                  maxLength: REMARK_MAX_LENGTH,
                }}
                error={formValues.remark.error}
              />
            </div>
          </div>
        </Box>
        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.addBtn}`}
          disabled={addButtonDisabled}
        >
          {isWarrantySetupEditMode ? `Update` : `Add`}
        </Button>
      </Box>
    </Box>
  );
};

export default AddNewWarrantySetup;
