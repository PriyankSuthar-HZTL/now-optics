import style from "./AddEditPromiseDay.module.scss";
import React, { useEffect, useState } from "react";
import searchIcon from "../../../../../../assets/Images/icons/search.svg";
import Image from "next/image";
import {
  AlertColor,
  Box,
  Button,
  TextField,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Typography,
  Autocomplete,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { Controller, useForm } from "react-hook-form";
import {
  FormDataPromiseDaySetupDTO,
  DCSelectionOption,
} from "@/types/order.types";
import {
  ORDER_GROUP_STATUS_CODE_ORDER_TYPE,
  PROMISE_DAY_ORDER_TYPE_CL,
  PROMISE_DAY_ORDER_TYPE_OTC,
  DefaultPromiseDayData,
} from "@/constants/order.constants";
import {
  GetOrderJobTypeDropdown,
  GetOrderServiceTypeDropdown,
  AddPromiseDayData,
  UpdatePromiseDayData,
  getPromiseDayById,
  GetOrderTypeDropdown,
  GetDistributionCenterDropdown,
  GetProductTypeDropdown,
  GetProductVariantDropdown,
  GetProductGroupDropdown,
  GetManufacturerDropdown,
  GetMasterProductDropdown,
  GetPromiseDayCLSubBrandDropdown,
} from "@/service/orderSetup.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SelectOption } from "@/types/Store.types";
import { useDebounce } from "@/hooks/useDebounce";
const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddEditPromiseDay = (props: any) => {
  const {
    register,
    setValue,
    handleSubmit,
    control,
    trigger,
    formState: { errors },
  } = useForm<FormDataPromiseDaySetupDTO>({
    defaultValues: DefaultPromiseDayData,
    mode: "onChange",
  });

  const [orderTypeSelectOptions, setOrderTypeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [distributionCenterSelectOptions, setDistributionCentereSelectOptions] =
    useState<DCSelectionOption[]>([]);
  const [orderJobTypeSelectOptions, setOrderJobTypeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [manuFacturerTypeSelectOptions, setManufacturerSelectOPtions] =
    useState<any[]>([]);
  const [productGroupSelectOptions, setProductGroupSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [productTypeSelectOptions, setProductTypeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [orderServiceTypeSelectOptions, setOrderServiceTypeSelectOptions] =
    useState<SelectOption[]>([]);
  const [productVariantSelectOptions, setProductVariantSelectOptions] =
    useState<any[]>([]);
  const [masterProductSelectOptions, setMasterProductSelectOptions] = useState<
    any[]
  >([]);
  const [clSubBrandSelectOptions, setCLSubBrandSelectOptions] = useState<any[]>(
    []
  );

  const [masterProductDefaultValue, setMasterProductDefaultValue] =
    useState<any>();

  const [selectedOrderType, setSelectedOrderType] = useState<string>("");
  const [selectedOrderTypeCode, setSelectedOrderTypeCode] =
    useState<string>("");
  const [selectedDistributionCenter, setSelectedDistributionCenter] =
    useState<string>("");
  const [selectedOrderJobType, setSelectedOrderJobType] = useState<string>("");
  const [selectedManufacturer, setSelectedManufacturer] = useState<any>(null);
  const [selectedOrderServiceType, setSelectedOrderServiceType] =
    useState<string>("");
  const [selectedProductVariant, setSelectedProductVariant] =
    useState<string>("");
  const [selectedProductType, setSelectedProductType] = useState<string>("");
  const [selectedProductGroup, setSelectedProductGroup] = useState<string>("");
  const [selectedMasterProduct, setSelectedMasterProduct] =
    useState<string>("");
  const [selectedCLSubBrand, setSelectedCLSubBrand] = useState<number>();
  const [promiseDay, setPromiseDay] = useState<number>();
  const [isMasterProductSelectLoading, setIsMasterProductSelectLoading] =
    useState<boolean>(false);
  const [isCLSubBrandSelectLoading, setIsCLSubBrandSelectLoading] =
    useState<boolean>(false);
  const [isProductVariantSelectLoading, setIsProductVariantSelectLoading] =
    useState<boolean>(false);
  const [isManufacturerSelectLoading, setIsManufacturerSelectLoading] =
    useState<boolean>(false);
  const [masterProductInputValue, setMasterProductInputValue] =
    useState<string>("");
  const masterProductInputValueDebounced = useDebounce(
    masterProductInputValue,
    500
  );

  const [clSubBrandInputValue, setCLSubBrandInputValue] = useState<string>("");
  const clSubBrandInputValueDebounced = useDebounce(clSubBrandInputValue, 500);

  const [productVariantInputValue, setProductVariantInputValue] =
    useState<string>("");
  const [manufacturerInputValue, setManufacturerInputValue] =
    useState<string>("");
  const debouncedProductVariant = useDebounce(productVariantInputValue, 500);
  const manufacturerInputValueDebounced = useDebounce(
    manufacturerInputValue,
    500
  );

  const { showSnackBar } = useSnackBar();

  const checkOrderTypeOCAndSP = [
    PROMISE_DAY_ORDER_TYPE_OTC,
    ORDER_GROUP_STATUS_CODE_ORDER_TYPE,
  ];

  const toNumberOrNull = (value: any) =>
    value !== null && value !== "" ? Number(value) : null;

  const handleInputChange = (event: any, type: string, value?: string) => {
    switch (type) {
      case "OrderTypeId":
        setSelectedOrderType(event.target.value);
        break;
      case "ManufacturerId":
        setSelectedManufacturer(value || "");
        break;
      case "CLSubBrandId":
        setSelectedCLSubBrand(Number(value));
        break;
      case "OrderServiceTypeId":
        setSelectedOrderServiceType(event.target.value);
        break;
      case "DistributionCenterId":
        setSelectedDistributionCenter(event.target.value);
        break;
      case "ProductTypeId":
        setSelectedProductType(event.target.value);
        break;
      case "ProductGroupId":
        setSelectedProductGroup(event.target.value);
        break;
      case "MasterProductId":
        setSelectedMasterProduct(value || "");
        break;
      case "ProductVariantId":
        setSelectedProductVariant(value || "");
        setValue("ProductVariantId", Number(value));
        break;
      case "PromiseDays":
        setPromiseDay(event.target.value);
        break;
    }
  };

  const handleClose = () => {
    props.setModalOpen(false);
    props.setIsEditMode(false);
  };

  const getProductVariantOptions = async (
    productTypeId: number,
    text: string
  ) => {
    setIsProductVariantSelectLoading(true);
    try {
      const response = await GetProductVariantDropdown(productTypeId, text);
      setProductVariantSelectOptions(response?.data?.Result?.Data);
      setIsProductVariantSelectLoading(false);
    } catch (err: any) {
      setIsProductVariantSelectLoading(false);
      showSnackBar(
        err.response
          ? err?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const getManufacturerOptions = async (text: string) => {
    setIsManufacturerSelectLoading(true);
    try {
      const response = await GetManufacturerDropdown(text);
      setManufacturerSelectOPtions(response?.data?.Result);
      setIsManufacturerSelectLoading(false);
    } catch (err: any) {
      setIsManufacturerSelectLoading(false);
      showSnackBar(
        err.response
          ? err?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const getDetails = async () => {
    const result = await Promise.all([
      getPromiseDayById(Number(props.selectedPromiseData?.Id)),
    ]);

    setSelectedOrderType(result[0].data.Result?.OrderTypeId);
    setSelectedOrderServiceType(result[0].data.Result?.OrderServiceTypeId);
    setSelectedProductGroup(result[0].data.Result?.ProductGroupId);
    setSelectedManufacturer(result[0].data.Result?.Manufacturer?.Id);
    setPromiseDay(result[0].data.Result?.PromiseDays);
    setSelectedProductType(result[0].data.Result?.ProductTypeId);
    setSelectedDistributionCenter(result[0].data.Result?.DistributionCenterId);
    setSelectedProductVariant(result[0].data.Result?.ProductVariant?.Id);
    setSelectedMasterProduct(result[0].data.Result?.MasterProduct?.Id);
    setSelectedCLSubBrand(result[0].data.Result?.ClsubBrand?.Id);

    setMasterProductSelectOptions([
      ...masterProductSelectOptions,
      result[0].data.Result?.MasterProduct,
    ]);
    setProductVariantSelectOptions([
      ...productVariantSelectOptions,
      result[0].data.Result?.ProductVariant,
    ]);
    setCLSubBrandSelectOptions([
      ...clSubBrandSelectOptions,
      result[0].data.Result?.ClsubBrand,
    ]);
    setManufacturerSelectOPtions([
      ...manuFacturerTypeSelectOptions,
      result[0].data.Result?.Manufacturer,
    ]);

    return result[0].data.Result;
  };

  const getPrefilledFieldData = async () => {
    const result = await Promise.all([
      GetOrderTypeDropdown(),
      GetOrderJobTypeDropdown(),
      GetOrderServiceTypeDropdown(),
      GetDistributionCenterDropdown(),
      GetProductGroupDropdown(),
      GetProductTypeDropdown(),
    ]);

    setOrderTypeSelectOptions(result[0].data.Result);
    setOrderJobTypeSelectOptions(result[1].data.Result);
    setOrderServiceTypeSelectOptions(result[2].data.Result);
    setDistributionCentereSelectOptions(result[3].data.Result);
    setProductGroupSelectOptions(result[4].data.Result);
    setProductTypeSelectOptions(result[5].data.Result);

    if (props.isEditMode) {
      const formData = await getDetails();
      setMasterProductSelectOptions(
        formData?.MasterProduct
          ? [...masterProductSelectOptions, formData?.MasterProduct]
          : masterProductSelectOptions
      );
      setProductVariantSelectOptions(
        formData?.ProductVariant
          ? [...productVariantSelectOptions, formData?.ProductVariant]
          : productVariantSelectOptions
      );
      setCLSubBrandSelectOptions(
        formData?.ClsubBrand
          ? [...clSubBrandSelectOptions, formData.ClsubBrand]
          : clSubBrandSelectOptions
      );
      setManufacturerSelectOPtions(
        formData?.Manufacturer
          ? [...manuFacturerTypeSelectOptions, formData?.Manufacturer]
          : manuFacturerTypeSelectOptions
      );

      setMasterProductDefaultValue(formData?.MasterProduct);

      if (formData?.MasterProduct) {
        setMasterProductInputValue(formData?.MasterProduct.Description);
      }

      if (formData?.ProductVariant) {
        setProductVariantInputValue(formData?.ProductVariant.ProductName);
      }

      if (formData?.Manufacturer) {
        setManufacturerInputValue(formData?.Manufacturer.Description);
      }
      setValue("OrderTypeId", formData?.OrderTypeId || "");
      setValue("ManufacturerId", formData?.ManufacturerId || "");
      setValue("OrderServiceTypeId", formData?.OrderServiceTypeId || "");
      setValue("DistributionCenterId", formData?.DistributionCenterId || "");
      setValue("ProductTypeId", formData?.ProductTypeId || "");
      setValue("ProductGroupId", formData?.ProductGroupId || "");
      setValue("MasterProductId", formData?.MasterProductId || "");
      setValue("ProductVariantId", formData?.ProductVariantId || "");
      setValue("PromiseDays", formData?.PromiseDays || "");
    }
  };

  const handleProductVariantInputChange = (inputValue: string) => {
    setProductVariantInputValue(inputValue);
  };

  useEffect(() => {
    getPrefilledFieldData();
  }, []);

  useEffect(() => {
    const selectedOrderTypeObj = orderTypeSelectOptions.find(
      (option: any) => option.Id === selectedOrderType
    );

    if (selectedOrderTypeObj) {
      setSelectedOrderTypeCode(selectedOrderTypeObj.Code);
    }
  }, [selectedOrderType]);

  useEffect(() => {
    if (
      debouncedProductVariant?.length >= 3 &&
      debouncedProductVariant !==
        productVariantSelectOptions?.find(
          (item) => item.Id === selectedProductVariant
        )?.ProductName
    ) {
      getProductVariantOptions(
        Number(selectedProductType),
        debouncedProductVariant
      );
    }
  }, [debouncedProductVariant]);

  useEffect(() => {
    if (
      manufacturerInputValueDebounced?.length >= 3 &&
      manufacturerInputValueDebounced !== selectedManufacturer?.Description
    ) {
      getManufacturerOptions(manufacturerInputValueDebounced);
    }
  }, [manufacturerInputValueDebounced]);

  const onSubmit = (data: FormDataPromiseDaySetupDTO) => {
    const postData = {
      OrderTypeId: toNumberOrNull(selectedOrderType),
      ManufacturerId: toNumberOrNull(selectedManufacturer),
      ClsubBrandId:
        selectedOrderTypeCode?.toString() == PROMISE_DAY_ORDER_TYPE_CL
          ? toNumberOrNull(selectedCLSubBrand)
          : null,
      OrderServiceTypeId: toNumberOrNull(selectedOrderServiceType),
      DistributionCenterId: toNumberOrNull(selectedDistributionCenter),
      ProductTypeId: toNumberOrNull(selectedProductType),
      ProductGroupId: toNumberOrNull(selectedProductGroup),
      MasterProductId: toNumberOrNull(selectedMasterProduct),
      ProductVariantId: toNumberOrNull(selectedProductVariant),
      PromiseDays: toNumberOrNull(promiseDay),
    };
    if (!props.isEditMode) {
      AddPromiseDayData(postData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getPromiseDayTableData();
        })
        .catch((err: any) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else {
      const updateData = {
        ...postData,
        Id:
          data?.Id !== undefined ? Number(props.selectedPromiseData?.Id) : null,
      };

      UpdatePromiseDayData(updateData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getPromiseDayTableData();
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

  const getMasterProductSelectOptions = async (
    productTypeId: number,
    inputString: string
  ) => {
    setIsMasterProductSelectLoading(true);
    try {
      const response = await GetMasterProductDropdown(
        productTypeId,
        inputString
      );
      const data = response?.data?.Result;
      setMasterProductSelectOptions(data);
      setIsMasterProductSelectLoading(false);
    } catch (error: any) {
      setIsMasterProductSelectLoading(false);
      showSnackBar(
        error.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const getCLSubBrandSelectOptions = async (inputString: string) => {
    setIsCLSubBrandSelectLoading(true);
    try {
      const response = await GetPromiseDayCLSubBrandDropdown(inputString);
      const data = response?.data?.Result;
      setCLSubBrandSelectOptions(data);
      setIsCLSubBrandSelectLoading(false);
    } catch (error: any) {
      setIsCLSubBrandSelectLoading(false);
      showSnackBar(
        error.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const handleCLSubBrandInputChange = (inputValue: string) => {
    setCLSubBrandInputValue(inputValue);
  };

  useEffect(() => {
    if (
      clSubBrandInputValueDebounced?.length >= 3 &&
      clSubBrandInputValueDebounced !==
        clSubBrandSelectOptions?.find((item) => item.Id === selectedCLSubBrand)
          ?.Description
    ) {
      getCLSubBrandSelectOptions(clSubBrandInputValueDebounced);
    }
  }, [clSubBrandInputValueDebounced]);

  useEffect(() => {
    if (
      masterProductInputValueDebounced?.length >= 3 &&
      selectedProductType &&
      masterProductInputValueDebounced !==
        masterProductSelectOptions?.find(
          (item) => item.Id === selectedMasterProduct
        )?.Description
    ) {
      getMasterProductSelectOptions(
        Number(selectedProductType),
        masterProductInputValueDebounced
      );
    }
  }, [masterProductInputValueDebounced]);

  return (
    <Box className={style.appointmentStatusModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props.isEditMode ? "Edit" : "Add"} Promise Day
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
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Box className={style.formGroup}>
              <InputLabel className={style.inputLabel} htmlFor="OrderTypeId">
                Order Type
              </InputLabel>
              <Select
                labelId="bIOrderTypeId"
                id="bIOrderTypeId"
                {...register("OrderTypeId")}
                className={style.selectInput}
                data-testid="order-type-id"
                displayEmpty
                size="small"
                fullWidth
                onChange={(e) => handleInputChange(e, "OrderTypeId")}
                value={selectedOrderType}
                placeholder="Enter the order type"
              >
                <MenuItem value="">
                  <p className={style.disabledMenuItem}>Select order type</p>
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
            </Box>
          </Grid>

          {selectedOrderTypeCode?.toString() == PROMISE_DAY_ORDER_TYPE_CL && (
            <Grid item xs={12} md={6}>
              <Box className={style.formGroup}>
                <InputLabel className={style.inputLabel} htmlFor="CLSubBrandId">
                  Contact Lens Brand
                </InputLabel>
                <Autocomplete
                  disableClearable
                  filterSelectedOptions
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
                  id="CLSubBrandId"
                  options={clSubBrandSelectOptions || []}
                  getOptionLabel={(option) => option.Description || ""}
                  value={clSubBrandSelectOptions?.find(
                    (item) => item.Id === selectedCLSubBrand
                  )}
                  onChange={(e, value) =>
                    handleInputChange(e, "CLSubBrandId", value?.Id)
                  }
                  loading={isCLSubBrandSelectLoading}
                  inputValue={clSubBrandInputValue}
                  onInputChange={(event, value) => {
                    handleCLSubBrandInputChange(value);
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder={"Enter contact lens brand"}
                      name="CLSubBrandId"
                    />
                  )}
                />
              </Box>
            </Grid>
          )}

          <Grid item xs={12} md={6}>
            <Box className={style.formGroup}>
              <InputLabel className={style.inputLabel} htmlFor="ProductTypeId">
                Product Type
              </InputLabel>
              <Select
                labelId="bIProductTypeId"
                id="bIProductTypeId"
                className={style.selectInput}
                data-testid="product-type-id"
                displayEmpty
                size="small"
                fullWidth
                value={selectedProductType}
                {...register("ProductTypeId")}
                onChange={(e) => handleInputChange(e, "ProductTypeId")}
              >
                <MenuItem value="">
                  <p className={style.disabledMenuItem}>Select product type</p>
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
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box className={style.formGroup}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="OrderServiceTypeId"
              >
                Order Service Type
              </InputLabel>
              <Select
                labelId="bIOrderServiceTypeId"
                id="bIOrderServiceTypeId"
                {...register("OrderServiceTypeId")}
                className={style.selectInput}
                data-testid="spectacle-service-type-id"
                displayEmpty
                size="small"
                fullWidth
                onChange={(e) => handleInputChange(e, "OrderServiceTypeId")}
                value={selectedOrderServiceType}
              >
                <MenuItem value="">
                  <p className={style.disabledMenuItem}>
                    Select order service type
                  </p>
                </MenuItem>
                {orderServiceTypeSelectOptions.map((option: SelectOption) => {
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
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Controller
              name="MasterProductId"
              control={control}
              render={({ field, fieldState }) => (
                <Box className={style.formGroup}>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="MasterProductId"
                  >
                    Master Product
                  </InputLabel>
                  <Autocomplete
                    disabled={selectedProductType ? false : true}
                    filterSelectedOptions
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
                    id="MasterProductId"
                    options={masterProductSelectOptions || []}
                    getOptionLabel={(option) => option.Description}
                    defaultValue={masterProductSelectOptions?.find(
                      (item) => item.Id?.toString() === `${field.value}`
                    )}
                    value={masterProductSelectOptions?.find(
                      (item) => item.Id?.toString() === `${field.value}`
                    )}
                    onChange={(e, value) => {
                      handleInputChange(e, "MasterProductId", value?.Id);
                      setValue("MasterProductId", value?.Id);
                      trigger("MasterProductId");
                      setMasterProductInputValue(value?.Description);
                    }}
                    loading={isMasterProductSelectLoading}
                    inputValue={masterProductInputValue}
                    disableClearable
                    onInputChange={(_event, value) => {
                      if (_event?.type === "change") {
                        setMasterProductInputValue(value);
                        trigger("MasterProductId");
                        if (!value) {
                          setValue("MasterProductId", null);
                          setSelectedMasterProduct("");
                          trigger("MasterProductId");
                        }
                      }
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        placeholder={"Enter master product"}
                        name="MasterProductId"
                      />
                    )}
                  />
                </Box>
              )}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Controller
              name="ProductVariantId"
              control={control}
              render={({ field, fieldState }) => (
                <Box className={style.formGroup}>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="ProductVariantId"
                  >
                    Product Variant
                  </InputLabel>
                  <Autocomplete
                    disableClearable
                    className={style.multipleSelectInput}
                    filterSelectedOptions
                    disabled={selectedProductType ? false : true}
                    defaultValue={productVariantSelectOptions?.find(
                      (item) => item.Id?.toString() === `${field.value}`
                    )}
                    value={productVariantSelectOptions?.find(
                      (item) => item.Id?.toString() === `${field.value}`
                    )}
                    options={productVariantSelectOptions || []}
                    onChange={(e, value) => {
                      handleInputChange(e, "ProductVariantId", value?.Id);
                      setValue("ProductVariantId", value?.Id);
                      trigger("ProductVariantId");
                      setProductVariantInputValue(value?.ProductName);
                    }}
                    onInputChange={(_event, value) => {
                      if (_event?.type === "change") {
                        setProductVariantInputValue(value);
                        trigger("ProductVariantId");
                        if (!value) {
                          setValue("ProductVariantId", null);
                          setSelectedProductVariant("");
                          trigger("ProductVariantId");
                        }
                      }
                    }}
                    inputValue={productVariantInputValue}
                    getOptionLabel={(option) => option?.ProductName || ""}
                    loading={isProductVariantSelectLoading}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        placeholder="Enter product variant"
                        variant="outlined"
                        name="ProductVariantId"
                      />
                    )}
                  />
                </Box>
              )}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Box className={style.formGroup}>
              <InputLabel className={style.inputLabel} htmlFor="ProductGroupId">
                Product Group
              </InputLabel>
              <Select
                labelId="bIProductGroupId"
                id="bIProductGroupId"
                {...register("ProductGroupId")}
                className={style.selectInput}
                data-testid="payment-category-id"
                displayEmpty
                size="small"
                fullWidth
                onChange={(e) => handleInputChange(e, "ProductGroupId")}
                value={selectedProductGroup}
              >
                <MenuItem value="">
                  <p className={style.disabledMenuItem}>Select product group</p>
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
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Controller
              name="ManufacturerId"
              control={control}
              render={({ field, fieldState }) => (
                <Box className={style.formGroup}>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="ManufacturerId"
                  >
                    Manufacturer
                  </InputLabel>
                  <Autocomplete
                    disableClearable
                    className={style.multipleSelectInput}
                    filterSelectedOptions
                    defaultValue={manuFacturerTypeSelectOptions?.find(
                      (item) => item.Id?.toString() === `${field.value}`
                    )}
                    value={manuFacturerTypeSelectOptions?.find(
                      (item) => item.Id?.toString() === `${field.value}`
                    )}
                    options={manuFacturerTypeSelectOptions || []}
                    onChange={(e, value) => {
                      handleInputChange(e, "ManufacturerId", value?.Id);
                      setValue("ManufacturerId", value?.Id);
                      trigger("ManufacturerId");
                      setManufacturerInputValue(value?.Description);
                    }}
                    getOptionLabel={(option) => option?.Description || ""}
                    inputValue={manufacturerInputValue}
                    onInputChange={(_event, value) => {
                      if (_event?.type === "change") {
                        setManufacturerInputValue(value);
                        trigger("ManufacturerId");
                        if (!value) {
                          setValue("ManufacturerId", null);
                          setSelectedManufacturer("");
                          trigger("ManufacturerId");
                        }
                      }
                    }}
                    loading={isManufacturerSelectLoading}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        placeholder="Enter manufacture"
                        variant="outlined"
                        name="ManufacturerId"
                        id="ManufacturerId"
                      />
                    )}
                  />
                </Box>
              )}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Box className={style.formGroup}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="DistributionCenterId"
              >
                DC
              </InputLabel>
              <Select
                labelId="bIDistributionCenterId"
                id="bIDistributionCenterId"
                {...register("DistributionCenterId")}
                className={style.selectInput}
                data-testid="payment-category-id"
                displayEmpty
                size="small"
                fullWidth
                onChange={(e) => handleInputChange(e, "DistributionCenterId")}
                value={selectedDistributionCenter}
              >
                <MenuItem value="">
                  <p className={style.disabledMenuItem}>Select DC</p>
                </MenuItem>
                {distributionCenterSelectOptions.map(
                  (option: DCSelectionOption) => {
                    return (
                      <MenuItem
                        value={option.Id}
                        key={option.Id}
                        className={style.menuItem}
                      >
                        {option.DistributionNumber}
                      </MenuItem>
                    );
                  }
                )}
              </Select>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box className={style.formGroup}>
              <InputLabel className={style.inputLabel} htmlFor="PromiseDays">
                Promise Day *
              </InputLabel>
              <TextField
                variant="outlined"
                placeholder="Enter the promise days"
                {...register("PromiseDays", {
                  required: true,
                  maxLength: 100,
                })}
                className={style.textInput}
                fullWidth
                onChange={(e) => handleInputChange(e, "PromiseDays")}
                value={promiseDay}
                error={!!errors.PromiseDays}
              />
              {errors.PromiseDays && errors.PromiseDays.type === "required" && (
                <FormHelperText className={style.error}>
                  {"Please enter promise day"}
                </FormHelperText>
              )}
            </Box>
          </Grid>
        </Grid>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`${style.updateBtn} rightAlignedActionBtn`}
        >
          {props.isEditMode ? "UPDATE" : "ADD"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddEditPromiseDay;
