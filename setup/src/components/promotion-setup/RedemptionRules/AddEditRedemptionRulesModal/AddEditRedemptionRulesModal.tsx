import React, { FC, FunctionComponent, useEffect, useState } from "react";
import styles from "./AddEditRedemptionRulesModal.module.scss";
import {
  Box,
  Checkbox,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  AlertColor,
  Autocomplete,
  FormHelperText,
  Button,
  styled,
} from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import {
  AddRedemptionRuleDTO,
  EditRedemptionRuleDTO,
  OrderTypeDTO,
  ProductGroup,
  ProductSearchDTO,
  ProductTypeDTO,
  RedemptionRuleDetailAPI,
  RedemptionRulesFormData,
} from "@/types/loyaltyClub.types";
import {
  addRedemptionRule,
  getDiscountTypeDropdown,
  getMasterProductSearch,
  getOrderTypeDropdown,
  getProductGroupDropdown,
  getProductTypeDropdown,
  getProductVariantSearch,
  getRedemptionRuleDetails,
  getRedemptionRuleHistoryDetails,
  getRuleDropdown,
  updateRedemptionRule,
} from "@/service/loyaltyClub.services";
import { AxiosError } from "axios";
import { STORE_ERROR_MESSAGE } from "@root/host/src/constants/store.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { LABELS } from "@/constants/loyaltyClubs.constants";
import { DropdownDTO } from "@/types/masterSetup.types";
import { getAllMasterLookupByType } from "@root/host/src/service/common.service";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { useDebounce } from "@/hooks/useDebounce";

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
    padding: "0px",
  },
}));

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

interface AddEditRedemptionRulesModalProps {
  editMode: boolean;
  handleCloseModal: () => void;
  selectedId: number;
  selectedLoyaltyClubId: number;
  getRedemptionRulesData: () => void;
  historyMode?: boolean;
  version?: number;
}

const AddEditRedemptionRulesModal: FC<AddEditRedemptionRulesModalProps> = ({
  editMode,
  handleCloseModal,
  selectedId,
  selectedLoyaltyClubId,
  getRedemptionRulesData,
  historyMode,
  version,
}) => {
  const [formData, setFormData] = useState<RedemptionRulesFormData>({
    productTypeId: 0,
    orderTypeId: 0,
    productGroupId: 0,
    discountTypeId: 0,
    masterProduct: 0,
    productVariantId: 0,
    discountValue: 0,
    isSunGlass: false,
    maxQty: null,
    minQty: 0,
    mustBeAppliedOnOrderGroupPurchasePrice: false,
    mustExistToRedeem: false,
    validityPeriodInDays: 0,
    waitingPeriodInDays: 0,
    frameCategoryId: 0,
    clSupplyTypeId: 0,
    mustRedeemWithRuleIdInSameOrder: 0,
  });
  const [productTypes, setProductTypes] = useState<ProductTypeDTO[]>([]);
  const [orderTypes, setOrderTypes] = useState<OrderTypeDTO[]>([]);
  const [filteredOrderTypes, setFilteredOrderTypes] = useState<OrderTypeDTO[]>([]);
  const [frameCategoryOptions, setFrameCategoryOptions] = useState<DropdownDTO[]>([]);
  const [contactLensCategoryOptions, setContactLensCategoryOptions] = useState<DropdownDTO[]>([]);
  const [productGroups, setProductGroups] = useState<ProductGroup[]>([]);
  const [productGroupDropdown, setProductGroupDropdown] = useState<ProductGroup[]>([]);
  const [discountTypes, setDiscountTypes] = useState<DropdownDTO[]>([]);
  const [masterProductSearchTerm, setMasterProductSearchTerm] = useState("");
  const debouncedMasterProductSearchTerm = useDebounce(masterProductSearchTerm, 500);
  const [autoCompleteMasterProductLoading, setAutoCompleteMasterProductLoading] = useState(false);
  const [autoCompleteMasterProductOptions, setAutoCompleteMasterProductOptions] = useState<DropdownDTO[]>([]);
  const [productVariantSearchTerm, setProductVariantSearchTerm] = useState("");
  const debouncedProductVariantSearchTerm = useDebounce(productVariantSearchTerm, 500);
  const [autoCompleteProductVariantLoading, setAutoCompleteProductVariantLoading] = useState(false);
  const [autoCompleteProductVariantOptions, setAutoCompleteProductVariantOptions] = useState<ProductSearchDTO[]>([]);
  const [rules, setRules] = useState<DropdownDTO[]>([]);
  const [maxDiscountValue, setMaxDiscoutValue] = useState(100000);
  const [showApplyToPastLCConfirmation, setShowApplyToPastLCConfirmation] = useState(false);
  const [masterProductSelectedOption, setMasterProductSelectedOption] = useState<DropdownDTO | undefined>(undefined);
  const [productVariantSelectedOption, setProductVariantSelectedOption] = useState<ProductSearchDTO | undefined>(undefined);

  const { showSnackBar } = useSnackBar();

  const [errors, setErrors] = useState({
    productTypeId: false,
    orderTypeId: false,
    discountTypeId: false,
    discountValue: false,
    isSunGlass: false,
    minQty: false,
    mustBeAppliedOnOrderGroupPurchasePrice: false,
    mustExistToRedeem: false,
    validityPeriodInDays: false,
    waitingPeriodInDays: false,
  });

  const getFrameCategorySelectOptions = async () => {
    getAllMasterLookupByType("FrameCategory")
      .then((res) => {
        const data = res?.data?.Result;
        setFrameCategoryOptions(data);
      })
      .catch((err) => {
        showSnackBar(
          err.response ? err.response.data?.Error?.Message : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getContactLensSupplyTypeSelectOptions = async () => {
    getAllMasterLookupByType("VisionClubContactLensSupplyType")
      .then((res) => {
        const data = res?.data?.Result;
        setContactLensCategoryOptions(data);
      })
      .catch((err) => {
        showSnackBar(
          err.response ? err.response.data?.Error?.Message : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleOrderTypeFilter = (id: number) => {
    const code = productTypes.find((type) => type.Id === id)?.Code!;

    const newOrderTypes = orderTypes.filter((type) => {
      if (code === LABELS.FRAME_CODE)
        return type.Code === LABELS.ORDER_TYPES_CODES.OTC || type.Code === LABELS.ORDER_TYPES_CODES.SPECTACLE;
      if (code === LABELS.CONTACT_LENS_CODE) return type.Code === LABELS.ORDER_TYPES_CODES.CONTACT_LENS;
      if (code === LABELS.OTC_CODE) return type.Code === LABELS.ORDER_TYPES_CODES.OTC;
      if (code === LABELS.EXAM_CODE) return type.Code === LABELS.ORDER_TYPES_CODES.EXAM;
      if (code === LABELS.LOYALTY_PROGRAM_CODE) return type.Code === LABELS.ORDER_TYPES_CODES.LOYALTY_CLUB;
      else return type.Code === LABELS.ORDER_TYPES_CODES.SPECTACLE;
    });

    setFilteredOrderTypes(newOrderTypes);
  };

  const isFrameSelected = (productTypeId: number) => {
    const selectedCode = productTypes.find((productType) => productType.Id === productTypeId)?.Code as string;
    return selectedCode === LABELS.FRAME_CODE;
  };

  const isContactLensSelected = (productTypeId: number) => {
    const selectedCode = productTypes.find((productType) => productType.Id === productTypeId)?.Code as string;
    return selectedCode === LABELS.CONTACT_LENS_CODE;
  };

  useEffect(() => {
    getProductTypeDropdown()
      .then((data) => {
        setProductTypes(data.data.Result);
      })
      .catch((err) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
    getOrderTypeDropdown()
      .then((data) => {
        setOrderTypes(data.data.Result);
        setFilteredOrderTypes(data.data.Result);
      })
      .catch((err) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
    getProductGroupDropdown()
      .then((data) => {
        setProductGroups(data.data.Result);
        setProductGroupDropdown(data.data.Result);
      })
      .catch((err) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
    getDiscountTypeDropdown()
      .then((data) => {
        setDiscountTypes(data.data.Result);
      })
      .catch((err) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
    getRuleDropdown(selectedLoyaltyClubId, selectedId)
      .then((data) => {
        setRules(data.data.Result);
      })
      .catch((err) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
    getFrameCategorySelectOptions();
    getContactLensSupplyTypeSelectOptions();
  }, []);

  const getRedemptionRulesDetails = async () => {
    let data: RedemptionRuleDetailAPI;
    try {
      if (historyMode && version) data = await getRedemptionRuleHistoryDetails(selectedId, version);
      else data = await getRedemptionRuleDetails(selectedId);

      const details = data.data.Result;
      setFormData((prev) => {
        const newFormData = {
          ...prev,
          productTypeId: details.ProductTypeId,
          orderTypeId: details.OrderTypeId,
          isSunGlass: details.IsSunGlass,
          mustExistToRedeem: details.MustExistToRedeem,
          validityPeriodInDays: details.ValidityPeriodInDays,
          waitingPeriodInDays: details.WaitingPeriodInDays,
          mustBeAppliedOnOrderGroupPurchasePrice: details.MustBeAppliedOnOrderGroupPurchasePrice,
          minQty: details.MinQty,
          maxQty: details.MaxQty,
          discountValue: details.DiscountValue,
          mustRedeemWithRuleIdInSameOrder: details.MustRedeemWithRuleIdInSameOrder ?? 0,
          productGroupId: details.ProductGroupId ?? 0,
          discountTypeId: details.DiscountTypeId,
          masterProduct: details.MasterProductId,
          productVariantId: details.ProductVariantId,
        };
        newFormData.clSupplyTypeId = details.ClSupplyTypeId ?? 0;
        newFormData.frameCategoryId = details.FrameCategoryId ?? 0;
        return newFormData;
      });
      if (details.MasterProductId) {
        setMasterProductSearchTerm(details.MasterProduct);
        setMasterProductSelectedOption({ Code: details.MasterProduct, Id: details.MasterProductId, Description: "" });
      }
      if (details.ProductVariantId) {
        setProductVariantSearchTerm(details.ProductVariant);
        setProductVariantSelectedOption({
          ProductName: details.ProductVariant,
          Id: details.ProductVariantId,
          Color: "",
          MasterProductId: 0,
          ProductTypeId: 0,
          VariantNumber: "",
        });
      }
    } catch (err: any) {
      const errorMessage = (err as AxiosError).message
        ? (err as AxiosError).message
        : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
      showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
    }
  };

  useEffect(() => {
    if (!editMode && !historyMode) return;
    getRedemptionRulesDetails();
  }, []);

  useEffect(() => {
    if (
      !debouncedMasterProductSearchTerm ||
      debouncedMasterProductSearchTerm.length < 3 ||
      masterProductSelectedOption?.Code === debouncedMasterProductSearchTerm
    )
      return;
    setAutoCompleteMasterProductLoading(true);
    getMasterProductSearch(formData.productTypeId, debouncedMasterProductSearchTerm)
      .then((data) => setAutoCompleteMasterProductOptions(data.data.Result))
      .catch((err: any) => {
        if (err.response.status === 404) setAutoCompleteMasterProductOptions([]);
        else {
          const errorMessage = (err as AxiosError).message
            ? (err as AxiosError).message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        }
      })
      .finally(() => setAutoCompleteMasterProductLoading(false));
  }, [debouncedMasterProductSearchTerm]);

  useEffect(() => {
    if (
      !debouncedProductVariantSearchTerm ||
      debouncedProductVariantSearchTerm.length < 3 ||
      debouncedProductVariantSearchTerm === productVariantSelectedOption?.ProductName
    )
      return;
    setAutoCompleteProductVariantLoading(true);
    getProductVariantSearch(formData.productTypeId, debouncedProductVariantSearchTerm)
      .then((data) => setAutoCompleteProductVariantOptions(data.data.Result.Data))
      .catch((err: any) => {
        if (err.response.status === 404) setAutoCompleteProductVariantOptions([]);
        else {
          const errorMessage = (err as AxiosError).message
            ? (err as AxiosError).message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        }
      })
      .finally(() => setAutoCompleteProductVariantLoading(false));
  }, [debouncedProductVariantSearchTerm]);

  const handleErrors = () => {
    {
      let isError = false;
      const newErrors = {
        productTypeId: false,
        masterProductId: false,
        productVariantId: false,
        orderTypeId: false,
        discountTypeId: false,
        discountValue: false,
        isSunGlass: false,
        minQty: false,
        mustBeAppliedOnOrderGroupPurchasePrice: false,
        mustExistToRedeem: false,
        validityPeriodInDays: false,
        waitingPeriodInDays: false,
      };

      if (formData.productTypeId === 0) newErrors.productTypeId = true;
      if (formData.orderTypeId === 0) newErrors.orderTypeId = true;
      if (formData.discountTypeId === 0) newErrors.discountTypeId = true;
      if (isNaN(formData.discountValue)) newErrors.discountValue = true;

      Object.values(newErrors).forEach((val) => {
        if (val) isError = true;
      });

      setErrors(newErrors);
      return isError;
    }
  };

  const getDiscountCode = (id: number) => {
    const selectedCode = discountTypes.find((type) => type.Id === id)?.Code as string;
    return selectedCode;
  };

  const handleDiscountMaxValue = (id: number) => {
    if (id === 0) return;
    const selectedCode = getDiscountCode(id);
    if (selectedCode === LABELS.DISCOUNT_PERCENTAGE_CODE || selectedCode === LABELS.DISCOUNT_PERCENT_OF_ORIGINAL_MAX_RETAIL_CODE)
      setMaxDiscoutValue(100);
    else setMaxDiscoutValue(100000);
  };

  const handleAdd = () => {
    const isErrors = handleErrors();
    if (isErrors) return;
    const data: AddRedemptionRuleDTO = {
      LoyaltyClubDetailId: selectedLoyaltyClubId,
      DiscountTypeId: formData.discountTypeId,
      DiscountValue: formData.discountValue,
      IsSunGlass: formData.isSunGlass,
      MaxQty: formData.maxQty,
      MustExistToRedeem: formData.mustExistToRedeem,
      OrderTypeId: formData.orderTypeId,
      MustBeAppliedOnOrderGroupPurchasePrice: formData.mustBeAppliedOnOrderGroupPurchasePrice,
      ProductTypeId: formData.productTypeId,
      ValidityPeriodInDays: formData.validityPeriodInDays,
      WaitingPeriodInDays: formData.waitingPeriodInDays,
      MasterProductId: formData.masterProduct !== 0 ? formData.masterProduct : null,
      ProductVariantId: formData.productVariantId !== 0 ? formData.productVariantId : null,
    };
    if (formData.productGroupId !== 0) data.ProductGroupId = formData.productGroupId;
    if (formData.mustRedeemWithRuleIdInSameOrder !== 0)
      data.MustRedeemWithRuleIdInSameOrder = formData.mustRedeemWithRuleIdInSameOrder;
    if (isContactLensSelected(formData.productTypeId)) data.ClSupplyTypeId = formData.clSupplyTypeId;
    if (isFrameSelected(formData.productTypeId)) data.FrameCategoryId = formData.frameCategoryId;

    addRedemptionRule(data)
      .then((data) => {
        showSnackBar(LABELS.ADD_REDEMPTION_SUCCESS, SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor);
        getRedemptionRulesData();
        handleCloseModal();
      })
      .catch((err: any) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const handleEdit = (applyToPastLc: boolean) => {
    const isErrors = handleErrors();
    if (isErrors) return;
    const data: EditRedemptionRuleDTO = {
      Id: selectedId,
      DiscountTypeId: formData.discountTypeId,
      DiscountValue: formData.discountValue,
      IsSunGlass: formData.isSunGlass,
      MaxQty: formData.maxQty,
      MustExistToRedeem: formData.mustExistToRedeem,
      OrderTypeId: formData.orderTypeId,
      MustBeAppliedOnOrderGroupPurchasePrice: formData.mustBeAppliedOnOrderGroupPurchasePrice,
      ProductTypeId: formData.productTypeId,
      ValidityPeriodInDays: formData.validityPeriodInDays,
      WaitingPeriodInDays: formData.waitingPeriodInDays,
      ApplyToPastLc: applyToPastLc,
      MasterProductId: formData.masterProduct !== 0 ? formData.masterProduct : null,
      ProductVariantId: formData.productVariantId !== 0 ? formData.productVariantId : null,
    };
    if (formData.productGroupId !== 0) data.ProductGroupId = formData.productGroupId;
    if (formData.mustRedeemWithRuleIdInSameOrder !== 0)
      data.MustRedeemWithRuleIdInSameOrder = formData.mustRedeemWithRuleIdInSameOrder;
    if (isContactLensSelected(formData.productTypeId)) data.ClSupplyTypeId = formData.clSupplyTypeId;
    if (isFrameSelected(formData.productTypeId)) data.FrameCategoryId = formData.frameCategoryId;

    updateRedemptionRule(data)
      .then((data) => {
        showSnackBar(LABELS.EDIT_REDEMPTION_SUCCESS, SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor);
        getRedemptionRulesData();
        handleCloseModal();
      })
      .catch((err: any) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };
  const handleProductGroupDropdown = (productTypeId: number) => {
    const selectedProductTypeCode = productTypes.find((type) => type.Id === productTypeId)?.Code as string;
    const newProductGroupDropdown = productGroups.filter((group) => group.ProductTypeCode === selectedProductTypeCode);
    setProductGroupDropdown(newProductGroupDropdown);
  };

  return (
    <div className={styles.container}>
      <Box className={styles.modalHeader}>
        <Typography className={styles.modalHeading} variant="h6" component="h4">
          {editMode ? (historyMode ? "Redemption Rule" : "Edit Redemption Rule") : "Add Redemption Rule"}
        </Typography>
        <Button className={styles.crossBtn} data-testid="add-store-modal-close-button" onClick={handleCloseModal}>
          <IconSVG width="16" height="16" viewBox="0 0 16 16" fill="var(--black)" name="modal_cross" />
        </Button>
      </Box>
      <div className={styles.contactForm}>
        <Box component="form" className={styles.formContainer} noValidate data-testid="add-new-store-address-form">
          <div className={styles.formAddressInputs}>
            <Box className={styles.fieldWrapper}>
              <InputLabel className={styles.inputLabel} htmlFor="productType">
                Product Type *
              </InputLabel>
              <Select
                labelId="productType"
                id="productType"
                name="productType"
                disabled={historyMode}
                required
                className={`${styles.selectInput}  ${historyMode ? styles.disabled : ""}`}
                value={formData.productTypeId}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    productTypeId: parseInt(e.target.value.toString()),
                    orderTypeId: 0,
                    productGroupId: 0,
                    masterProduct: 0,
                  });
                  setErrors({ ...errors, productTypeId: false });
                  setAutoCompleteMasterProductOptions([]);
                  setMasterProductSelectedOption(undefined);
                  setMasterProductSearchTerm("");
                }}
                error={errors.productTypeId}
              >
                <MenuItem value="0" disabled>
                  {"Select Product Type"}
                </MenuItem>
                {productTypes?.map((type) => {
                  return (
                    <MenuItem value={type.Id} key={type.Id}>
                      {type.Description}
                    </MenuItem>
                  );
                })}
              </Select>
              {errors.productTypeId && (
                <FormHelperText className={styles.errorHelperText}>{LABELS.MANDATORY_ERROR}</FormHelperText>
              )}
            </Box>
            <Box className={styles.fieldWrapper}>
              <InputLabel className={styles.inputLabel} htmlFor="addNewStoreLabType">
                Product Group
              </InputLabel>
              <Select
                labelId="addNewStoreLabType"
                id="addNewStoreLabType"
                name="labTypeId"
                disabled={historyMode}
                required
                className={`${styles.selectInput}  ${historyMode ? styles.disabled : ""}`}
                onFocus={() => {
                  if (formData.productTypeId !== 0) handleProductGroupDropdown(formData.productTypeId);
                }}
                value={formData.productGroupId}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    productGroupId: parseInt(e.target.value as string),
                  });
                }}
              >
                <MenuItem value="0">{"Select Product Group"}</MenuItem>
                {productGroupDropdown?.map((type) => {
                  return (
                    <MenuItem value={type.ProductGroupId} key={type.ProductGroupId}>
                      {type.ProductGroupDescription}
                    </MenuItem>
                  );
                })}
              </Select>
            </Box>
          </div>
          <div className={styles.formAddressInputs}>
            {isFrameSelected(formData.productTypeId) && (
              <Box className={styles.fieldWrapper}>
                <InputLabel className={styles.inputLabel} htmlFor="frameCategory">
                  Frame Category
                </InputLabel>
                <Select
                  labelId="frameCategory"
                  id="frameCategory"
                  name="frameCategory"
                  disabled={historyMode}
                  required
                  className={`${styles.selectInput}  ${historyMode ? styles.disabled : ""}`}
                  value={formData.frameCategoryId}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      frameCategoryId: parseInt(e.target.value as string),
                    });
                  }}
                >
                  <MenuItem value="0" disabled>
                    {"Select Frame Category"}
                  </MenuItem>
                  {frameCategoryOptions?.map((type) => {
                    return (
                      <MenuItem value={type.Id} key={type.Id}>
                        {type.Description}
                      </MenuItem>
                    );
                  })}
                </Select>
              </Box>
            )}
            {isContactLensSelected(formData.productTypeId) && (
              <Box className={styles.fieldWrapper}>
                <InputLabel className={styles.inputLabel} htmlFor="contactLensCategory">
                  Contact Lens Category
                </InputLabel>
                <Select
                  labelId="contactLensCategory"
                  id="contactLensCategory"
                  name="contactLensCategory"
                  disabled={historyMode}
                  required
                  className={`${styles.selectInput}  ${historyMode ? styles.disabled : ""}`}
                  value={formData.clSupplyTypeId}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      clSupplyTypeId: parseInt(e.target.value as string),
                    });
                  }}
                >
                  <MenuItem value="0" disabled>
                    {"Select Contact Lens Category"}
                  </MenuItem>
                  {contactLensCategoryOptions?.map((type) => {
                    return (
                      <MenuItem value={type.Id} key={type.Id}>
                        {type.Description}
                      </MenuItem>
                    );
                  })}
                </Select>
              </Box>
            )}
            <Box className={styles.fieldWrapper}></Box>
          </div>
          <div className={styles.formAddressInputs}>
            <Box className={`${styles.fieldWrapper} ${styles.searchBox}`}>
              <InputLabel className={styles.inputLabel} htmlFor="addNewStorePrimaryAddressLongitude">
                Master Product
              </InputLabel>
              {!historyMode && (
                <Autocomplete
                  options={autoCompleteMasterProductOptions}
                  getOptionLabel={(option) => option.Code}
                  loading={autoCompleteMasterProductLoading}
                  disableClearable
                  disabled={historyMode}
                  inputValue={masterProductSearchTerm}
                  onInputChange={(e, newValue, reason) => {
                    if (reason === "reset") {
                      return;
                    }
                    if (newValue === "") {
                      setAutoCompleteMasterProductOptions([]);
                      setMasterProductSelectedOption(undefined);
                      setFormData({ ...formData, masterProduct: 0 });
                    }
                    setMasterProductSearchTerm(newValue);
                  }}
                  onChange={(e, value) => {
                    if (value === null) return;
                    setFormData({ ...formData, masterProduct: value.Id });
                    setMasterProductSelectedOption(
                      autoCompleteMasterProductOptions.filter((option) => option.Id === value.Id)[0]
                    );
                    setMasterProductSearchTerm(value.Code);
                  }}
                  value={masterProductSelectedOption}
                  PaperComponent={(props) => <Box className={styles.autoCompleteBox}>{props.children}</Box>}
                  renderInput={(params) => (
                    <CustomTextField
                      {...params}
                      margin="normal"
                      placeholder="Enter description"
                      disabled={formData.productTypeId === 0}
                      fullWidth
                      className={`${styles.textInput}  ${historyMode ? styles.disabled : ""}`}
                    />
                  )}
                />
              )}
              {historyMode && (
                <TextField
                  margin="normal"
                  fullWidth
                  disabled={true}
                  type="text"
                  className={`${styles.textInput}  ${historyMode ? styles.disabled : ""}`}
                  value={masterProductSearchTerm}
                />
              )}
            </Box>
            <Box className={`${styles.fieldWrapper} ${styles.searchBox}`}>
              <InputLabel className={styles.inputLabel} htmlFor="addNewStorePrimaryAddressLongitude">
                Product Variant
              </InputLabel>
              {!historyMode && (
                <Autocomplete
                  options={autoCompleteProductVariantOptions}
                  disableClearable
                  getOptionLabel={(option) => option.ProductName}
                  loading={autoCompleteProductVariantLoading}
                  disabled={historyMode}
                  inputValue={productVariantSearchTerm}
                  onInputChange={(e, newValue, reason) => {
                    if (reason === "reset") {
                      return;
                    }
                    if (newValue === "") {
                      setAutoCompleteProductVariantOptions([]);
                      setProductVariantSelectedOption(undefined);
                      setFormData({ ...formData, productVariantId: 0 });
                    }
                    setProductVariantSearchTerm(newValue);
                  }}
                  onChange={(e, value) => {
                    if (value === null) return;
                    setFormData({ ...formData, productVariantId: value.Id });
                    setProductVariantSelectedOption(
                      autoCompleteProductVariantOptions.filter((option) => option.Id === value.Id)[0]
                    );
                    setProductVariantSearchTerm(value.ProductName);
                  }}
                  value={productVariantSelectedOption}
                  PaperComponent={(props) => <Box className={styles.autoCompleteBox}>{props.children}</Box>}
                  renderInput={(params) => (
                    <CustomTextField
                      {...params}
                      margin="normal"
                      placeholder="Enter description"
                      disabled={formData.productTypeId === 0}
                      fullWidth
                      className={`${styles.textInput}  ${historyMode ? styles.disabled : ""}`}
                    />
                  )}
                />
              )}
              {historyMode && (
                <TextField
                  margin="normal"
                  fullWidth
                  disabled={true}
                  type="text"
                  className={`${styles.textInput}  ${historyMode ? styles.disabled : ""}`}
                  value={productVariantSearchTerm}
                />
              )}
            </Box>
          </div>
          <div className={styles.formAddressInputs}>
            <Box className={styles.fieldWrapper}>
              <InputLabel className={styles.inputLabel} htmlFor="orderType">
                Order Type *
              </InputLabel>
              <Select
                labelId="orderType"
                id="orderType"
                name="orderTypeId"
                disabled={historyMode}
                required
                onFocus={() => {
                  if (formData.productTypeId !== 0) handleOrderTypeFilter(formData.productTypeId);
                }}
                className={`${styles.selectInput}  ${historyMode ? styles.disabled : ""}`}
                value={formData.orderTypeId}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    orderTypeId: parseInt(e.target.value as string),
                  });
                  setErrors({ ...errors, orderTypeId: false });
                }}
                error={errors.orderTypeId}
              >
                <MenuItem value="0" disabled>
                  {"Select Order Type"}
                </MenuItem>
                {filteredOrderTypes?.map((type) => {
                  return (
                    <MenuItem value={type.Id} key={type.Id}>
                      {type.Code} - {type.Description}
                    </MenuItem>
                  );
                })}
              </Select>
              {errors.orderTypeId && <FormHelperText className={styles.errorHelperText}>{LABELS.MANDATORY_ERROR}</FormHelperText>}
            </Box>
            <Box className={styles.fieldWrapper}>
              <InputLabel className={styles.inputLabel} htmlFor="redemptionQty">
                Redemption Qty
              </InputLabel>
              <TextField
                margin="normal"
                fullWidth
                id="redemptionQty"
                placeholder={"Redemption Qty"}
                name="redemptionQty"
                disabled={historyMode}
                type="text"
                inputProps={{
                  pattern: "[0-9]*",
                }}
                onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                  e.target.value = e.target.value.replace(/[^0-9]/g, "");
                }}
                className={`${styles.textInput}  ${historyMode ? styles.disabled : ""}`}
                value={formData.maxQty}
                onChange={(e) => {
                  if (
                    parseInt(e.target.value) < 0 ||
                    parseInt(e.target.value) > 1000000000 ||
                    (e.target.value !== "" && isNaN(parseInt(e.target.value)))
                  )
                    return;
                  setFormData({
                    ...formData,
                    maxQty: e.target.value !== "" ? parseInt(e.target.value) : null,
                  });
                }}
              />
            </Box>
          </div>
          <div className={styles.formAddressInputs}>
            <Box className={styles.fieldWrapper}>
              <InputLabel className={styles.inputLabel} htmlFor="discountType">
                Discount Type *
              </InputLabel>
              <Select
                labelId="discountType"
                id="discountType"
                name="discountTypeId"
                disabled={historyMode}
                required
                className={`${styles.selectInput}  ${historyMode ? styles.disabled : ""}`}
                value={formData.discountTypeId}
                onChange={(e) => {
                  let newDiscountValue = formData.discountValue;
                  if (
                    getDiscountCode(parseInt(e.target.value as string)) === LABELS.DISCOUNT_PERCENTAGE_CODE ||
                    getDiscountCode(parseInt(e.target.value as string)) === LABELS.DISCOUNT_PERCENT_OF_ORIGINAL_MAX_RETAIL_CODE
                  ) {
                    newDiscountValue = newDiscountValue > 100 ? 0 : newDiscountValue;
                  }
                  setFormData({
                    ...formData,
                    discountTypeId: parseInt(e.target.value as string),
                    discountValue: newDiscountValue,
                  });
                  setErrors({ ...errors, discountTypeId: false });
                }}
                error={errors.discountTypeId}
              >
                <MenuItem value="0" disabled>
                  {"Select Discount Type"}
                </MenuItem>
                {discountTypes?.map((type) => {
                  return (
                    <MenuItem value={type.Id} key={type.Id}>
                      {type.Description}
                    </MenuItem>
                  );
                })}
              </Select>
              {errors.discountTypeId && (
                <FormHelperText className={styles.errorHelperText}>{LABELS.MANDATORY_ERROR}</FormHelperText>
              )}
            </Box>
            <Box className={styles.fieldWrapper}>
              <InputLabel className={styles.inputLabel} htmlFor="discountValue">
                Discount Value *
              </InputLabel>
              <TextField
                margin="normal"
                fullWidth
                id="discountValue"
                placeholder={"Discount Value *"}
                name="discount-value"
                disabled={historyMode}
                type="text"
                inputProps={{
                  pattern: "[0-9]*",
                }}
                className={`${styles.textInput}  ${historyMode ? styles.disabled : ""}`}
                value={formData.discountValue}
                onFocus={() => handleDiscountMaxValue(formData.discountTypeId)}
                onChange={(e) => {
                  if (parseInt(e.target.value) < 0 || parseInt(e.target.value) > maxDiscountValue) return;
                  setFormData({
                    ...formData,
                    discountValue: e.target.value !== "" ? parseInt(e.target.value) : 0,
                  });
                  setErrors({ ...errors, discountValue: false });
                }}
                error={errors.discountValue}
                helperText={errors.discountValue && LABELS.MANDATORY_ERROR}
              />
            </Box>
          </div>
          <div className={styles.formAddressInputs}>
            <Box className={styles.fieldWrapper}>
              <InputLabel className={styles.inputLabel} htmlFor="validityPeriodInDays">
                Validity Period In Days
              </InputLabel>
              <TextField
                margin="normal"
                fullWidth
                id="validityPeriodInDays"
                placeholder={"Validity Period In Days"}
                name="validityPeriodInDays"
                disabled={historyMode}
                type="text"
                inputProps={{
                  pattern: "[0-9]*",
                }}
                className={`${styles.textInput}  ${historyMode ? styles.disabled : ""}`}
                value={formData.validityPeriodInDays}
                onChange={(e) => {
                  if (parseInt(e.target.value) < 0 || parseInt(e.target.value) > 999) return;
                  setFormData({
                    ...formData,
                    validityPeriodInDays: e.target.value !== "" ? parseInt(e.target.value) : 0,
                  });
                }}
              />
            </Box>
            <Box className={styles.fieldWrapper}>
              <InputLabel className={styles.inputLabel} htmlFor="waitingPeriodInDays">
                Waiting Period In Days
              </InputLabel>
              <TextField
                margin="normal"
                fullWidth
                id="waitingPeriodInDays"
                placeholder={"Waiting Period In Days"}
                name="waiting-period-in-days"
                disabled={historyMode}
                type="text"
                inputProps={{
                  pattern: "[0-9]*",
                }}
                className={`${styles.textInput}  ${historyMode ? styles.disabled : ""}`}
                value={formData.waitingPeriodInDays}
                onChange={(e) => {
                  if (parseInt(e.target.value) < 0 || parseInt(e.target.value) > 999) return;
                  setFormData({
                    ...formData,
                    waitingPeriodInDays: e.target.value !== "" ? parseInt(e.target.value) : 0,
                  });
                }}
              />
            </Box>
          </div>
          <div className={styles.formAddressInputs}>
            <Box className={styles.fieldWrapper}>
              <Box className={styles.checkBox}>
                <FormControlLabel
                  className={styles.checkBoxLabel}
                  label={<span className={styles.checkBoxLabelText}>Is Mandatory</span>}
                  labelPlacement="end"
                  control={
                    <Checkbox
                      name="mustExistToRedeem"
                      id="mustExistToRedeem"
                      checked={formData.mustExistToRedeem}
                      disabled={historyMode}
                      onChange={() =>
                        setFormData({
                          ...formData,
                          mustExistToRedeem: !formData.mustExistToRedeem,
                        })
                      }
                      className={styles.checkBox}
                    />
                  }
                />
                <FormControlLabel
                  className={styles.checkBoxLabel}
                  label={<span className={styles.checkBoxLabelText}>Must be applied on order group purchase price</span>}
                  labelPlacement="end"
                  control={
                    <Checkbox
                      name="mustBeAppliedOnOrderGroupPurchasePrice"
                      id="mustBeAppliedOnOrderGroupPurchasePrice"
                      checked={formData.mustBeAppliedOnOrderGroupPurchasePrice}
                      disabled={historyMode}
                      onChange={() =>
                        setFormData({
                          ...formData,
                          mustBeAppliedOnOrderGroupPurchasePrice: !formData.mustBeAppliedOnOrderGroupPurchasePrice,
                        })
                      }
                      className={styles.checkBox}
                    />
                  }
                />
              </Box>
            </Box>
            <Box className={styles.fieldWrapper}>
              <InputLabel className={styles.inputLabel} htmlFor="mustRedeemWithRuleIdInSameOrder">
                Should redeem with rule
              </InputLabel>
              <Select
                labelId="mustRedeemWithRuleIdInSameOrder"
                id="mustRedeemWithRuleIdInSameOrder"
                name="mustRedeemWithRuleIdInSameOrder"
                disabled={historyMode}
                required
                className={`${styles.selectInput}  ${historyMode ? styles.disabled : ""}`}
                value={formData.mustRedeemWithRuleIdInSameOrder}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    mustRedeemWithRuleIdInSameOrder: parseInt(e.target.value as string),
                  });
                }}
              >
                <MenuItem value={0}>{"Select Rule"}</MenuItem>
                {rules?.map((rule) => {
                  return (
                    <MenuItem value={rule.Id} key={rule.Id}>
                      {rule.Description}
                    </MenuItem>
                  );
                })}
              </Select>
            </Box>
          </div>
          {editMode && !historyMode && (
            <Button
              onClick={() => setShowApplyToPastLCConfirmation(true)}
              className={`${styles.updateButton} rightAlignedActionBtn`}
              data-testid="add-new-store-modal-open-button"
            >
              {LABELS.UPDATE}
            </Button>
          )}
          {!editMode && !historyMode && (
            <Button
              onClick={handleAdd}
              className={`${styles.updateButton} rightAlignedActionBtn`}
              data-testid="add-new-store-modal-open-button"
            >
              {LABELS.ADD}
            </Button>
          )}
        </Box>
      </div>
      <ConfirmationModal
        content={LABELS.APPLY_PAST_MESSAGE}
        open={showApplyToPastLCConfirmation}
        handleClose={() => {
          handleEdit(false);
          setShowApplyToPastLCConfirmation(false);
        }}
        performAction={() => {
          setShowApplyToPastLCConfirmation(false);
          handleEdit(true);
        }}
        Id={1}
        btnOneText="NO"
        btnTwoText="YES"
      />
    </div>
  );
};

export default AddEditRedemptionRulesModal;
