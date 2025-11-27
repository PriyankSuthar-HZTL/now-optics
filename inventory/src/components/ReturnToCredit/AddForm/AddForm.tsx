import React, { FC, useEffect, useState } from "react";
import styles from "./AddForm.module.scss";
import {
  Autocomplete,
  Box,
  Button,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import {
  AddReturnToCreditDTO,
  OrderNumberAutoCompleteDTO,
  ProductDTO,
  storeDTO,
} from "@/types/types";
import { DropdownDTO } from "@/types/replenishment.types";
import {
  getOrderNumberAutoCompleteOptions,
  getProductsListFromOrderNumberId,
  GetStoreDropdown,
} from "@/service/returnToCredit.service";
import { useDebounce } from "@/hooks/useDebounce";
import styled from "@emotion/styled";
import { AppEvents } from "@root/host/src/constants/common.constants";
import { useAppSelector } from "@root/host/src/store/useStore";

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
    padding: "1px 0px 1px 5px",
  },
}));

interface AddFormProps {
  formData: AddReturnToCreditDTO;
  setFormData: React.Dispatch<React.SetStateAction<AddReturnToCreditDTO>>;
  addDataToTable: (storeId: number) => void;
  checkExistingUPC: () => boolean;
}

const AddForm: FC<AddFormProps> = ({
  formData,
  setFormData,
  addDataToTable,
  checkExistingUPC,
}) => {
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const [autoCompleteOrderNumberOptions, setAutoCompleteOrderNumberOptions] =
    useState<OrderNumberAutoCompleteDTO[]>([]);
  const [autoCompleteStoreOptions, setAutoCompleteStoreOptions] = useState<
    storeDTO[]
  >([]);
  const [orderNumberSearchTerm, setOrderNumberSearchTerm] = useState("");
  const [selectedStoreSearchTerm, setSelectedStoreSearchTerm] = useState("");
  const debouncedOrderNumberSearchTerm = useDebounce(
    orderNumberSearchTerm,
    500
  );
  const debouncedSelectedStoreSearchTerm = useDebounce(
    selectedStoreSearchTerm,
    500
  );
  const [autoCompleteOrderNumberLoading, setAutoCompleteOrderNumberLoading] =
    useState(false);
  const [autoCompleteStoreLoading, setAutoCompleteStoreLoading] =
    useState(false);
  const [orderNumberSelectedOption, setOrderNumberSelectedOption] = useState<
    OrderNumberAutoCompleteDTO | undefined
  >(undefined);
  const [storeSelectedOption, setStoreSelectedOption] = useState<
    DropdownDTO | undefined
  >(undefined);
  const [products, setProducts] = useState<ProductDTO[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<
    ProductDTO | undefined
  >(undefined);
  const [selectedStoreNumber, setSelectedStoreNumber] = useState("");
  const storeId =
    JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id ?? "";
  const [formError, setFormError] = useState({
    orderNumber: {
      error: false,
      message: "Please enter order number",
    },
    qty: {
      error: false,
      message: "Please enter quantity",
    },
    upcNumber: {
      error: false,
      message: "Please enter upc number",
    },
    store: {
      error: false,
      message: "Please select store",
    },
  });
  const handleOrderNumberSearchTerm = (term: string) => {
    if (term.length < 3) {
      return;
    }
    if (
      orderNumberSelectedOption &&
      orderNumberSelectedOption.OrderNumber === term
    )
      return;
    setAutoCompleteOrderNumberLoading(true);
    const selectedStore = isCDC ? storeSelectedOption?.Id : storeId;
    getOrderNumberAutoCompleteOptions(selectedStore, term)
      .then((data) => {
        setAutoCompleteOrderNumberOptions(data.data.Result);
      })
      .catch((err: any) => {
        console.log(err);
      })
      .finally(() => setAutoCompleteOrderNumberLoading(false));
  };
  function handleStoreSearchTerm(debouncedSelectedStoreSearchTerm: string) {
    if (debouncedSelectedStoreSearchTerm.length < 3) {
      return;
    }
    if (
      storeSelectedOption &&
      storeSelectedOption.Code === debouncedSelectedStoreSearchTerm
    )
      return;
    setAutoCompleteStoreLoading(true);
    GetStoreDropdown(debouncedSelectedStoreSearchTerm)
      .then((data) => {
        setAutoCompleteStoreOptions(data.data.Result);
      })
      .catch((err: any) => {
        console.log(err);
      })
      .finally(() => setAutoCompleteStoreLoading(false));
  }

  useEffect(
    () => handleOrderNumberSearchTerm(debouncedOrderNumberSearchTerm),
    [debouncedOrderNumberSearchTerm]
  );

  useEffect(() => {
    if (isCDC) {
      handleStoreSearchTerm(debouncedSelectedStoreSearchTerm);
    }
  }, [debouncedSelectedStoreSearchTerm]);

  useEffect(() => {
    if (!orderNumberSelectedOption) return;
    getProductsListFromOrderNumberId(orderNumberSelectedOption.OrderId)
      .then((data) => {
        const productList: ProductDTO[] = data.data.Result;
        setProducts(productList);
      })
      .catch((err: any) => {
        console.log(err);
      });
  }, [orderNumberSelectedOption]);

  const resetForm = () => {
    setSelectedProduct(undefined);
  };

  const handleAdd = () => {
    const newFormerror = { ...formError };
    if (checkExistingUPC()) return;
    if (!formData.orderNumber) {
      newFormerror.orderNumber = {
        error: true,
        message: "Please enter order number",
      };
    }
    if (!formData.upcNumber || formData.upcNumber === "0") {
      newFormerror.upcNumber = {
        error: true,
        message: "Please enter upc number",
      };
    }
    if (!formData.qty) {
      newFormerror.qty = {
        error: true,
        message: "Please enter quantity",
      };
    }
    if (!storeSelectedOption && isCDC) {
      newFormerror.store = {
        error: true,
        message: "Please select store",
      };
    }
    setFormError(newFormerror);
    if (
      formData.orderNumber &&
      formData.upcNumber &&
      formData.qty &&
      (isCDC ? storeSelectedOption : true) 
    ) {
      addDataToTable(storeSelectedOption?.Id ?? 0);
      resetForm();
      setFormError({
        orderNumber: {
          error: false,
          message: "Please enter order number",
        },
        qty: {
          error: false,
          message: "Please enter quantity",
        },
        upcNumber: {
          error: false,
          message: "Please enter upc number",
        },
        store: {
          error: false,
          message: "Please select store",
        },
      });
    }
  };

  //setting the selected store Number
  const selectStoreSet = () => {
    const selectedStoreNumber = JSON.parse(
      localStorage?.getItem("selectedStore") as string
    )?.StoreNumber;
    setSelectedStoreNumber(selectedStoreNumber);
  };
  useEffect(() => {
    selectStoreSet();
    window.addEventListener(AppEvents.STORE_CHANGE, () => {
      selectStoreSet();
    });

    return () => {
      window.removeEventListener(AppEvents.STORE_CHANGE, () => {});
    };
  }, []);

  return (
    <div className={styles.container}>
      <Grid container columnSpacing={2} rowSpacing={1}>
        <Grid item xs={6}>
          <InputLabel className={styles.inputLabel} htmlFor="redemptionQty">
            Store
          </InputLabel>
          {!isCDC && (
            <TextField
              margin="normal"
              fullWidth
              id="store"
              placeholder={"Store"}
              name="store"
              type="text"
              disabled
              className={`${styles.textInput}`}
              value={selectedStoreNumber}
              error={formError.store.error}
              helperText={formError.store.error && formError.store.message}
            />
          )}
          {isCDC && (
            <Autocomplete
              key={"autocomplete-key"}
              options={autoCompleteStoreOptions}
              inputValue={selectedStoreSearchTerm}
              disableClearable
              onInputChange={(e, newValue, reason) => {
                setSelectedStoreSearchTerm(newValue);
              }}
              getOptionLabel={(option) => option.Code}
              loading={autoCompleteStoreLoading}
              onChange={(e, value) => {
                if (value === null) return;
                const newSelectedOption: DropdownDTO =
                  autoCompleteStoreOptions.filter(
                    (option) => option.Id === value.Id
                  )[0];
                setStoreSelectedOption(newSelectedOption);
                setFormError({
                  ...formError,
                  store: {
                    error: false,
                    message: "Please select store",
                  },
                });
              }}
              value={storeSelectedOption}
              PaperComponent={(props) => (
                <Box className={styles.autoCompleteBox}>{props.children}</Box>
              )}
              renderInput={(params) => (
                <CustomTextField
                  {...params}
                  margin="normal"
                  placeholder="Select Store"
                  fullWidth
                  className={`${styles.textInput} ${styles.editIdInput}`}
                  error={formError.store.error}
                  helperText={formError.store.error && formError.store.message}
                />
              )}
            />
          )}
        </Grid>
        <Grid item xs={6}>
          <InputLabel className={styles.inputLabel} htmlFor="redemptionQty">
            Order Number
          </InputLabel>
          <Autocomplete
            key={"autocomplete-key"}
            options={autoCompleteOrderNumberOptions}
            inputValue={orderNumberSearchTerm}
            disableClearable
            onInputChange={(e, newValue, reason) => {
              setOrderNumberSearchTerm(newValue);
            }}
            getOptionLabel={(option) => option.OrderNumber}
            loading={autoCompleteOrderNumberLoading}
            onChange={(e, value) => {
              if (value === null) return;
              const newSelectedOption: OrderNumberAutoCompleteDTO =
                autoCompleteOrderNumberOptions.filter(
                  (option) => option.OrderId === value.OrderId
                )[0];
              setOrderNumberSelectedOption(newSelectedOption);
              setFormData({
                ...formData,
                upcNumber: "0",
                orderId: newSelectedOption.OrderId,
                orderNumber: newSelectedOption.OrderNumber,
              });
              setFormError({
                ...formError,
                orderNumber: {
                  error: false,
                  message: "Please enter order number",
                },
              });
              setSelectedProduct(undefined);
            }}
            value={orderNumberSelectedOption}
            PaperComponent={(props) => (
              <Box className={styles.autoCompleteBox}>{props.children}</Box>
            )}
            renderInput={(params) => (
              <CustomTextField
                {...params}
                margin="normal"
                placeholder="Enter Order Number"
                fullWidth
                className={`${styles.textInput} ${styles.editIdInput}`}
                error={formError.orderNumber.error}
                helperText={
                  formError.orderNumber.error && formError.orderNumber.message
                }
              />
            )}
          />
        </Grid>
        <Grid item xs={3}>
          <InputLabel className={styles.inputLabel} htmlFor="redemptionQty">
            UPC Number
          </InputLabel>
          <Select
            labelId="orderType"
            id="orderType"
            name="orderTypeId"
            required
            className={`${styles.selectInput} ${
              formError.upcNumber.error && styles.inputError
            }`}
            value={formData.upcNumber}
            error={formError.upcNumber.error}
            onChange={(e) => {
              setFormData({
                ...formData,
                upcNumber: e.target.value,
                productName:
                  products.find((product) => product.Upc === e.target.value)
                    ?.ProductName ?? "",
                productVariantId:
                  products.find((product) => product.Upc === e.target.value)
                    ?.ProductVariantId ?? 0,
              });
              setFormError({
                ...formError,
                upcNumber: {
                  error: false,
                  message: "Please enter upc number",
                },
              });
              if (e.target.value !== "0")
                setSelectedProduct(
                  products.find((product) => product.Upc === e.target.value)
                );
              else setSelectedProduct(undefined);
            }}
          >
            <MenuItem value="0">{"Select UPC"}</MenuItem>
            {products?.map((product) => {
              return (
                <MenuItem value={product.Upc} key={product.Upc}>
                  {product.Upc}
                </MenuItem>
              );
            })}
          </Select>
          {formError.upcNumber.error && (
            <FormHelperText className={styles.helpText}>
              {formError.upcNumber.message}
            </FormHelperText>
          )}
        </Grid>
        <Grid item xs={3}>
          <InputLabel className={styles.inputLabel} htmlFor="redemptionQty">
            Product Name
          </InputLabel>
          <TextField
            margin="normal"
            fullWidth
            id="productName"
            placeholder={"Product Name"}
            name="productName"
            type="text"
            disabled
            className={`${styles.textInput} ${styles.disabled}`}
            value={selectedProduct?.ProductName ?? ""}
          />
        </Grid>
        <Grid item xs={3}>
          <InputLabel className={styles.inputLabel} htmlFor="redemptionQty">
            Qty
          </InputLabel>
          <TextField
            margin="normal"
            fullWidth
            id="store"
            placeholder={"Store"}
            name="store"
            type="text"
            inputProps={{
              pattern: "[0-9]*",
            }}
            onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
              e.target.value = e.target.value.replace(/[^0-9]/g, "");
            }}
            className={`${styles.textInput}`}
            value={formData.qty}
            error={formError.qty.error}
            helperText={formError.qty.error && formError.qty.message}
            onChange={(e) => {
              if (
                parseInt(e.target.value) < 0 ||
                parseInt(e.target.value) >
                  (selectedProduct?.Quantity ?? 100000000) ||
                (e.target.value !== "" && isNaN(parseInt(e.target.value)))
              )
                return;
              setFormData({
                ...formData,
                qty: e.target.value !== "" ? parseInt(e.target.value) : 0,
              });
              setFormError({
                ...formError,
                qty: {
                  error: false,
                  message: "Please enter quantity",
                },
              });
            }}
          />
          {selectedProduct && (
            <Box className={styles.inputLabel}>
              Max Qty: {selectedProduct?.Quantity}
            </Box>
          )}
        </Grid>
        <Grid
          item
          display="flex"
          justifyContent="flex-end"
          flexGrow="1"
          className={`${selectedProduct && styles.bottomPadding}`}
        >
          <Button className={styles.addButton} onClick={handleAdd}>
            Add
          </Button>
        </Grid>
      </Grid>
    </div>
  );
};

export default AddForm;
