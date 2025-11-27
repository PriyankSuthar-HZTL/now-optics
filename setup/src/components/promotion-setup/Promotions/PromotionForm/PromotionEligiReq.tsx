import { FormValues } from "@/types/PromotionSetup.types";
import { Box, Button, SelectChangeEvent } from "@mui/material";
import style from "./PromotionForm.module.scss";
import Image from "next/image";
import { useState } from "react";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import PromotionEligiReqItem from "./PromotionEligiReqItem";
import plusCircleOutlineIcon from "../../../../../../assets/Images/icons/plusCircleOutlineIcon.svg";
import { SelectOption } from "@/types/common.types";

const PromotionEligiReq = (props: {
  formValues: FormValues;
  setFormValues: React.Dispatch<React.SetStateAction<FormValues>>;
  editMode?: boolean;
  updateButtonDisabled: boolean;
  updatePromotionEligibility: () => void;
  initialMasterProductSelectOptions: SelectOption[];
  initialProductVariantSelectOptions: SelectOption[];
  orderTypeSelectOptions: SelectOption[];
  productTypeSelectOptions: SelectOption[];
  frameCategorySelectOptions: SelectOption[];
  contactLensSupplyTypeSelectOptions: SelectOption[];
  productGroupSelectOptions: SelectOption[];
  handleCheckboxChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  const { showSnackBar } = useSnackBar();

  const {
    formValues,
    setFormValues,
    editMode,
    updateButtonDisabled,
    updatePromotionEligibility,
    initialMasterProductSelectOptions,
    initialProductVariantSelectOptions,
    orderTypeSelectOptions,
    productTypeSelectOptions,
    frameCategorySelectOptions,
    contactLensSupplyTypeSelectOptions,
    productGroupSelectOptions,
  } = props;
  const [promotionEligiReqTempId, setPromotionEligiReqTempId] = useState(0);

  const handleTextFieldChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    id: number,
    isNew: boolean
  ) => {
    const { name, value } = e.target;
    const newFormValues = { ...formValues };

    const isNumberField = [
      "minQuantity",
      "maxQuantity",
      "minPrice",
      "maxPrice",
    ].includes(name);

    newFormValues.promotionEligibility = newFormValues.promotionEligibility.map(
      (peItem, i) => {
        if (peItem.id.value === id && isNew === peItem.isNew.value) {
          return {
            ...peItem,
            [name]: {
              ...peItem[name as keyof FormValues["promotionEligibility"][0]],
              value: isNumberField
                ? value
                  ? ["minPrice", "maxPrice"].includes(name)
                    ? value
                    : Number(value)
                  : null
                : value,
              error: false,
              errorMessage: "",
            },
          };
        }
        return peItem;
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
    newFormValues.promotionEligibility = newFormValues.promotionEligibility.map(
      (peItem) => {
        if (peItem.id.value === id && peItem.isNew.value === isNew) {
          return {
            ...peItem,
            [name]: {
              ...peItem[name as keyof FormValues["promotionEligibility"][0]],
              value: checked,
              error: false,
              errorMessage: "",
            },
          };
        }
        return peItem;
      }
    );
    setFormValues(newFormValues);
  };

  const handleSelectChange = (
    e: SelectChangeEvent,
    id: number,
    isNew: boolean
  ) => {
    const { name, value } = e.target;
    const newFormValues = { ...formValues };

    newFormValues.promotionEligibility = newFormValues.promotionEligibility.map(
      (peItem, i) => {
        if (peItem.id.value === id && isNew === peItem.isNew.value) {
          return {
            ...peItem,
            [name]: {
              ...peItem[name as keyof FormValues["promotionEligibility"][0]],
              value,
              error: false,
              errorMessage: "",
            },
          };
        }
        return peItem;
      }
    );

    setFormValues(newFormValues);
  };

  const handleAutocompleteSelectChange = (
    fieldName: keyof (typeof formValues)["promotionEligibility"][0],
    value: number,
    id: number,
    isNew: boolean
  ) => {
    const newFormValues = { ...formValues };

    newFormValues.promotionEligibility = newFormValues.promotionEligibility.map(
      (peItem, i) => {
        if (peItem.id.value === id && isNew === peItem.isNew.value) {
          return {
            ...peItem,
            [fieldName]: {
              ...peItem[
                fieldName as keyof FormValues["promotionEligibility"][0]
              ],
              value,
              error: false,
              errorMessage: "",
            },
          };
        }
        return peItem;
      }
    );

    setFormValues(newFormValues);
  };

  const handleAddPromotionEligiReqItem = () => {
    const newFormValues = { ...formValues };

    const newPromotionEligibilityItem = {
      id: { value: promotionEligiReqTempId + 1 },
      isNew: { value: true },
      isApplyTotalOff: {
        value: false,
        error: false,
        errorMessage: "",
      },
      isMandatory: {
        value: true,
        error: false,
        errorMessage: "",
      },
      orderTypeId: {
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
      minQuantity: {
        value: null,
        error: false,
        errorMessage: "",
      },
      maxQuantity: {
        value: null,
        error: false,
        errorMessage: "",
      },
      minPrice: {
        value: null,
        error: false,
        errorMessage: "",
      },
      maxPrice: {
        value: null,
        error: false,
        errorMessage: "",
      },
    };

    setFormValues({
      ...formValues,
      promotionEligibility: [
        ...formValues.promotionEligibility,
        newPromotionEligibilityItem,
      ],
    });
    setPromotionEligiReqTempId(promotionEligiReqTempId + 1);
  };

  const handleRemovePromotionEligiReqItem = (id: number, isNew: boolean) => {
    const newFormValues = { ...formValues };

    newFormValues.promotionEligibility =
      newFormValues.promotionEligibility.filter(
        (peItem, i) => !(peItem.id.value === id && peItem.isNew.value === isNew)
      );

    setFormValues(newFormValues);
  };

  const resetSelectAtleasetOneOPPMPError = (id: number, isNew: boolean) => {
    const newFormValues = { ...formValues };
    newFormValues.promotionEligibility = newFormValues.promotionEligibility.map(
      (peItem, i) => {
        if (peItem.id.value === id && isNew === peItem.isNew.value) {
          return {
            ...peItem,
            orderTypeId: {
              ...peItem.orderTypeId,
              error: false,
              errorMessage: "",
            },
            productTypeId: {
              ...peItem.productTypeId,
              error: false,
              errorMessage: "",
            },
            productGroupId: {
              ...peItem.productGroupId,
              error: false,
              errorMessage: "",
            },
            masterProductId: {
              ...peItem.masterProductId,
              error: false,
              errorMessage: "",
            },
            productVariantId: {
              ...peItem.productVariantId,
              error: false,
              errorMessage: "",
            },
          };
        } else {
          return peItem;
        }
      }
    );

    setFormValues(newFormValues);
  };

  return (
    <Box>
      <Box className={style.separatorLine}></Box>

      {formValues.promotionEligibility.map((peItem, i) => {
        return (
          <PromotionEligiReqItem
            key={i}
            peItem={peItem}
            formValues={formValues}
            setFormValues={setFormValues}
            handleTextFieldChange={handleTextFieldChange}
            handleSelectChange={handleSelectChange}
            handleAutocompleteSelectChange={handleAutocompleteSelectChange}
            handleRemovePromotionEligiReqItem={
              handleRemovePromotionEligiReqItem
            }
            initialMasterProductSelectOptions={
              initialMasterProductSelectOptions
            }
            initialProductVariantSelectOptions={
              initialProductVariantSelectOptions
            }
            resetSelectAtleasetOneOPPMPError={resetSelectAtleasetOneOPPMPError}
            orderTypeSelectOptions={orderTypeSelectOptions}
            productTypeSelectOptions={productTypeSelectOptions}
            frameCategorySelectOptions={frameCategorySelectOptions}
            contactLensSupplyTypeSelectOptions={
              contactLensSupplyTypeSelectOptions
            }
            productGroupSelectOptions={productGroupSelectOptions}
            handleCheckboxChange={handleCheckboxChange}
          />
        );
      })}
      <Box className={style.peHeadButtonContainer}>
        <Button
          className={style.tableActionButton}
          aria-label="Add button"
          onClick={handleAddPromotionEligiReqItem}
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
          onClick={updatePromotionEligibility}
        >
          UPDATE
        </Button>
      )}
    </Box>
  );
};

export default PromotionEligiReq;
