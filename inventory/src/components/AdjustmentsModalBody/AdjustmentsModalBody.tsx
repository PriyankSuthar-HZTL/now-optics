/* eslint-disable react-hooks/exhaustive-deps */
import {
  AlertColor,
  Autocomplete,
  Box,
  Button,
  FormControl,
  FormControlLabel,
  FormHelperText,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  SelectChangeEvent,
  TextField,
  Typography,
} from "@mui/material";
import dynamic from "next/dynamic";
import React, { FC, useEffect, useState } from "react";
import styles from "./AdjustmentsModalBody.module.scss";
import { getAdjustmentProductTypeDropdown } from "@/service/adjustments.service";
import { AxiosError } from "axios";
import { STORE_ERROR_MESSAGE } from "../../../../host/src/constants/store.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "../../../../host/src/constants/common.constants";
import { getProductTypeSearch } from "@/service/adjustments.service";
import { useDebounce } from "@/hooks/useDebounce";
import {
  AdjustmentProductSearch,
  AdjustmentProductTypeDTO,
  AdjustmentReason,
} from "@/types/adjustmentsStore.types";
import { getAdjustmentReasons } from "@/service/adjustments.service";
import { getAdjustmentStock } from "@/service/adjustments.service";
import { postAdjustment } from "@/service/adjustments.service";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  ADJUSTMENT_MODAL_CONSTANTS,
  ADJUSTMENT_VALIDATION_ERRORS,
} from "@/constants/adjustmentsHistory.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

//style={{outline: '2px solid black'}}

interface AdjustmentsModalBodyProps {
  closeModal: () => void;
  getAdjustmentHistoryGrid: () => void;
}

const AdjustmentsModalBody: FC<AdjustmentsModalBodyProps> = ({
  getAdjustmentHistoryGrid,
  closeModal,
}) => {
  const [filterProductId, setFilterProductId] = useState(-1);
  const [filterProductCode, setFilterProductCode] = useState("");
  const [productTypes, setProductTypes] = useState<AdjustmentProductTypeDTO[]>(
    []
  );
  const [isFilterByCode, setIsFilterByCode] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const [autoCompleteLoading, setAutoCompleteLoading] = useState(false);
  const [autoCompleteOptions, setAutoCompleteOptions] = useState<
    AdjustmentProductSearch[]
  >([]);
  const [selectedProduct, setSelectedProduct] =
    useState<AdjustmentProductSearch | null>(null);
  const [quantity, setQuantity] = useState<number | null>(null);
  const [adjustmentQuantity, setAdjustmentQuantity] = useState(0);
  const [adjustmentReasons, setAdjustmentReasons] = useState<
    AdjustmentReason[]
  >([]);
  const [selectedAdjustmentReason, setSelectedAdjustmentReason] = useState(-1);
  const [remarks, setRemarks] = useState("");
  const [errors, setErrors] = useState({ adjQty: false, adjReason: false });
  const [exceedStockError, setExceedStockError] = useState(false);

  const { showSnackBar } = useSnackBar();

  const resetErrors = () => {
    setErrors({ adjQty: false, adjReason: false });
    setExceedStockError(false);
  };

  const resetFormValues = () => {
    setAdjustmentQuantity(0);
    setSelectedAdjustmentReason(-1);
    setRemarks("");
    resetErrors();
  };

  useEffect(() => {
    getAdjustmentProductTypeDropdown()
      .then((data) => {
        setProductTypes(data.data.Result);
      })
      .catch((err) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  }, []);

  const getStockValue = () => {
    resetFormValues();
    const storeId = JSON.parse(
      localStorage?.getItem("selectedStore") as string
    )?.Id;
    getAdjustmentStock(selectedProduct!.VariantNumber, storeId)
      .then((data) => setQuantity(data.data.Result.Quantity))
      .catch((err) => {
        const errorMessage = err?.response?.data?.Error?.ResolvingHelpText
          ? err?.response?.data?.Error?.ResolvingHelpText
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  useEffect(() => {
    if (!selectedProduct) return setQuantity(null);
    getStockValue();
    getAdjustmentReasons()
      .then((data) => {
        setAdjustmentReasons(
          data.data.Result.filter(
            (reason) =>
              reason.AdjustmentReason.includes("(-)") ||
              reason.AdjustmentReason.includes("(+)")
          )
        );
      })
      .catch((err) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  }, [selectedProduct]);

  const handleFilterProductsChange = (e: SelectChangeEvent<string>) => {
    const selectedCode = productTypes.find(
      (type) => type.Id === parseInt(e.target.value)
    )!.Code;
    if (selectedCode === ADJUSTMENT_MODAL_CONSTANTS.PRODUCT_CODES.OTC)
      setIsFilterByCode(true);
    setFilterProductId(parseInt(e.target.value));
    setFilterProductCode(selectedCode);
  };

  useEffect(() => {
    if (searchTerm.length < 3) return;
    setAutoCompleteLoading(true);
    getProductTypeSearch(filterProductId, isFilterByCode, searchTerm)
      .then((data) => setAutoCompleteOptions(data.data.Result.Data))
      .catch((err: any) => {
        if (err.response.status === 404) setAutoCompleteOptions([]);
        else {
          const errorMessage = (err as AxiosError).message
            ? (err as AxiosError).message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        }
      })
      .finally(() => setAutoCompleteLoading(false));
  }, [debouncedSearchTerm]);

  useEffect(() => {
    setSearchTerm("");
    setAutoCompleteOptions([]);
    setSelectedProduct(null);
    setQuantity(null);
  }, [filterProductId, isFilterByCode]);

  const checkExceedQtyError = (reasonId: number) => {
    const selectedReason = adjustmentReasons.filter(
      (reason) => reason.AdjustmentId === reasonId
    );
    const isError =
      selectedReason[0].AdjustmentReason.includes("(-)") &&
      adjustmentQuantity > quantity!;
    setExceedStockError(isError);
    return isError;
  };

  const handleErrors = (): Boolean => {
    let isError = false;
    const newErrors = {
      adjQty: false,
      adjReason: false,
    };

    if (!adjustmentQuantity) newErrors.adjQty = true;
    if (selectedAdjustmentReason === -1) newErrors.adjReason = true;

    Object.values(newErrors).forEach((val) => {
      if (val) isError = true;
    });

    setErrors(newErrors);
    return isError;
  };

  const handleAdjustInventory = () => {
    const isError =
      handleErrors() || checkExceedQtyError(selectedAdjustmentReason);
    if (isError) return;
    const storeId = JSON.parse(
      localStorage?.getItem("selectedStore") as string
    )?.Id;

    postAdjustment(
      storeId,
      selectedProduct?.Id!,
      selectedAdjustmentReason,
      adjustmentQuantity,
      remarks
    )
      .then((data) => {
        getStockValue();
        resetFormValues();
        getAdjustmentHistoryGrid();
        showSnackBar(
          "Inventory Adjustment Successful",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err: any) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  return (
    <Box>
      <Box className={styles.adjustmentsStoreWrapper}>
        <Box className={styles.container}>
          <Box className={styles.header}>
            <Typography variant="h1" className={styles.heading}>
              {ADJUSTMENT_MODAL_CONSTANTS.TITLE}
            </Typography>
            <Button onClick={closeModal}>
              <IconSVG
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="var(--black)"
                name="modal_cross"
              />
            </Button>
          </Box>
          <Box className={styles.controls}>
            <Box className={styles.filterProductBox}>
              <label className={styles.formLabel}>Filter Product</label>
              <FormControl className={styles.selectSection}>
                <Select
                  className={styles.selectBox}
                  value={filterProductId.toString()}
                  onChange={handleFilterProductsChange}
                >
                  <MenuItem
                    disabled
                    classes={{ root: styles.option }}
                    value={"-1"}
                  >
                    {ADJUSTMENT_MODAL_CONSTANTS.PLACEHOLDERS.PRODUCT}
                  </MenuItem>
                  {productTypes.map((productType, index) => (
                    <MenuItem
                      key={index}
                      value={productType.Id}
                      classes={{ root: styles.option }}
                    >
                      {productType.Description}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
            {filterProductCode !== "" && (
              <>
                <Box className={styles.searchByRadioBox}>
                  <label className={styles.formLabel}>
                    {ADJUSTMENT_MODAL_CONSTANTS.LABELS.SEARCH}
                  </label>
                  <RadioGroup
                    row
                    aria-labelledby="demo-radio-buttons-group-label"
                    defaultValue="description"
                    className={styles.radioInput}
                    value={isFilterByCode}
                    onChange={(e) => {
                      setIsFilterByCode(e.target.value as unknown as boolean);
                    }}
                  >
                    {filterProductCode !==
                    ADJUSTMENT_MODAL_CONSTANTS.PRODUCT_CODES.SPECTACLE_LENS ? (
                      <>
                        <FormControlLabel
                          value={false}
                          control={<Radio />}
                          label={ADJUSTMENT_MODAL_CONSTANTS.DESCRIPTION}
                        />
                        <FormControlLabel
                          value={true}
                          control={<Radio />}
                          label={ADJUSTMENT_MODAL_CONSTANTS.CODE}
                        />
                      </>
                    ) : (
                      <FormControlLabel
                        value={true}
                        control={<Radio />}
                        label={ADJUSTMENT_MODAL_CONSTANTS.OPC}
                      />
                    )}
                  </RadioGroup>
                </Box>

                <Box className={styles.searchBox}>
                  <Autocomplete
                    options={autoCompleteOptions}
                    getOptionLabel={(option) => option.ProductName}
                    loading={autoCompleteLoading}
                    onChange={(e, value) => {
                      setSelectedProduct(value);
                    }}
                    value={selectedProduct}
                    PaperComponent={(props) => (
                      <Box className={styles.autoCompleteBox}>
                        {props.children}
                      </Box>
                    )}
                    className={styles.autoComplete}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        margin="normal"
                        placeholder={
                          filterProductCode !==
                          ADJUSTMENT_MODAL_CONSTANTS.PRODUCT_CODES
                            .SPECTACLE_LENS
                            ? ADJUSTMENT_MODAL_CONSTANTS.PLACEHOLDERS
                                .DESCRIPTION_CODE
                            : ADJUSTMENT_MODAL_CONSTANTS.PLACEHOLDERS.OPC
                        }
                        fullWidth
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={styles.textInput}
                      />
                    )}
                  />
                </Box>
              </>
            )}
            {quantity !== null && (
              <Box className={styles.quantity}>
                <Typography variant="body1">
                  {ADJUSTMENT_MODAL_CONSTANTS.QUANTITY_HEADER} : {quantity}
                </Typography>
              </Box>
            )}
          </Box>
          {quantity !== null && (
            <Box className={styles.adjustBoxWrapper}>
              <Box className={styles.adjustBox}>
                <Typography variant="h2" className={styles.heading}>
                  {ADJUSTMENT_MODAL_CONSTANTS.ADJUST_INVENTORY_TITLE}
                </Typography>
                <Box className={styles.adjustControls}>
                  <Box className={styles.adjustQuantityBox}>
                    <label className={styles.formLabel}>
                      {ADJUSTMENT_MODAL_CONSTANTS.LABELS.ADJUST_QTY}
                    </label>
                    <TextField
                      value={adjustmentQuantity}
                      onChange={(e) => {
                        setErrors((prev) => ({ ...prev, adjQty: false }));
                        setExceedStockError(false);
                        setAdjustmentQuantity(parseInt(e.target.value));
                      }}
                      margin="normal"
                      placeholder={
                        ADJUSTMENT_MODAL_CONSTANTS.PLACEHOLDERS.QUANTITY
                      }
                      fullWidth
                      error={errors.adjQty || exceedStockError}
                      type="number"
                      className={styles.textInput}
                    />
                    {errors.adjQty && (
                      <FormHelperText
                        className={`${styles.error} ${styles.adjQtyError}`}
                        error
                      >
                        {ADJUSTMENT_VALIDATION_ERRORS.STOCK_ERROR}
                      </FormHelperText>
                    )}
                    {exceedStockError && (
                      <FormHelperText
                        className={`${styles.error} ${styles.adjQtyError}`}
                        error
                      >
                        {
                          ADJUSTMENT_VALIDATION_ERRORS.ADJ_STOCK_EXCEEDS_QTY_ERROR
                        }
                      </FormHelperText>
                    )}
                  </Box>
                  <Box className={styles.adjustReasonBox}>
                    <label className={styles.formLabel}>
                      {ADJUSTMENT_MODAL_CONSTANTS.LABELS.REASON}
                    </label>
                    <FormControl className={styles.selectSection}>
                      <Select
                        className={styles.selectBox}
                        value={selectedAdjustmentReason}
                        onChange={(e) => {
                          setErrors((prev) => ({ ...prev, adjReason: false }));
                          checkExceedQtyError(e.target.value as number);
                          setSelectedAdjustmentReason(e.target.value as number);
                        }}
                        error={errors.adjReason}
                      >
                        <MenuItem
                          disabled
                          classes={{ root: styles.option }}
                          value={-1}
                        >
                          {ADJUSTMENT_MODAL_CONSTANTS.PLACEHOLDERS.REASON}
                        </MenuItem>
                        {adjustmentReasons.map((adjustmentReason, idx) => (
                          <MenuItem
                            classes={{ root: styles.option }}
                            value={adjustmentReason.AdjustmentId}
                            key={idx}
                          >
                            {adjustmentReason.AdjustmentReason}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    {errors.adjReason && (
                      <FormHelperText className={styles.error} error>
                        {ADJUSTMENT_VALIDATION_ERRORS.REASON_ERROR}
                      </FormHelperText>
                    )}
                  </Box>
                  <Box className={styles.adjustRemarksBox}>
                    <label className={styles.formLabel}>
                      {ADJUSTMENT_MODAL_CONSTANTS.LABELS.REMARK}
                    </label>
                    <TextField
                      value={remarks}
                      onChange={(e) => {
                        setErrors((prev) => ({ ...prev, adjRemark: false }));
                        setRemarks(e.target.value);
                      }}
                      margin="normal"
                      placeholder={
                        ADJUSTMENT_MODAL_CONSTANTS.PLACEHOLDERS.REMARKS
                      }
                      fullWidth
                      className={styles.textInput}
                      inputProps={{ maxLength: 200 }}
                    />
                  </Box>
                </Box>
              </Box>
              <Button
                onClick={handleAdjustInventory}
                className={styles.primaryButton}
                variant="outlined"
              >
                {ADJUSTMENT_MODAL_CONSTANTS.ADJUST_BUTTON}
              </Button>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default AdjustmentsModalBody;
