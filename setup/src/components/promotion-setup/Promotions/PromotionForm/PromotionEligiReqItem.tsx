import {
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
  Select,
  SelectChangeEvent,
  TextField,
} from "@mui/material";
import style from "./PromotionForm.module.scss";
import Image from "next/image";
import { useState, useEffect, ChangeEvent } from "react";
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

const PromotionEligiReqItem = (props: {
  peItem: FormValues["promotionEligibility"][0];
  formValues: FormValues;
  setFormValues: React.Dispatch<React.SetStateAction<FormValues>>;
  handleSelectChange: (
    e: SelectChangeEvent<string>,
    i: number,
    isNew: boolean
  ) => void;
  handleAutocompleteSelectChange: (
    fieldName: keyof (typeof formValues)["promotionEligibility"][0],
    value: number,
    id: number,
    isNew: boolean
  ) => void;
  handleTextFieldChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    i: number,
    isNew: boolean
  ) => void;
  handleRemovePromotionEligiReqItem: (id: number, isNew: boolean) => void;
  initialMasterProductSelectOptions: SelectOption[];
  initialProductVariantSelectOptions: SelectOption[];
  resetSelectAtleasetOneOPPMPError: (id: number, isNew: boolean) => void;
  orderTypeSelectOptions: SelectOption[];
  productTypeSelectOptions: SelectOption[];
  frameCategorySelectOptions: SelectOption[];
  contactLensSupplyTypeSelectOptions: SelectOption[];
  productGroupSelectOptions: SelectOption[];
  handleCheckboxChange : (e: ChangeEvent<HTMLInputElement>, id: number, isNew: boolean) => void
}) => {
  const { showSnackBar } = useSnackBar();

  const {
    peItem,
    formValues,
    setFormValues,
    handleSelectChange,
    handleAutocompleteSelectChange,
    handleTextFieldChange,
    handleRemovePromotionEligiReqItem,
    initialMasterProductSelectOptions,
    initialProductVariantSelectOptions,
    resetSelectAtleasetOneOPPMPError,
    orderTypeSelectOptions,
    productTypeSelectOptions,
    frameCategorySelectOptions,
    contactLensSupplyTypeSelectOptions,
    productGroupSelectOptions,
    handleCheckboxChange,
  } = props;

  const [masterProductSelectOptions, setMasterProductSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [productVariantSelectOptions, setProductVariantSelectOptions] =
    useState<SelectOption[]>([]);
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
            return peItem.masterProductId.value === item.Id;
          }),
        ]);
        setIsMasterProductSelectLoading(false);
      })
      .catch((err) => {
        setMasterProductSelectOptions([
          ...masterProductSelectOptions.filter((item: SelectOption) => {
            return peItem.masterProductId.value === item.Id;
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
        const data = res?.data?.Result.Data;
        setProductVariantSelectOptions([
          ...data.map((item: { Id: number; VariantNumber: string }) => {
            return {
              Id: item.Id,
              Code: item.VariantNumber,
              Description: item.VariantNumber,
            };
          }),
          ...productVariantSelectOptions.filter((item: SelectOption) => {
            return peItem.productVariantId.value === item.Id;
          }),
        ]);
        setIsProductVariantSelectLoading(false);
      })
      .catch((err) => {
        setProductVariantSelectOptions([
          ...productVariantSelectOptions.filter((item: SelectOption) => {
            return peItem.productVariantId.value === item.Id;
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

  useEffect(() => {
    if (
      masterProductInputValue.length > 2 &&
      !masterProductSelectOptions.find(
        (item) => item.Id === peItem.masterProductId.value
      )
    ) {
      if (peItem.productTypeId.value) {
        getMasterProductSelectOprions(
          peItem.productTypeId.value,
          masterProductInputValueDebounced
        );
      }
    } else {
      setMasterProductSelectOptions([
        ...masterProductSelectOptions.filter((item: SelectOption) => {
          return peItem.masterProductId.value === item.Id;
        }),
      ]);
    }
  }, [masterProductInputValueDebounced]);

  useEffect(() => {
    if (
      productVariantInputValue.length > 2 &&
      !productVariantSelectOptions.find(
        (item) => item.Id === peItem.productVariantId.value
      )
    ) {
      if (peItem.productTypeId.value) {
        getProductVariantSelectOprions(
          peItem.productTypeId.value,
          productVariantInputValueDebounced
        );
      }
    } else {
      setProductVariantSelectOptions([
        ...productVariantSelectOptions.filter((item: SelectOption) => {
          return peItem.productVariantId.value === item.Id;
        }),
      ]);
    }
  }, [productVariantInputValueDebounced]);

  useEffect(() => {
    setMasterProductSelectOptions([
      ...masterProductSelectOptions,
      ...initialMasterProductSelectOptions?.filter((item: SelectOption) => {
        return item.Id === peItem.masterProductId.value;
      }),
    ]);
  }, [initialMasterProductSelectOptions]);

  useEffect(() => {
    setProductVariantSelectOptions([
      ...productVariantSelectOptions,
      ...initialProductVariantSelectOptions?.filter((item: SelectOption) => {
        return item.Id === peItem.productVariantId.value;
      }),
    ]);
  }, [initialProductVariantSelectOptions]);

  useEffect(() => {
    if (
      peItem.orderTypeId.value ||
      peItem.productTypeId.value ||
      peItem.productGroupId.value ||
      peItem.masterProductId.value ||
      peItem.productVariantId.value
    ) {
      resetSelectAtleasetOneOPPMPError(peItem.id.value, peItem.isNew.value);
    }
  }, [
    peItem.orderTypeId.value,
    peItem.productTypeId.value,
    peItem.productGroupId.value,
    peItem.masterProductId.value,
    peItem.productVariantId.value,
  ]);

  return (
    <Box
      className={style.promotionEligiReqItemContainer}
      key={`${peItem.isNew ? "n" : "o"}${peItem.id.value}`}
    >
      <Box className={style.peHeadButtonContainer}>
        {formValues.promotionEligibility.length > 1 ? (
          <Button
            className={style.tableActionButton}
            data-testid={`delete-benefit-sheet-details-button`}
            aria-label="delete button"
            onClick={() =>
              handleRemovePromotionEligiReqItem(
                peItem.id.value,
                peItem.isNew.value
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
      <Grid container>
        <Grid item xs={6}>
          <Box className={style.formItem}>
            <InputLabel className={style.inputLabel} htmlFor="orderTypeId">
              Order Type
            </InputLabel>
            <Select
              id="orderTypeId"
              name="orderTypeId"
              value={peItem?.orderTypeId?.value?.toString() || ""}
              placeholder={PromotionFormConstants.PLACEHOLDER.PE_ORDER_TYPE_ID}
              onChange={(e) => {
                handleSelectChange(e, peItem.id.value, peItem.isNew.value);
              }}
              className={style.selectInput}
              displayEmpty
              error={peItem.orderTypeId.error}
              inputProps={{
                id: "orderTypeId",
              }}
            >
              <MenuItem value={""}>
                {PromotionFormConstants.PLACEHOLDER.PE_ORDER_TYPE_ID}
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
            {peItem.orderTypeId.error && (
              <FormHelperText className={style.errorHelperText}>
                {peItem.orderTypeId.errorMessage}
              </FormHelperText>
            )}
          </Box>
        </Grid>
        <Grid item xs={6}>
          <Box className={style.formItem}>
            <InputLabel className={style.inputLabel} htmlFor="productTypeId">
              Product Type
            </InputLabel>
            <Select
              id="productTypeId"
              name="productTypeId"
              value={peItem?.productTypeId?.value?.toString() || ""}
              placeholder={
                PromotionFormConstants.PLACEHOLDER.PE_PRODUCT_TYPE_ID
              }
              onChange={(e) => {
                handleSelectChange(e, peItem.id.value, peItem.isNew.value);
              }}
              className={style.selectInput}
              displayEmpty
              error={peItem.productTypeId.error}
              inputProps={{
                id: "productTypeId",
              }}
            >
              <MenuItem value={""}>
                {PromotionFormConstants.PLACEHOLDER.PE_PRODUCT_TYPE_ID}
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
            {peItem.productTypeId.error && (
              <FormHelperText className={style.errorHelperText}>
                {peItem.productTypeId.errorMessage}
              </FormHelperText>
            )}
          </Box>
          {productTypeSelectOptions?.find(
            (option) => option.Code === FRAME_PRODUCT_TYPE_CODE
          )?.Id === peItem.productTypeId.value && (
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
                value={peItem?.frameCategoryId?.value?.toString() || ""}
                placeholder={
                  PromotionFormConstants.PLACEHOLDER.PE_FRAME_CATEGORY_ID
                }
                onChange={(e) => {
                  handleSelectChange(e, peItem.id.value, peItem.isNew.value);
                }}
                className={style.selectInput}
                displayEmpty
                error={peItem.frameCategoryId.error}
                inputProps={{
                  id: "frameCategoryId",
                }}
              >
                <MenuItem value={""}>
                  {PromotionFormConstants.PLACEHOLDER.PE_FRAME_CATEGORY_ID}
                </MenuItem>
                {frameCategorySelectOptions.map((option: SelectOption) => {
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
              {peItem.frameCategoryId.error && (
                <FormHelperText className={style.errorHelperText}>
                  {peItem.frameCategoryId.errorMessage}
                </FormHelperText>
              )}
            </Box>
          )}
          {productTypeSelectOptions?.find(
            (option) => option.Code === CONTACT_LENS_PRODUCT_TYPE_CODE
          )?.Id === peItem.productTypeId.value && (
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
                value={peItem?.contactLensSupplyTypeId?.value?.toString() || ""}
                placeholder={
                  PromotionFormConstants.PLACEHOLDER
                    .PE_CONTACT_LENS_SUPPLY_TYPE_ID
                }
                onChange={(e) => {
                  handleSelectChange(e, peItem.id.value, peItem.isNew.value);
                }}
                className={style.selectInput}
                displayEmpty
                error={peItem.contactLensSupplyTypeId.error}
                inputProps={{
                  id: "contactLensSupplyTypeId",
                }}
              >
                <MenuItem value={""}>
                  {
                    PromotionFormConstants.PLACEHOLDER
                      .PE_CONTACT_LENS_SUPPLY_TYPE_ID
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
              {peItem.contactLensSupplyTypeId.error && (
                <FormHelperText className={style.errorHelperText}>
                  {peItem.contactLensSupplyTypeId.errorMessage}
                </FormHelperText>
              )}
            </Box>
          )}
        </Grid>
      </Grid>
      <Grid container>
        <Grid item xs={6}>
          <Box className={style.formItem}>
            <InputLabel className={style.inputLabel} htmlFor="productGroupId">
              Product Group
            </InputLabel>
            <Select
              id="productGroupId"
              name="productGroupId"
              value={peItem?.productGroupId?.value?.toString() || ""}
              placeholder={
                PromotionFormConstants.PLACEHOLDER.PE_PRODUCT_GROUP_ID
              }
              onChange={(e) => {
                handleSelectChange(e, peItem.id.value, peItem.isNew.value);
              }}
              className={style.selectInput}
              displayEmpty
              error={peItem.productGroupId.error}
              inputProps={{
                id: "productGroupId",
              }}
            >
              <MenuItem value={""}>
                {PromotionFormConstants.PLACEHOLDER.PE_PRODUCT_GROUP_ID}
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
            {peItem.productGroupId.error && (
              <FormHelperText className={style.errorHelperText}>
                {peItem.productGroupId.errorMessage}
              </FormHelperText>
            )}
          </Box>
        </Grid>
        <Grid item xs={6}>
          <Box className={style.formItem}>
            <InputLabel className={style.inputLabel} htmlFor="masterProductId">
              Master Product
            </InputLabel>
            <Autocomplete
              disabled={peItem.productTypeId.value ? false : true}
              filterSelectedOptions
              className={style.multipleSelectInput}
              filterOptions={(options, state) => options}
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
              value={peItem.masterProductId.value}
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
                  peItem.id.value,
                  peItem.isNew.value
                );
              }}
              loading={isMasterProductSelectLoading}
              inputValue={masterProductInputValue}
              onInputChange={(event, value) => {
                handleMasterProductInputChange(
                  value,
                  peItem.id.value,
                  peItem.isNew.value
                );
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder={
                    PromotionFormConstants.PLACEHOLDER.PE_MASTER_PRODUCT_ID
                  }
                />
              )}
            />
            {peItem.masterProductId.error && (
              <FormHelperText className={style.errorHelperText}>
                {peItem.masterProductId.errorMessage}
              </FormHelperText>
            )}
          </Box>
        </Grid>
      </Grid>
      <Grid container sx={{alignItems: 'center'}}>
        <Grid item xs={6}>
          <Box className={style.formItem}>
            <InputLabel className={style.inputLabel} htmlFor="productVariantId">
              Product Variant
            </InputLabel>
            <Autocomplete
              disabled={peItem.productTypeId.value ? false : true}
              filterSelectedOptions
              id="productVariantId"
              className={style.multipleSelectInput}
              filterOptions={(options, state) => options}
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
              value={peItem.productVariantId.value}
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
                  peItem.id.value,
                  peItem.isNew.value
                );
              }}
              loading={isProductVariantSelectLoading}
              inputValue={productVariantInputValue}
              onInputChange={(event, value) => {
                handleProductVariantInputChange(
                  value,
                  peItem.id.value,
                  peItem.isNew.value
                );
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder={
                    PromotionFormConstants.PLACEHOLDER.PE_PRODUCT_VARIANT_ID
                  }
                />
              )}
            />
            {peItem.productVariantId.error && (
              <FormHelperText className={style.errorHelperText}>
                {peItem.productVariantId.errorMessage}
              </FormHelperText>
            )}
          </Box>
        </Grid>
        <Grid item xs={3} >
          <FormControlLabel
            className={style.checkBoxLabel}
            control={
              <Checkbox
                name="isMandatory"
                checked={peItem.isMandatory?.value}
                onChange={(e) => handleCheckboxChange(e, peItem.id.value, peItem.isNew.value)}
                className={style.checkBox}
              />
            }
            label={<span className={style.checkBoxLabelText}>Mandatory</span>}
          />
          {peItem.isMandatory.error && (
            <FormHelperText className={style.errorHelperText}>
              {peItem.isMandatory.errorMessage}
            </FormHelperText>
          )}
        </Grid>
        <Grid item xs={3}>
          <FormControlLabel
            className={style.checkBoxLabel}
            control={
              <Checkbox
                name="isApplyTotalOff"
                checked={peItem.isApplyTotalOff?.value}
                onChange={(e) => handleCheckboxChange(e, peItem.id.value, peItem.isNew.value)}
                className={style.checkBox}
              />
            }
            label={
              <span className={style.checkBoxLabelText}>Apply Total Off</span>
            }
          />
          {peItem.isApplyTotalOff.error && (
            <FormHelperText className={style.errorHelperText}>
              {peItem.isApplyTotalOff.errorMessage}
            </FormHelperText>
          )}
        </Grid>
      </Grid>
      <Grid container>
        <Grid item xs={3}>
          <Box className={style.formItem}>
            <InputLabel className={style.inputLabel} htmlFor="minQuantity">
              Minimum Quantity*
            </InputLabel>
            <TextField
              margin="normal"
              required
              fullWidth
              id="minQuantity"
              placeholder={PromotionFormConstants.PLACEHOLDER.PE_MIN_QUANTITY}
              name="minQuantity"
              type="text"
              className={style.textInput}
              value={peItem.minQuantity.value}
              onChange={(e) =>
                handleTextFieldChange(e, peItem.id.value, peItem.isNew.value)
              }
              error={peItem.minQuantity.error}
              helperText={
                peItem.minQuantity.error && peItem.minQuantity.errorMessage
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
        <Grid item xs={3}>
          <Box className={style.formItem}>
            <InputLabel className={style.inputLabel} htmlFor="maxQuantity">
              Maximum Quantity
            </InputLabel>
            <TextField
              margin="normal"
              required
              fullWidth
              id="maxQuantity"
              placeholder={PromotionFormConstants.PLACEHOLDER.PE_MAX_QUANTITY}
              name="maxQuantity"
              type="text"
              className={style.textInput}
              value={peItem.maxQuantity.value}
              onChange={(e) =>
                handleTextFieldChange(e, peItem.id.value, peItem.isNew.value)
              }
              error={peItem.maxQuantity.error}
              helperText={
                peItem.maxQuantity.error && peItem.maxQuantity.errorMessage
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
        <Grid item xs={3}>
          <Box className={style.formItem}>
            <InputLabel className={style.inputLabel} htmlFor="minPrice">
              Minimum Price
            </InputLabel>
            <TextField
              margin="normal"
              required
              fullWidth
              id="minPrice"
              placeholder={PromotionFormConstants.PLACEHOLDER.PE_MIN_PRICE}
              name="minPrice"
              type="text"
              className={style.textInput}
              value={peItem.minPrice.value}
              onChange={(e) => {
                const decimalIdx = e.target.value.indexOf(".");
                if (decimalIdx !== -1 && e.target.value.length - decimalIdx > 3)
                  return;
                handleTextFieldChange(e, peItem.id.value, peItem.isNew.value);
              }}
              error={peItem.minPrice.error}
              helperText={peItem.minPrice.error && peItem.minPrice.errorMessage}
              inputProps={{
                pattern: "[0-9]*[.]?[0-9]+",
              }}
              onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                e.target.value = e.target.value.replace(/[^0-9.]/g, "");
              }}
            />
          </Box>
        </Grid>
        <Grid item xs={3}>
          <Box className={style.formItem}>
            <InputLabel className={style.inputLabel} htmlFor="maxPrice">
              Maximum Price
            </InputLabel>
            <TextField
              margin="normal"
              required
              fullWidth
              id="maxPrice"
              placeholder={PromotionFormConstants.PLACEHOLDER.PE_MIN_PRICE}
              name="maxPrice"
              type="text"
              className={style.textInput}
              value={peItem.maxPrice.value}
              onChange={(e) => {
                const decimalIdx = e.target.value.indexOf(".");
                if (decimalIdx !== -1 && e.target.value.length - decimalIdx > 3)
                  return;
                handleTextFieldChange(e, peItem.id.value, peItem.isNew.value);
              }}
              error={peItem.maxPrice.error}
              helperText={peItem.minPrice.error && peItem.maxPrice.errorMessage}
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
    </Box>
  );
};

export default PromotionEligiReqItem;
