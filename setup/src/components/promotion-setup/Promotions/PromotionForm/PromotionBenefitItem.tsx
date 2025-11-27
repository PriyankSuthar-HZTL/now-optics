import {
  APPLY_TYPE_CODE_ALL_ELIGIBLE,
  CONTACT_LENS_PRODUCT_TYPE_CODE,
  FRAME_PRODUCT_TYPE_CODE,
  PromotionFormConstants,
} from "@/constants/PromotionSetup.constants";
import { FormValues } from "@/types/PromotionSetup.types";
import { SelectOption } from "@/types/Store.types";
import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  SelectChangeEvent,
  TextField,
} from "@mui/material";
import style from "./PromotionForm.module.scss";
import Image from "next/image";
import { useState, useEffect } from "react";
import searchIcon from "../../../../../../assets/images/Icons/search.svg";
import { useDebounce } from "@/hooks/useDebounce";
import {
  GetMasterProductDropdown,
  GetProductVariantDropdown,
} from "@/service/promotionsSetup.service";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import minusCircleOutlineIcon from "../../../../../../assets/Images/icons/minusCircleOutlineIcon.svg";

const PromotionBenefitItem = (props: {
  pbItem: FormValues["promotionBenefits"][0];
  formValues: FormValues;
  setFormValues: React.Dispatch<React.SetStateAction<FormValues>>;
  handleSelectChange: (
    e: SelectChangeEvent<string>,
    i: number,
    isNew: boolean
  ) => void;
  handleAutocompleteSelectChange: (
    fieldName: keyof (typeof formValues)["promotionBenefits"][0],
    value: number,
    id: number,
    isNew: boolean
  ) => void;
  handleTextFieldChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    i: number,
    isNew: boolean
  ) => void;
  handleRemovePromotionBenefitItem: (id: number, isNew: boolean) => void;
  handleCheckboxChange: (
    e: React.ChangeEvent<HTMLInputElement>,
    id: number,
    isNew: boolean
  ) => void;
  handleRadioChange: (
    e: React.ChangeEvent<HTMLInputElement>,
    id: number,
    isNew: boolean
  ) => void;
  initialMasterProductSelectOptions: SelectOption[];
  initialProductVariantSelectOptions: SelectOption[];
  handleMultipleSelectType2Change: (
    fieldName: keyof (typeof formValues)["promotionBenefits"][0],
    value: number[],
    id: number,
    isNew: boolean
  ) => void;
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
    pbItem,
    formValues,
    setFormValues,
    handleSelectChange,
    handleAutocompleteSelectChange,
    handleTextFieldChange,
    handleRemovePromotionBenefitItem,
    handleCheckboxChange,
    handleRadioChange,
    handleMultipleSelectType2Change,
    initialMasterProductSelectOptions,
    initialProductVariantSelectOptions,
    discountTypeSelectOptions,
    orderTypeSelectOptions,
    productTypeSelectOptions,
    frameCategorySelectOptions,
    contactLensSupplyTypeSelectOptions,
    productGroupSelectOptions,
    applyTypeSelectOptions,
  } = props;
  const [masterProductSelectOptions, setMasterProductSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [productVariantSelectOptions, setProductVariantSelectOptions] =
    useState<SelectOption[]>([]);

  const [
    excludeMasterProductSelectOptions,
    setExcludeMasterProductSelectOptions,
  ] = useState<SelectOption[]>([]);
  const [
    excludeProductVariantSelectOptions,
    setExcludeProductVariantSelectOptions,
  ] = useState<SelectOption[]>([]);

  const [isMasterProductSelectLoading, setIsMasterProductSelectLoading] =
    useState<boolean>(false);
  const [masterProductInputValue, setMasterProductInputValue] =
    useState<string>("");
  const masterProductInputValueDebounced = useDebounce(
    masterProductInputValue,
    500
  );

  const [isProductVariantSelectLoading, setIsProductVariantSelectLoading] =
    useState<boolean>(false);
  const [productVariantInputValue, setProductVariantInputValue] =
    useState<string>("");
  const productVariantInputValueDebounced = useDebounce(
    productVariantInputValue,
    500
  );

  const [
    isExcludeMasterProductSelectLoading,
    setIsExcludeMasterProductSelectLoading,
  ] = useState<boolean>(false);
  const [excludeMasterProductInputValue, setExcludeMasterProductInputValue] =
    useState<string>("");
  const excludeMasterProductInputValueDebounced = useDebounce(
    excludeMasterProductInputValue,
    500
  );

  const [
    isExcludeProductVariantSelectLoading,
    setIsExcludeProductVariantSelectLoading,
  ] = useState<boolean>(false);
  const [excludeProductVariantInputValue, setExcludeProductVariantInputValue] =
    useState<string>("");
  const excludeProductVariantInputValueDebounced = useDebounce(
    excludeProductVariantInputValue,
    500
  );

  const handleMasterProductInputChange = (
    inputValue: string,
    id: number,
    isNew: boolean
  ) => {
    setMasterProductInputValue(inputValue);
  };

  const handleProductVariantInputChange = (
    inputValue: string,
    id: number,
    isNew: boolean
  ) => {
    setProductVariantInputValue(inputValue);
  };

  const handleExcludeMasterProductInputChange = (
    inputValue: string,
    id: number,
    isNew: boolean
  ) => {
    setExcludeMasterProductInputValue(inputValue);
  };

  const handleExcludeProductVariantInputChange = (
    inputValue: string,
    id: number,
    isNew: boolean
  ) => {
    setExcludeProductVariantInputValue(inputValue);
  };

  const getMasterProductSelectOprions = async (
    productTypeId: number,
    inputString: string
  ) => {
    setIsMasterProductSelectLoading(true);
    GetMasterProductDropdown(productTypeId, inputString)
      .then((res) => {
        const data = res?.data?.Result;
        setMasterProductSelectOptions([
          ...data,
          ...masterProductSelectOptions.filter((item: SelectOption) => {
            return pbItem.masterProductId.value === item.Id;
          }),
        ]);
        setIsMasterProductSelectLoading(false);
      })
      .catch((err) => {
        setMasterProductSelectOptions([
          ...masterProductSelectOptions.filter((item: SelectOption) => {
            return item.Id === pbItem.masterProductId.value;
          }),
        ]);
        setIsMasterProductSelectLoading(false);
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getProductVariantSelectOprions = async (
    productTypeId: number,
    inputString: string
  ) => {
    setIsProductVariantSelectLoading(true);
    GetProductVariantDropdown(productTypeId, inputString)
      .then((res) => {
        const data = res?.data?.Result?.Data;
        setProductVariantSelectOptions([
          ...data.map((item: { Id: number; VariantNumber: string }) => {
            return {
              Id: item.Id,
              Code: item.VariantNumber,
              Description: item.VariantNumber,
            };
          }),
          ...productVariantSelectOptions.filter((item: SelectOption) => {
            return pbItem.productVariantId.value === item.Id;
          }),
        ]);
        setIsProductVariantSelectLoading(false);
      })
      .catch((err) => {
        setProductVariantSelectOptions([
          ...productVariantSelectOptions.filter((item: SelectOption) => {
            return item.Id === pbItem.productVariantId.value;
          }),
        ]);
        setIsProductVariantSelectLoading(false);
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getExcludeMasterProductSelectOprions = async (
    productTypeId: number,
    inputString: string
  ) => {
    setIsExcludeMasterProductSelectLoading(true);
    GetMasterProductDropdown(productTypeId, inputString)
      .then((res) => {
        const data = res?.data?.Result;
        setExcludeMasterProductSelectOptions([
          ...data,
          ...excludeMasterProductSelectOptions.filter((item: SelectOption) => {
            return pbItem.excludedMasterProductId.value.includes(item.Id);
          }),
        ]);
        setIsExcludeMasterProductSelectLoading(false);
      })
      .catch((err) => {
        setExcludeMasterProductSelectOptions([
          ...excludeMasterProductSelectOptions.filter((item: SelectOption) => {
            return pbItem.excludedMasterProductId.value.includes(item.Id);
          }),
        ]);

        setIsExcludeMasterProductSelectLoading(false);
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getExcludeProductVariantSelectOprions = async (
    productTypeId: number,
    inputString: string
  ) => {
    setIsExcludeProductVariantSelectLoading(true);
    GetProductVariantDropdown(productTypeId, inputString)
      .then((res) => {
        const data = res?.data?.Result?.Data;
        setExcludeProductVariantSelectOptions([
          ...data.map((item: { Id: number; VariantNumber: string }) => {
            return {
              Id: item.Id,
              Code: item.VariantNumber,
              Description: item.VariantNumber,
            };
          }),
          ...productVariantSelectOptions.filter((item: SelectOption) => {
            return pbItem.excludedProductVariantId.value.includes(item.Id);
          }),
        ]);
        setIsExcludeProductVariantSelectLoading(false);
      })
      .catch((err) => {
        setIsExcludeProductVariantSelectLoading(false);
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    if (
      masterProductInputValue.length > 2 &&
      !masterProductSelectOptions.find(
        (item) => item.Id === pbItem.masterProductId.value
      )
    ) {
      if (pbItem.productTypeId.value) {
        getMasterProductSelectOprions(
          pbItem.productTypeId.value,
          masterProductInputValueDebounced
        );
      }
    } else {
      setMasterProductSelectOptions([
        ...masterProductSelectOptions.filter((item: SelectOption) => {
          return item.Id === pbItem.masterProductId.value;
        }),
      ]);
    }
  }, [masterProductInputValueDebounced]);

  useEffect(() => {
    if (
      productVariantInputValue.length > 2 &&
      !productVariantSelectOptions.find(
        (item) => item.Id === pbItem.productVariantId.value
      )
    ) {
      if (pbItem.productTypeId.value) {
        getProductVariantSelectOprions(
          pbItem.productTypeId.value,
          productVariantInputValueDebounced
        );
      }
    } else {
      setProductVariantSelectOptions([
        ...productVariantSelectOptions.filter((item: SelectOption) => {
          return item.Id === pbItem.productVariantId.value;
        }),
      ]);
    }
  }, [productVariantInputValueDebounced]);

  useEffect(() => {
    if (excludeMasterProductInputValue.length > 2) {
      if (pbItem.productTypeId.value) {
        getExcludeMasterProductSelectOprions(
          pbItem.productTypeId.value,
          excludeMasterProductInputValueDebounced
        );
      }
    } else {
      setExcludeMasterProductSelectOptions([
        ...excludeMasterProductSelectOptions.filter((item: SelectOption) => {
          return pbItem.excludedMasterProductId.value.includes(item.Id);
        }),
      ]);
    }
  }, [excludeMasterProductInputValueDebounced]);

  useEffect(() => {
    if (excludeProductVariantInputValue.length > 2) {
      if (pbItem.productTypeId.value) {
        getExcludeProductVariantSelectOprions(
          pbItem.productTypeId.value,
          excludeProductVariantInputValueDebounced
        );
      }
    } else {
      setExcludeProductVariantSelectOptions([
        ...excludeProductVariantSelectOptions.filter((item: SelectOption) => {
          return pbItem.excludedProductVariantId.value.includes(item.Id);
        }),
      ]);
    }
  }, [excludeProductVariantInputValueDebounced]);

  useEffect(() => {
    setMasterProductSelectOptions([
      ...initialMasterProductSelectOptions.filter((item: SelectOption) => {
        return item.Id === pbItem.masterProductId.value;
      }),
      ...masterProductSelectOptions,
    ]);
  }, [initialMasterProductSelectOptions]);

  useEffect(() => {
    setProductVariantSelectOptions([
      ...initialProductVariantSelectOptions.filter((item: SelectOption) => {
        return item.Id === pbItem.productVariantId.value;
      }),
      ...productVariantSelectOptions,
    ]);
  }, [initialProductVariantSelectOptions]);

  useEffect(() => {
    setExcludeMasterProductSelectOptions([
      ...initialMasterProductSelectOptions.filter((item: SelectOption) => {
        return pbItem.excludedMasterProductId.value?.includes(item.Id);
      }),
      ...excludeMasterProductSelectOptions,
    ]);
  }, [initialMasterProductSelectOptions]);

  useEffect(() => {
    setExcludeProductVariantSelectOptions([
      ...initialProductVariantSelectOptions.filter((item: SelectOption) => {
        return pbItem.excludedProductVariantId.value?.includes(item.Id);
      }),
      ...excludeProductVariantSelectOptions,
    ]);
  }, [initialProductVariantSelectOptions]);

  // useEffect which will reset the applyQuantity value to 1 when applyTypeId is changed to All Eligible
  useEffect(() => {
    if (
      pbItem.applyTypeId.value ===
      applyTypeSelectOptions?.find(
        (item: SelectOption) => item.Code === APPLY_TYPE_CODE_ALL_ELIGIBLE
      )?.Id
    ) {
      setFormValues((prev) => {
        return {
          ...prev,
          promotionBenefits: prev.promotionBenefits.map((item) => {
            if (
              item.id.value === pbItem.id.value &&
              item.isNew.value === pbItem.isNew.value
            ) {
              return {
                ...item,
                applyQuantity: {
                  ...item.applyQuantity,
                  value: 1,
                  error: false,
                  errorMessage: "",
                },
              };
            }
            return item;
          }),
        };
      });
    }
  }, [pbItem.applyTypeId.value]);

  return (
    <Box
      className={style.promotionBenefitItemContainer}
      key={`${pbItem.isNew ? "n" : "o"}${pbItem.id.value}`}
    >
      <Box className={style.peHeadButtonContainer}>
        {formValues.promotionBenefits.length > 1 ? (
          <Button
            className={style.tableActionButton}
            data-testid={`delete-benefit-sheet-details-button`}
            aria-label="delete button"
            onClick={() =>
              handleRemovePromotionBenefitItem(
                pbItem.id.value,
                pbItem.isNew.value
              )
            }
          >
            <Image
              src={minusCircleOutlineIcon}
              width={20}
              height={20}
              alt={"Delete"}
            />
          </Button>
        ) : null}
      </Box>
      <Box>
        <RadioGroup row name="benefit">
          <FormControlLabel
            value="totalOffPurchase"
            control={
              <Radio
                checked={pbItem.totalOffPurchase.value}
                name="totalOffPurchase"
                onChange={(e) =>
                  handleRadioChange(e, pbItem.id.value, pbItem.isNew.value)
                }
              />
            }
            label="Total Off"
            className={style.radioButtonLabel}
          />
          <FormControlLabel
            value="isProductType"
            control={
              <Radio
                checked={pbItem.isProductType.value}
                name="isProductType"
                onChange={(e) =>
                  handleRadioChange(e, pbItem.id.value, pbItem.isNew.value)
                }
              />
            }
            label="Product Type"
            className={style.radioButtonLabel}
          />
        </RadioGroup>
      </Box>
      {pbItem.isProductType.value && (
        <Box>
          <Grid container>
            <Grid item xs={6}>
              <Box className={style.formItem}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="productTypeId"
                >
                  Product Type*
                </InputLabel>
                <Select
                  id="productTypeId"
                  name="productTypeId"
                  value={pbItem?.productTypeId?.value?.toString() || ""}
                  placeholder={
                    PromotionFormConstants.PLACEHOLDER.PB_PRODUCT_TYPE_ID
                  }
                  onChange={(e) => {
                    handleSelectChange(e, pbItem.id.value, pbItem.isNew.value);
                  }}
                  className={style.selectInput}
                  displayEmpty
                  error={pbItem.productTypeId.error}
                  inputProps={{
                    id: "productTypeId",
                  }}
                >
                  <MenuItem value={""} disabled>
                    {PromotionFormConstants.PLACEHOLDER.PB_PRODUCT_TYPE_ID}
                  </MenuItem>
                  {productTypeSelectOptions.map((option: SelectOption) => {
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
                {pbItem.productTypeId.error && (
                  <FormHelperText className={style.errorHelperText}>
                    {pbItem.productTypeId.errorMessage}
                  </FormHelperText>
                )}
                {productTypeSelectOptions?.find(
                  (option) => option.Code === FRAME_PRODUCT_TYPE_CODE
                )?.Id === pbItem.productTypeId.value && (
                  <Box className={style.formItem}>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="frameCategoryId"
                    >
                      Frame Category
                    </InputLabel>
                    <Select
                      id="frameCategoryId"
                      name="frameCategoryId"
                      value={pbItem?.frameCategoryId?.value?.toString() || ""}
                      placeholder={
                        PromotionFormConstants.PLACEHOLDER.PE_FRAME_CATEGORY_ID
                      }
                      onChange={(e) => {
                        handleSelectChange(
                          e,
                          pbItem.id.value,
                          pbItem.isNew.value
                        );
                      }}
                      className={style.selectInput}
                      displayEmpty
                      error={pbItem.frameCategoryId.error}
                      inputProps={{
                        id: "frameCategoryId",
                      }}
                    >
                      <MenuItem value={""}>
                        {
                          PromotionFormConstants.PLACEHOLDER
                            .PE_FRAME_CATEGORY_ID
                        }
                      </MenuItem>
                      {frameCategorySelectOptions.map(
                        (option: SelectOption) => {
                          return (
                            <MenuItem
                              value={option.Id}
                              key={option.Id}
                              className={style.menuItem}
                            >
                              {option.Description}
                            </MenuItem>
                          );
                        }
                      )}
                    </Select>
                    {pbItem.frameCategoryId.error && (
                      <FormHelperText className={style.errorHelperText}>
                        {pbItem.frameCategoryId.errorMessage}
                      </FormHelperText>
                    )}
                  </Box>
                )}
                {productTypeSelectOptions?.find(
                  (option) => option.Code === CONTACT_LENS_PRODUCT_TYPE_CODE
                )?.Id === pbItem.productTypeId.value && (
                  <Box className={style.formItem}>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="contactLensSupplyTypeId"
                    >
                      Contact Lens Supply Type
                    </InputLabel>
                    <Select
                      id="contactLensSupplyTypeId"
                      name="contactLensSupplyTypeId"
                      value={
                        pbItem?.contactLensSupplyTypeId?.value?.toString() || ""
                      }
                      placeholder={
                        PromotionFormConstants.PLACEHOLDER
                          .PB_CONTACT_LENS_SUPPLY_TYPE_ID
                      }
                      onChange={(e) => {
                        handleSelectChange(
                          e,
                          pbItem.id.value,
                          pbItem.isNew.value
                        );
                      }}
                      className={style.selectInput}
                      displayEmpty
                      error={pbItem.contactLensSupplyTypeId.error}
                      inputProps={{
                        id: "contactLensSupplyTypeId",
                      }}
                    >
                      <MenuItem value={""}>
                        {
                          PromotionFormConstants.PLACEHOLDER
                            .PB_CONTACT_LENS_SUPPLY_TYPE_ID
                        }
                      </MenuItem>
                      {contactLensSupplyTypeSelectOptions.map(
                        (option: SelectOption) => {
                          return (
                            <MenuItem
                              value={option.Id}
                              key={option.Id}
                              className={style.menuItem}
                            >
                              {option.Description}
                            </MenuItem>
                          );
                        }
                      )}
                    </Select>
                    {pbItem.contactLensSupplyTypeId.error && (
                      <FormHelperText className={style.errorHelperText}>
                        {pbItem.contactLensSupplyTypeId.errorMessage}
                      </FormHelperText>
                    )}
                  </Box>
                )}
              </Box>
            </Grid>
            <Grid item xs={6}>
              <Box className={style.formItem}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="productGroupId"
                >
                  Product Group
                </InputLabel>
                <Select
                  id="productGroupId"
                  name="productGroupId"
                  value={pbItem?.productGroupId?.value?.toString() || ""}
                  placeholder={
                    PromotionFormConstants.PLACEHOLDER.PB_PRODUCT_GROUP_ID
                  }
                  onChange={(e) => {
                    handleSelectChange(e, pbItem.id.value, pbItem.isNew.value);
                  }}
                  className={style.selectInput}
                  displayEmpty
                  error={pbItem.productGroupId.error}
                  inputProps={{
                    id: "productGroupId",
                  }}
                >
                  <MenuItem value={""}>
                    {PromotionFormConstants.PLACEHOLDER.PB_PRODUCT_GROUP_ID}
                  </MenuItem>
                  {productGroupSelectOptions.map((option: SelectOption) => {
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
                {pbItem.productGroupId.error && (
                  <FormHelperText className={style.errorHelperText}>
                    {pbItem.productGroupId.errorMessage}
                  </FormHelperText>
                )}
              </Box>
            </Grid>
          </Grid>
          <Grid container>
            <Grid item xs={6}>
              <Box className={style.formItem}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="masterProductId"
                >
                  Master Product
                </InputLabel>
                <Autocomplete
                  disabled={pbItem.productTypeId.value ? false : true}
                  filterSelectedOptions
                  filterOptions={(options, state) => options}
                  className={style.multipleSelectInput}
                  popupIcon={
                    <Image
                      src={searchIcon}
                      alt="Multi select icon"
                      width={20}
                      height={20}
                    />
                  }
                  sx={{
                    width: "100%",
                    "& .MuiAutocomplete-popupIndicator": {
                      transform: "none",
                    },
                  }}
                  id="masterProductId"
                  options={masterProductSelectOptions.map(
                    (option: SelectOption) => {
                      return option.Id;
                    }
                  )}
                  getOptionLabel={(option) => {
                    return `${
                      masterProductSelectOptions.find((store) => {
                        return store.Id === option;
                      })?.Code
                    } - ${
                      masterProductSelectOptions.find((store) => {
                        return store.Id === option;
                      })?.Description
                    }`;
                  }}
                  value={pbItem.masterProductId.value}
                  renderOption={(props, option, { selected }) => (
                    <li {...props} className={style.menuItem}>
                      <Checkbox style={{ marginRight: 8 }} checked={selected} />
                      {`${
                        masterProductSelectOptions.find((store) => {
                          return store.Id === option;
                        })?.Code
                      } - ${
                        masterProductSelectOptions.find((store) => {
                          return store.Id === option;
                        })?.Description
                      }`}
                    </li>
                  )}
                  onChange={(event, value) => {
                    handleAutocompleteSelectChange(
                      "masterProductId",
                      value as number,
                      pbItem.id.value,
                      pbItem.isNew.value
                    );
                  }}
                  loading={isMasterProductSelectLoading}
                  inputValue={masterProductInputValue}
                  onInputChange={(event, value) => {
                    handleMasterProductInputChange(
                      value,
                      pbItem.id.value,
                      pbItem.isNew.value
                    );
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder={
                        PromotionFormConstants.PLACEHOLDER.PB_MASTER_PRODUCT_ID
                      }
                    />
                  )}
                />
                {pbItem.masterProductId.error && (
                  <FormHelperText className={style.errorHelperText}>
                    {pbItem.masterProductId.errorMessage}
                  </FormHelperText>
                )}
              </Box>
            </Grid>
            <Grid item xs={6}>
              <Box className={style.formItem}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="productVariantId"
                >
                  Product Variant
                </InputLabel>
                <Autocomplete
                  disabled={pbItem.productTypeId.value ? false : true}
                  filterSelectedOptions
                  filterOptions={(options, state) => options}
                  id="productVariantId"
                  className={style.multipleSelectInput}
                  options={productVariantSelectOptions.map(
                    (option: SelectOption) => {
                      return option.Id;
                    }
                  )}
                  getOptionLabel={(option) => {
                    return `${
                      productVariantSelectOptions.find((store) => {
                        return store.Id === option;
                      })?.Code
                    }`;
                  }}
                  value={pbItem.productVariantId.value}
                  renderOption={(props, option, { selected }) => (
                    <li {...props} className={style.menuItem}>
                      <Checkbox style={{ marginRight: 8 }} checked={selected} />
                      {`${
                        productVariantSelectOptions.find((item) => {
                          return item.Id === option;
                        })?.Code
                      }`}
                    </li>
                  )}
                  onChange={(event, value) => {
                    handleAutocompleteSelectChange(
                      "productVariantId",
                      value as number,
                      pbItem.id.value,
                      pbItem.isNew.value
                    );
                  }}
                  loading={isProductVariantSelectLoading}
                  inputValue={productVariantInputValue}
                  onInputChange={(event, value) => {
                    handleProductVariantInputChange(
                      value,
                      pbItem.id.value,
                      pbItem.isNew.value
                    );
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder={
                        PromotionFormConstants.PLACEHOLDER.PB_PRODUCT_VARIANT_ID
                      }
                    />
                  )}
                />
                {pbItem.productVariantId.error && (
                  <FormHelperText className={style.errorHelperText}>
                    {pbItem.productVariantId.errorMessage}
                  </FormHelperText>
                )}
              </Box>
            </Grid>
          </Grid>
          <Grid container>
            <Grid item xs={6}>
              <Box className={style.formItem}>
                <InputLabel className={style.inputLabel} htmlFor="orderTypeId">
                  Order Type
                </InputLabel>
                <Select
                  id="orderTypeId"
                  name="orderTypeId"
                  value={pbItem?.orderTypeId?.value?.toString() || ""}
                  placeholder={
                    PromotionFormConstants.PLACEHOLDER.PB_ORDER_TYPE_ID
                  }
                  onChange={(e) => {
                    handleSelectChange(e, pbItem.id.value, pbItem.isNew.value);
                  }}
                  className={style.selectInput}
                  displayEmpty
                  error={pbItem.orderTypeId.error}
                  inputProps={{
                    id: "orderTypeId",
                  }}
                >
                  <MenuItem value={""}>
                    {PromotionFormConstants.PLACEHOLDER.PB_ORDER_TYPE_ID}
                  </MenuItem>
                  {orderTypeSelectOptions.map((option: SelectOption) => {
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
                {pbItem.orderTypeId.error && (
                  <FormHelperText className={style.errorHelperText}>
                    {pbItem.orderTypeId.errorMessage}
                  </FormHelperText>
                )}
              </Box>
            </Grid>
          </Grid>
          <Grid container>
            <Grid item xs={6}>
              <Box className={style.formItem}>
                <InputLabel className={style.inputLabel} htmlFor="applyTypeId">
                  Apply Type*
                </InputLabel>
                <Select
                  id="applyTypeId"
                  name="applyTypeId"
                  value={
                    formValues.isApplyTypeOrder?.value
                      ? formValues.unifiedAppliedTypeId?.value?.toString() || ""
                      : pbItem?.applyTypeId?.value?.toString() || ""
                  }
                  placeholder={
                    PromotionFormConstants.PLACEHOLDER.PB_APPLY_TYPE_ID
                  }
                  onChange={(e) => {
                    handleSelectChange(e, pbItem.id.value, pbItem.isNew.value);
                  }}
                  className={style.selectInput}
                  displayEmpty
                  error={pbItem.applyTypeId.error}
                  inputProps={{
                    id: "applyTypeId",
                  }}
                >
                  <MenuItem value={""} disabled>
                    {PromotionFormConstants.PLACEHOLDER.PB_APPLY_TYPE_ID}
                  </MenuItem>
                  {applyTypeSelectOptions.map((option: SelectOption) => {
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
                {pbItem.applyTypeId.error && (
                  <FormHelperText className={style.errorHelperText}>
                    {pbItem.applyTypeId.errorMessage}
                  </FormHelperText>
                )}
              </Box>
            </Grid>
            <Grid item xs={6}>
              <Box className={style.formItem}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="applyQuantity"
                >
                  Apply Quantity
                </InputLabel>
                <TextField
                  margin="normal"
                  disabled={
                    pbItem.applyTypeId.value ===
                    applyTypeSelectOptions?.find(
                      (item: SelectOption) =>
                        item.Code === APPLY_TYPE_CODE_ALL_ELIGIBLE
                    )?.Id
                      ? true
                      : false || formValues.isApplyTypeOrder.value
                  }
                  required
                  fullWidth
                  id="applyQuantity"
                  placeholder={
                    PromotionFormConstants.PLACEHOLDER.PE_MIN_QUANTITY
                  }
                  name="applyQuantity"
                  type="text"
                  className={style.textInput}
                  value={pbItem.applyQuantity.value || ""}
                  onChange={(e) =>
                    handleTextFieldChange(
                      e,
                      pbItem.id.value,
                      pbItem.isNew.value
                    )
                  }
                  error={pbItem.applyQuantity.error}
                  helperText={
                    pbItem.applyQuantity.error &&
                    pbItem.applyQuantity.errorMessage
                  }
                  inputProps={{
                    pattern: "[0-9]*",
                  }}
                  onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                    e.target.value = e.target.value.replace(/[^0-9]/g, "");
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Box>
      )}
      <Grid container>
        <Grid item xs={6}>
          <Box className={style.formItem}>
            <InputLabel className={style.inputLabel} htmlFor="discountTypeId">
              Discount Type*
            </InputLabel>
            <Select
              id="discountTypeId"
              name="discountTypeId"
              value={pbItem?.discountTypeId?.value?.toString() || ""}
              placeholder={
                PromotionFormConstants.PLACEHOLDER.PB_DISCOUNT_TYPE_ID
              }
              onChange={(e) => {
                handleSelectChange(e, pbItem.id.value, pbItem.isNew.value);
              }}
              className={style.selectInput}
              displayEmpty
              error={pbItem.discountTypeId.error}
              inputProps={{
                id: "discountTypeId",
              }}
            >
              <MenuItem value={""} disabled>
                {PromotionFormConstants.PLACEHOLDER.PB_DISCOUNT_TYPE_ID}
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
            {pbItem.discountTypeId.error && (
              <FormHelperText className={style.errorHelperText}>
                {pbItem.discountTypeId.errorMessage}
              </FormHelperText>
            )}
          </Box>
        </Grid>
        <Grid item xs={6}>
          <Box className={style.formItem}>
            <InputLabel
              className={style.inputLabel}
              htmlFor={`discountValue-${pbItem.id.value}`}
            >
              Discount Value*
            </InputLabel>
            <TextField
              margin="normal"
              required
              fullWidth
              id={`discountValue-${pbItem.id.value}`}
              placeholder={PromotionFormConstants.PLACEHOLDER.PB_DISCOUNT_VALUE}
              name="discountValue"
              type="text"
              className={style.textInput}
              value={pbItem.discountValue.value}
              onChange={(e) => {
                const decimalIdx = e.target.value.indexOf(".");
                if (decimalIdx !== -1 && e.target.value.length - decimalIdx > 3)
                  return;
                handleTextFieldChange(e, pbItem.id.value, pbItem.isNew.value);
              }}
              error={pbItem.discountValue.error}
              helperText={
                pbItem.discountValue.error && pbItem.discountValue.errorMessage
              }
              inputProps={{
                pattern: "[0-9]*[.]?[0-9]+",
              }}
              onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                e.target.value = e.target.value.replace(/[^0-9.]/g, "");
              }}
            />
          </Box>
        </Grid>
      </Grid>
      {formValues.isApplyTypeOrder.value && !pbItem.isProductType.value && (
        <Grid container>
          <Grid item xs={6}>
            <Box className={style.formItem}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="totalOffPurchaseApplyTypeId"
              >
                Apply Type*
              </InputLabel>
              <Select
                id="totalOffPurchaseApplyTypeId"
                name="totalOffPurchaseApplyTypeId"
                value={
                  pbItem?.totalOffPurchaseApplyTypeId?.value?.toString() || ""
                }
                placeholder={
                  PromotionFormConstants.PLACEHOLDER.PB_APPLY_TYPE_ID
                }
                onChange={(e) => {
                  handleSelectChange(e, pbItem.id.value, pbItem.isNew.value);
                }}
                className={style.selectInput}
                displayEmpty
                error={pbItem.totalOffPurchaseApplyTypeId?.error}
                inputProps={{
                  id: "totalOffPurchaseApplyTypeId",
                }}
              >
                <MenuItem value={""} disabled>
                  {PromotionFormConstants.PLACEHOLDER.PB_APPLY_TYPE_ID}
                </MenuItem>
                {applyTypeSelectOptions.map((option: SelectOption) => {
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
              {pbItem.totalOffPurchaseApplyTypeId?.error && (
                <FormHelperText className={style.errorHelperText}>
                  {pbItem.totalOffPurchaseApplyTypeId.errorMessage}
                </FormHelperText>
              )}
            </Box>
          </Grid>
        </Grid>
      )}
      {pbItem.isProductType.value && (
        <Box>
          <Box className={style.formItem}>
            <FormControlLabel
              className={style.checkBoxLabel}
              control={
                <Checkbox
                  name="excluded"
                  checked={pbItem.excluded?.value}
                  onChange={(e) =>
                    handleCheckboxChange(e, pbItem.id.value, pbItem.isNew.value)
                  }
                  className={style.checkBox}
                />
              }
              label={<span className={style.checkBoxLabelText}>Exclude</span>}
            />
          </Box>
          <Box>
            {pbItem.excluded?.value && (
              <Grid container>
                <Grid item xs={6}>
                  <Box className={style.formItem}>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="excludedMasterProductId"
                    >
                      Exclude Master Product
                    </InputLabel>
                    <Autocomplete
                      disabled={pbItem.productTypeId.value ? false : true}
                      multiple
                      filterSelectedOptions
                      filterOptions={(options, state) => options}
                      className={style.multipleSelectInput}
                      popupIcon={
                        <Image
                          src={searchIcon}
                          alt="Multi select icon"
                          width={20}
                          height={20}
                        />
                      }
                      sx={{
                        width: "100%",
                        "& .MuiAutocomplete-popupIndicator": {
                          transform: "none",
                        },
                      }}
                      id="masterProductId"
                      options={excludeMasterProductSelectOptions.map(
                        (option: SelectOption) => {
                          return option.Id;
                        }
                      )}
                      disableCloseOnSelect
                      getOptionLabel={(option) => {
                        return `${
                          excludeMasterProductSelectOptions.find((store) => {
                            return store.Id === option;
                          })?.Code
                        } - ${
                          excludeMasterProductSelectOptions.find((store) => {
                            return store.Id === option;
                          })?.Description
                        }`;
                      }}
                      value={pbItem.excludedMasterProductId.value}
                      renderOption={(props, option, { selected }) => (
                        <li {...props} className={style.menuItem}>
                          <Checkbox
                            style={{ marginRight: 8 }}
                            checked={selected}
                          />
                          {`${
                            excludeMasterProductSelectOptions.find((store) => {
                              return store.Id === option;
                            })?.Code
                          } - ${
                            excludeMasterProductSelectOptions.find((store) => {
                              return store.Id === option;
                            })?.Description
                          }`}
                        </li>
                      )}
                      onChange={(event, value) => {
                        handleMultipleSelectType2Change(
                          "excludedMasterProductId",
                          value as number[],
                          pbItem.id.value,
                          pbItem.isNew.value
                        );
                      }}
                      loading={isExcludeMasterProductSelectLoading}
                      inputValue={excludeMasterProductInputValue}
                      onInputChange={(event, value) => {
                        handleExcludeMasterProductInputChange(
                          value,
                          pbItem.id.value,
                          pbItem.isNew.value
                        );
                      }}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          placeholder={
                            PromotionFormConstants.PLACEHOLDER
                              .PB_EXCLUDED_MASTER_PRODUCT_ID
                          }
                        />
                      )}
                    />
                    {pbItem.excludedMasterProductId.error && (
                      <FormHelperText className={style.errorHelperText}>
                        {pbItem.excludedMasterProductId.errorMessage}
                      </FormHelperText>
                    )}
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box className={style.formItem}>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="excludedProductVariantId"
                    >
                      Exclude Product Variant
                    </InputLabel>
                    <Autocomplete
                      disabled={pbItem.productTypeId.value ? false : true}
                      filterOptions={(options, state) => options}
                      filterSelectedOptions
                      multiple
                      id="excludedProductVariantId"
                      className={style.multipleSelectInput}
                      options={excludeProductVariantSelectOptions.map(
                        (option: SelectOption) => {
                          return option.Id;
                        }
                      )}
                      disableCloseOnSelect
                      getOptionLabel={(option) => {
                        return `${
                          excludeProductVariantSelectOptions.find((store) => {
                            return store.Id === option;
                          })?.Code
                        }`;
                      }}
                      value={pbItem.excludedProductVariantId.value}
                      renderOption={(props, option, { selected }) => (
                        <li {...props} className={style.menuItem}>
                          <Checkbox
                            style={{ marginRight: 8 }}
                            checked={selected}
                          />
                          {`${
                            excludeProductVariantSelectOptions.find((item) => {
                              return item.Id === option;
                            })?.Code
                          }`}
                        </li>
                      )}
                      onChange={(event, value) => {
                        handleMultipleSelectType2Change(
                          "excludedProductVariantId",
                          value as number[],
                          pbItem.id.value,
                          pbItem.isNew.value
                        );
                      }}
                      loading={isExcludeProductVariantSelectLoading}
                      inputValue={excludeProductVariantInputValue}
                      onInputChange={(event, value) => {
                        handleExcludeProductVariantInputChange(
                          value,
                          pbItem.id.value,
                          pbItem.isNew.value
                        );
                      }}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          placeholder={
                            PromotionFormConstants.PLACEHOLDER
                              .PB_EXCLUDED_PRODUCT_VARIANT_ID
                          }
                        />
                      )}
                    />
                    {pbItem.excludedProductVariantId.error && (
                      <FormHelperText className={style.errorHelperText}>
                        {pbItem.excludedProductVariantId.errorMessage}
                      </FormHelperText>
                    )}
                  </Box>
                </Grid>
              </Grid>
            )}
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default PromotionBenefitItem;
