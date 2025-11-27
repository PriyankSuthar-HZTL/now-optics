import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { SelectOption } from "@/types/common.types";
import { FormValues } from "@/types/PromotionSetup.types";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Grid,
  SelectChangeEvent,
} from "@mui/material";
import Image from "next/image";
import { useState } from "react";
import plusCircleOutlineIcon from "../../../../../../assets/Images/icons/plusCircleOutlineIcon.svg";
import PromotionBenefitItem from "./PromotionBenefitItem";
import style from "./PromotionForm.module.scss";

const PromotionBenefiits = (props: {
  formValues: FormValues;
  setFormValues: React.Dispatch<React.SetStateAction<FormValues>>;
  editMode?: boolean;
  updateButtonDisabled: boolean;
  initialMasterProductSelectOptions: SelectOption[];
  initialProductVariantSelectOptions: SelectOption[];
  handleUpdatePromotionBenefits: () => void;
  discountTypeSelectOptions: SelectOption[];
  orderTypeSelectOptions: SelectOption[];
  productTypeSelectOptions: SelectOption[];
  frameCategorySelectOptions: SelectOption[];
  contactLensSupplyTypeSelectOptions: SelectOption[];
  productGroupSelectOptions: SelectOption[];
  applyTypeSelectOptions: SelectOption[];
}) => {
  const { showSnackBar } = useSnackBar();

  const {
    formValues,
    setFormValues,
    editMode,
    updateButtonDisabled,
    initialMasterProductSelectOptions,
    initialProductVariantSelectOptions,
    handleUpdatePromotionBenefits,
    discountTypeSelectOptions,
    orderTypeSelectOptions,
    productTypeSelectOptions,
    frameCategorySelectOptions,
    contactLensSupplyTypeSelectOptions,
    productGroupSelectOptions,
    applyTypeSelectOptions,
  } = props;
  const [promotionBenefitTempId, setPromotionBenefitTempId] = useState(0);

  const handleTextFieldChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    id: number,
    isNew: boolean
  ) => {
    const { name, value } = e.target;
    const newFormValues = { ...formValues };

    const isNumberField = ["discountValue", "applyQuantity"].includes(name);

    newFormValues.promotionBenefits = newFormValues.promotionBenefits.map(
      (pbItem, i) => {
        if (pbItem.id.value === id && isNew === pbItem.isNew.value) {
          return {
            ...pbItem,
            [name]: {
              ...pbItem[name as keyof FormValues["promotionBenefits"][0]],
              value: isNumberField
                ? value
                  ? name === "discountValue"
                    ? value
                    : Number(value)
                  : null
                : value,
              error: false,
              errorMessage: "",
            },
          };
        }
        return pbItem;
      }
    );

    setFormValues(newFormValues);
  };

  const handleCheckboxChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    id: number,
    isNew: boolean
  ) => {
    const { name, checked } = e.target;
    const newFormValues = { ...formValues };

    newFormValues.promotionBenefits = newFormValues.promotionBenefits.map(
      (pbItem, i) => {
        if (pbItem.id.value === id && isNew === pbItem.isNew.value) {
          return {
            ...pbItem,
            [name]: {
              ...pbItem[name as keyof FormValues["promotionBenefits"][0]],
              value: checked,
              error: false,
              errorMessage: "",
            },
          };
        }
        return pbItem;
      }
    );

    setFormValues(newFormValues);
  };

  //called when we change the value of a select field in producttype
  const handleSelectChange = (
    e: SelectChangeEvent,
    id: number,
    isNew: boolean
  ) => {
    const { name, value } = e.target;
    const newFormValues = { ...formValues };

    newFormValues.promotionBenefits = newFormValues.promotionBenefits.map(
      (pbItem, i) => {
        if (newFormValues.isApplyTypeOrder.value && name === "applyTypeId") {
          pbItem.applyTypeId.value = +value;
          newFormValues.unifiedAppliedTypeId.value = +value;
        }
        if (pbItem.id.value === id && isNew === pbItem.isNew.value) {
          return {
            ...pbItem,
            [name]: {
              ...pbItem[name as keyof FormValues["promotionBenefits"][0]],
              value,
              error: false,
              errorMessage: "",
            },
          };
        }
        return pbItem;
      }
    );

    setFormValues(newFormValues);
  };

  const handleAutocompleteSelectChange = (
    fieldName: keyof (typeof formValues)["promotionBenefits"][0],
    value: number,
    id: number,
    isNew: boolean
  ) => {
    const newFormValues = { ...formValues };

    newFormValues.promotionBenefits = newFormValues.promotionBenefits.map(
      (pbItem, i) => {
        if (pbItem.id.value === id && isNew === pbItem.isNew.value) {
          return {
            ...pbItem,
            [fieldName]: {
              ...pbItem[fieldName as keyof FormValues["promotionBenefits"][0]],
              value,
              error: false,
              errorMessage: "",
            },
          };
        }
        return pbItem;
      }
    );

    setFormValues(newFormValues);
  };

  const handleMultipleSelectType2Change = (
    fieldName: keyof (typeof formValues)["promotionBenefits"][0],
    value: number[],
    id: number,
    isNew: boolean
  ) => {
    const newFormValues = { ...formValues };

    newFormValues.promotionBenefits = newFormValues.promotionBenefits.map(
      (pbItem, i) => {
        if (pbItem.id.value === id && isNew === pbItem.isNew.value) {
          return {
            ...pbItem,
            [fieldName]: {
              ...pbItem[fieldName as keyof FormValues["promotionBenefits"][0]],
              value,
              error: false,
              errorMessage: "",
            },
          };
        }
        return pbItem;
      }
    );

    setFormValues(newFormValues);
  };
  const handleRadioChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    id: number,
    isNew: boolean
  ) => {
    const { name, value } = e.target;
    let newFormValues = { ...formValues };

    newFormValues.promotionBenefits = newFormValues.promotionBenefits.map(
      (pbItem, i) => {
        if (pbItem.id.value === id && isNew === pbItem.isNew.value) {
          return {
            ...pbItem,
            totalOffPurchase: {
              ...pbItem[
                "totalOffPurchase" as keyof FormValues["promotionBenefits"][0]
              ],
              value: false,
              error: false,
              errorMessage: "",
            },
            isProductType: {
              ...pbItem[
                "isProductType" as keyof FormValues["promotionBenefits"][0]
              ],
              value: false,
              error: false,
              errorMessage: "",
            },
          };
        }
        return pbItem;
      }
    );

    newFormValues.promotionBenefits = newFormValues.promotionBenefits.map(
      (pbItem, i) => {
        if (pbItem.id.value === id && isNew === pbItem.isNew.value) {
          return {
            ...pbItem,
            [name]: {
              ...pbItem[name as keyof FormValues["promotionBenefits"][0]],
              value: true,
              error: false,
              errorMessage: "",
            },
          };
        }
        return pbItem;
      }
    );

    setFormValues(newFormValues);
  };

  // when we add a new promotion benifit item
  const handleAddPromotionBenefitItem = () => {
    const newPromotionBenefitItem = {
      id: {
        value: promotionBenefitTempId + 1,
      },
      isNew: {
        value: true,
      },
      totalOffPurchase: {
        value: true,
        error: false,
        errorMessage: "",
      },
      isProductType: {
        value: false,
        error: false,
        errorMessage: "",
      },
      discountTypeId: {
        value: null,
        error: false,
        errorMessage: "",
      },
      discountValue: {
        value: null,
        error: false,
        errorMessage: "",
      },
      productTypeId: {
        value: null,
        error: false,
        errorMessage: "",
      },
      frameCategoryId: {
        value: null,
        error: false,
        errorMessage: "",
      },
      contactLensSupplyTypeId: {
        value: null,
        error: false,
        errorMessage: "",
      },
      productGroupId: {
        value: null,
        error: false,
        errorMessage: "",
      },
      masterProductId: {
        value: null,
        error: false,
        errorMessage: "",
      },
      productVariantId: {
        value: null,
        error: false,
        errorMessage: "",
      },
      orderTypeId: {
        value: null,
        error: false,
        errorMessage: "",
      },
      applyTypeId: {
        value: formValues.isApplyTypeOrder.value
          ? formValues.unifiedAppliedTypeId.value
          : null,
        error: false,
        errorMessage: "",
      },
      applyQuantity: {
        value: formValues.isApplyTypeOrder.value ? 1 : null,
        error: false,
        errorMessage: "",
      },
      excluded: {
        value: false,
        error: false,
        errorMessage: "",
      },
      excludedMasterProductId: {
        value: [],
        error: false,
        errorMessage: "",
      },
      excludedProductVariantId: {
        value: [],
        error: false,
        errorMessage: "",
      },
      totalOffPurchaseApplyTypeId: {
        value: null,
        error: false,
        errorMessage: "",
      },
    };

    setFormValues({
      ...formValues,
      promotionBenefits: [
        ...formValues.promotionBenefits,
        newPromotionBenefitItem,
      ],
    });
    setPromotionBenefitTempId(promotionBenefitTempId + 1);
  };

  // when we remove a promotion benifit item
  const handleRemovePromotionBenefitItem = (id: number, isNew: boolean) => {
    const newFormValues = { ...formValues };

    newFormValues.promotionBenefits = newFormValues.promotionBenefits.filter(
      (pbItem, i) => !(pbItem.id.value === id && pbItem.isNew.value === isNew)
    );

    setFormValues(newFormValues);
  };

  //checkbox value onchange function
  const handleCheckboxChangeForOrderType = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { checked } = e.target;
    const newFormValues = { ...formValues };
    newFormValues.unifiedAppliedTypeId = {
      value: checked
        ? newFormValues.promotionBenefits[0].applyTypeId.value
        : null,
      error: false,
      errorMessage: "",
    };
    newFormValues.promotionBenefits = newFormValues.promotionBenefits.map(
      (pbItem) => ({
        ...pbItem,
        applyTypeId: {
          value: checked
            ? newFormValues.promotionBenefits[0].applyTypeId.value
            : null,
          error: false,
          errorMessage: "",
        },
        applyQuantity: {
          value: checked ? 1 : null,
          error: false,
          errorMessage: "",
        },
      })
    );
    newFormValues.isApplyTypeOrder = {
      value: checked,
      error: false,
      errorMessage: "",
    };
    setFormValues(newFormValues);
  };

  return (
    <Box>
      <Box className={style.separatorLine}></Box>
      <Grid container>
        <Grid item xs={3}>
          <Box className={style.formItem}>
            <FormControlLabel
              className={style.checkBoxLabel}
              control={
                <Checkbox
                  name="isApplyTypeOrder"
                  checked={formValues.isApplyTypeOrder?.value}
                  onChange={handleCheckboxChangeForOrderType}
                  className={style.checkBox}
                />
              }
              label={
                <span className={style.checkBoxLabelText}>
                  Apply Type Order
                </span>
              }
            />
          </Box>
        </Grid>
      </Grid>
      {formValues.promotionBenefits.map((pbItem, i) => {
        return (
          <PromotionBenefitItem
            key={i}
            pbItem={pbItem}
            formValues={formValues}
            setFormValues={setFormValues}
            handleTextFieldChange={handleTextFieldChange}
            handleSelectChange={handleSelectChange}
            handleAutocompleteSelectChange={handleAutocompleteSelectChange}
            handleRemovePromotionBenefitItem={handleRemovePromotionBenefitItem}
            handleCheckboxChange={handleCheckboxChange}
            handleRadioChange={handleRadioChange}
            handleMultipleSelectType2Change={handleMultipleSelectType2Change}
            initialMasterProductSelectOptions={
              initialMasterProductSelectOptions
            }
            initialProductVariantSelectOptions={
              initialProductVariantSelectOptions
            }
            discountTypeSelectOptions={discountTypeSelectOptions}
            orderTypeSelectOptions={orderTypeSelectOptions}
            productTypeSelectOptions={productTypeSelectOptions}
            frameCategorySelectOptions={frameCategorySelectOptions}
            contactLensSupplyTypeSelectOptions={
              contactLensSupplyTypeSelectOptions
            }
            productGroupSelectOptions={productGroupSelectOptions}
            applyTypeSelectOptions={applyTypeSelectOptions}
          />
        );
      })}
      <Box className={style.peHeadButtonContainer}>
        <Button
          className={style.tableActionButton}
          aria-label="Add button"
          onClick={handleAddPromotionBenefitItem}
          data-testid="add-benefit-sheet-details-button"
        >
          <Image
            src={plusCircleOutlineIcon}
            width={20}
            height={20}
            alt={"Add"}
          />
        </Button>
      </Box>

      {editMode && (
        <Button
          variant="contained"
          color="primary"
          className={`rightAlignedActionBtn ${style.addBtn}`}
          disabled={updateButtonDisabled}
          onClick={handleUpdatePromotionBenefits}
        >
          UPDATE
        </Button>
      )}
    </Box>
  );
};

export default PromotionBenefiits;
