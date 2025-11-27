/* eslint-disable @next/next/no-img-element */
import {
  AlertColor,
  Autocomplete,
  Box,
  Button,
  Checkbox,
  Chip,
  FormControlLabel,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  styled,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import style from "./AddCountDetailForm.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import { CommonConstants, CountDetail } from "@/constants/countDetail.constant";
import {
  GetCompanyDropdown,
  GetDistrictDropdown,
  GetStoreDropdown,
  getAllMasterLookupByType,
  getOptionsByBrandCode,
} from "../../../../../host/src/service/common.service";
import UntickIcon from "../../../../../assets/Images/icons/checkbox-pri.svg";
import TickIcon from "../../../../../assets/Images/icons/checkBox.svg";
import {
  CountDetailFormDTO,
  CountProductSearch,
  FormDTO,
  SelectOptionDTO,
} from "@/types/countDetail.types";
import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { useDebounce } from "@/hooks/useDebounce";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  DATE_TIME_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { STORE_ERROR_MESSAGE } from "@root/host/src/constants/store.constants";
import {
  CreateSchedule,
  getProductSearch,
} from "@/service/getCountDetail.service";
import MultiSlectIcon from "../../../../../assets/Images/icons/icon-multiselect.svg";
import { AxiosError } from "axios";
import { decimalNumberRegex } from "@root/host/src/constants/common.constants";
import Image from "next/image";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important",
    padding: "5px !important",
    paddingRight: "40px !important",
  },
}));

function AddCountDetailForm(props: {
  getCountDetailDCGrid: () => void;
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const [companyOptions, setCompanyOptions] = useState<SelectOptionDTO[]>([]);
  const [storeOptions, setStoreOptions] = useState<SelectOptionDTO[]>([]);
  const [storeDistrictOptions, setStoreDistrictOptions] = useState<
    SelectOptionDTO[]
  >([]);
  const [cycleCountTypeOptions, setCycleCountTypeOptions] = useState<
    SelectOptionDTO[]
  >([]);
  const [storeInputValue, setStoreInputValue] = useState("");
  const storeInputValueDebounced = useDebounce(storeInputValue, 500);
  const [isStoreSelectLoading, setIsStoreSelectLoading] = useState(false);
  const [categoryOptions, setCategoryOptions] = useState<SelectOptionDTO[]>([]);
  const [brandOptions, setBrandOptions] = useState<SelectOptionDTO[]>([]);
  const [genderOptions, setGenderOptions] = useState<SelectOptionDTO[]>([]);
  const { showSnackBar } = useSnackBar();
  const [productOptions, setProductOptions] = useState<CountProductSearch[]>(
    []
  );
  const [selectedProducts, setSelectedProducts] = useState<
    CountProductSearch[]
  >([]);
  const [isProductSelectLoading, setIsProductSelectLoading] = useState(false);
  const [productInputValue, setProductInputValue] = useState("");
  const productInputValueDebounced = useDebounce(productInputValue, 500);
  const [formValues, setFormValues] = useState<CountDetailFormDTO>({
    company: {
      value: [],
      error: false,
      errorMessage: CountDetail.ErrorMessages.COMPANY,
    },
    storeDistrict: {
      value: [],
      error: false,
      errorMessage: CountDetail.ErrorMessages.STORE_DISTRICT,
    },
    cycleCountType: {
      value: "",
      error: false,
      errorMessage: CountDetail.ErrorMessages.CYCLE_COUNT_TYPE,
    },
    startDate: {
      value: null,
      error: false,
      errorMessage: CountDetail.ErrorMessages.START_DATE,
    },
    endDate: {
      value: null,
      error: false,
      errorMessage: CountDetail.ErrorMessages.END_DATE,
    },
    storeIds: {
      value: [],
      error: false,
      errorMessage: CountDetail.ErrorMessages.STORE,
    },
    isPartial: {
      value: false,
      error: false,
      errorMessage: "",
    },
    additionalDetails: {
      value: null,
      error: false,
      errorMessage: "",
    },
    category: {
      value: [],
      error: false,
      errorMessage: "",
    },
    brand: {
      value: [],
      error: false,
      errorMessage: "",
    },
    gender: { value: [], error: false, errorMessage: "" },
    products: {
      value: [],
      error: false,
      errorMessage: "",
    },
    maxPrice: {
      value: "",
      error: false,
      errorMessage: "",
    },
  });

  const handleStoreInputChange = (inputValue: string) => {
    setStoreInputValue(inputValue);
  };
  const handleMultipleSelectChange = (
    fieldName: keyof typeof formValues,
    value: number[] | string[]
  ) => {
    setFormValues({
      ...formValues,
      [fieldName]: {
        ...formValues[fieldName as keyof typeof formValues],
        value: value,
        error: false,
      },
    });
    if (fieldName == "products") {
      const newProductsList: CountProductSearch[] = [...selectedProducts];
      value.forEach((id) => {
        const alreadyPresent = selectedProducts.find(
          (product) => product.Id === id
        );
        if (alreadyPresent) return;

        const product = productOptions.find((product) => product.Id === id);
        if (product) newProductsList.push(product);
      });
      setSelectedProducts(newProductsList);
    }
  };
  const getStoreSelectOptions = async (inputString: string) => {
    setIsStoreSelectLoading(true);
    GetStoreDropdown(inputString)
      .then((res) => {
        const data = res?.data?.Result.filter(
          (item: SelectOptionDTO) => !item.Description.includes("Doctor")
        );
        setStoreOptions([
          ...data,
          ...storeOptions.filter((item) => {
            return formValues.storeIds.value.includes(item.Id);
          }),
        ]);
        setIsStoreSelectLoading(false);
      })
      .catch((err) => {
        setIsStoreSelectLoading(false);
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  useEffect(() => {
    if (storeInputValueDebounced.length > 2) {
      getStoreSelectOptions(storeInputValueDebounced);
    }
  }, [storeInputValueDebounced]);

  const getProductSelectOptions = (inputValue: string) => {
    setIsProductSelectLoading(true);
    getProductSearch(inputValue)
      .then((data) => {
        setProductOptions(data.data.Result.Data);
      })
      .catch((err: any) => {
        if (err.response.status === 404) setProductOptions([]);
        else {
          const errorMessage = (err as AxiosError).message
            ? (err as AxiosError).message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        }
      })
      .finally(() => setIsProductSelectLoading(false));
  };

  useEffect(() => {
    if (productInputValueDebounced.length > 2) {
      getProductSelectOptions(productInputValueDebounced);
    }
  }, [productInputValueDebounced]);

  const fetchDropDownData = async () => {
    try {
      const response = await Promise.all([
        GetCompanyDropdown(),
        GetDistrictDropdown(),
        getAllMasterLookupByType("CycleCountType"),
        getAllMasterLookupByType("FrameCategory"),
        getOptionsByBrandCode(),
        getAllMasterLookupByType("FrameGender"),
      ]);
      setCompanyOptions(response[0].data.Result);
      setStoreDistrictOptions(response[1].data.Result);
      setCycleCountTypeOptions(response[2].data.Result);
      setCategoryOptions(response[3].data.Result);
      setBrandOptions(response[4].data.Result);
      setGenderOptions(response[5].data.Result);
    } catch (err: any) {
      const message = err.response
        ? err.response.data?.Error?.Message
        : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
      showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
    }
  };

  useEffect(() => {
    fetchDropDownData();
  }, []);

  const handleSelectChange = (e: SelectChangeEvent<number | string>) => {
    const { name, value } = e.target;
    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value,
        error: false,
      },
      brand: {
        ...formValues.brand,
        value: [],
      },
      category: {
        ...formValues.category,
        value: [],
      },
      gender: {
        ...formValues.gender,
        value: [],
      },
      products: {
        ...formValues.products,
        value: [],
      },
      maxPrice: {
        ...formValues.maxPrice,
        value: "",
      },
    });
    setSelectedProducts([]);
  };
  const handleDateChange = (value: any, field: string) => {
    setFormValues({
      ...formValues,
      [field]: {
        ...formValues[field as keyof typeof formValues],
        value,
        error: false,
      },
    });
  };
  const handelCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value: checked,
        error: false,
      },
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formFields = Object.keys(formValues);
    let newFormValues = { ...formValues };
    let isError = false;
    for (let index = 0; index < formFields.length; index++) {
      const currentField = formFields[index];
      const currentValue =
        formValues[currentField as keyof typeof formValues]?.value;

      if (
        currentField !== "additionalDetails" &&
        currentField !== "category" &&
        currentField !== "brand" &&
        currentField !== "gender" &&
        currentField !== "isPartial" &&
        currentField !== "maxPrice" &&
        currentField !== "products"
      ) {
        if (!currentValue) {
          newFormValues = {
            ...newFormValues,
            [currentField]: {
              ...newFormValues[currentField as keyof typeof formValues],
              error: true,
            },
          };
          isError = true;
        } else if (Array.isArray(currentValue) && currentValue.length === 0) {
          if (
            currentField === "company" ||
            currentField === "storeDistrict" ||
            currentField === "storeIds"
          ) {
            if (
              newFormValues.company.value.length > 0 ||
              newFormValues.storeDistrict.value.length > 0 ||
              newFormValues.storeIds.value.length > 0
            )
              continue;
          }
          newFormValues = {
            ...newFormValues,
            [currentField]: {
              ...newFormValues[currentField as keyof typeof formValues],
              error: true,
            },
          };
          isError = true;
        } else {
          newFormValues = {
            ...newFormValues,
            [currentField]: {
              ...newFormValues[currentField as keyof typeof formValues],
              error: false,
            },
          };
        }
      }
    }
    setFormValues(newFormValues);
    if (!isError) {
      const isAdditionalDetails =
        formValues.cycleCountType.value === CommonConstants.FRAME_CODE &&
        formValues.isPartial.value;
      const isAdditionalLensDetails =
        formValues.cycleCountType.value === CommonConstants.LENS_CODE &&
        formValues.isPartial.value;
      const FormData: FormDTO = {
        id: 0,
        storeId: formValues.storeIds.value,
        companyCategoryId: formValues.company.value,
        district: formValues.storeDistrict.value,
        startDateTime: formValues.startDate.value?.toISOString() as string,
        endDateTime: formValues.endDate.value?.toISOString() as string,
        cycleCountTypeId: cycleCountTypeOptions.find(
          (data) => data.Code === formValues.cycleCountType.value
        )?.Id,
        isPartial: formValues.isPartial.value,
        genderIdList: isAdditionalDetails ? formValues.gender.value : [],
        categoryIdlist: isAdditionalDetails ? formValues.category.value : [],
        brandIdList: isAdditionalDetails ? formValues.brand.value : [],
        maxPrice:
          isAdditionalDetails && formValues.maxPrice.value !== ""
            ? parseFloat(formValues.maxPrice.value)
            : null,
        masterProductIdList: isAdditionalLensDetails
          ? formValues.products.value
          : [],
      };
      CreateSchedule(FormData)
        .then((res) => {
          showSnackBar(
            res.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.getCountDetailDCGrid();
          props.setModalOpen(false);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data?.Error?.Message
              : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const getChipLabelForProduct = (option: number) => {
    const label = selectedProducts.find((product) => {
      return product.Id === option;
    })?.ProductName;
    if (!label) return "";
    return label.length > 13 ? label.substring(0, 13) + "..." : label;
  };

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Box className={style.modalTitle}>Create Schedule</Box>
        <Box className={style.modalCloseIcon}>
          <Button onClick={() => props.setModalOpen(false)}>
            <IconSVG
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="var(--black)"
              name="modal_cross"
            />
          </Button>
        </Box>
      </Box>
      <Box className={style.modalBody}>
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Box className={style.formGroup}>
            <Grid container rowSpacing={1} columnSpacing={2}>
              <Grid item xs={12} sm={6}>
                <InputLabel className={style.inputLabel} htmlFor="company">
                  {CountDetail.Label.COMPANY}
                </InputLabel>
                <Autocomplete
                  multiple
                  limitTags={2}
                  popupIcon={
                    <Image
                      src={MultiSlectIcon}
                      alt="multi-select-icon"
                      height={24}
                      width={24}
                    />
                  }
                  id="company"
                  value={formValues.company.value}
                  onChange={(event, value) => {
                    handleMultipleSelectChange("company", value as number[]);
                  }}
                  options={companyOptions.map((option: SelectOptionDTO) => {
                    return option.Id;
                  })}
                  getOptionLabel={(option) => {
                    return `${
                      companyOptions.find((company) => {
                        return company.Id === option;
                      })?.Description
                    }`;
                  }}
                  classes={{
                    option: style.selectOption,
                    popupIndicator: style.stopPopupIndicatorRotation,
                  }}
                  className={style.multipleSelectInput}
                  renderTags={(tagValue, getTagProps) =>
                    tagValue.map((option, index) => (
                      <Chip
                        label={
                          companyOptions.find((company) => {
                            return company.Id === option;
                          })?.Description
                        }
                        {...getTagProps({ index })}
                        disabled={false}
                        className={style.chips}
                        key={index}
                      />
                    ))
                  }
                  renderOption={(props, option, { selected }) => (
                    <li data-testid="list-of-multi-select" {...props}>
                      <Checkbox
                        icon={
                          <Image
                            src={UntickIcon}
                            alt="icon-untick"
                            width={16}
                            height={19}
                          />
                        }
                        checkedIcon={
                          <Image
                            src={TickIcon}
                            alt="icon-tick"
                            height={16}
                            width={16}
                          />
                        }
                        style={{ marginRight: 8 }}
                        checked={selected}
                      />
                      <span className={style.multiselectListItem}>
                        {
                          companyOptions.find((company) => {
                            return company.Id === option;
                          })?.Description
                        }
                      </span>
                    </li>
                  )}
                  renderInput={(params) => (
                    <CustomTextField
                      {...params}
                      placeholder={
                        formValues.company.value.length > 0
                          ? ""
                          : CountDetail.Placeholder.COMPANY
                      }
                      error={formValues.company.error}
                    />
                  )}
                  disableCloseOnSelect
                />
                {formValues.company.error && (
                  <FormHelperText className={style.errorHelperText}>
                    {formValues.company.errorMessage}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <InputLabel className={style.inputLabel} htmlFor="store">
                  {CountDetail.Label.STORE}
                </InputLabel>
                <Autocomplete
                  filterSelectedOptions
                  multiple
                  limitTags={2}
                  popupIcon={
                    <Image
                      src={MultiSlectIcon}
                      alt="multi-select-icon"
                      height={24}
                      width={24}
                    />
                  }
                  id="store"
                  classes={{
                    option: style.selectOption,
                    popupIndicator: style.stopPopupIndicatorRotation,
                  }}
                  options={storeOptions.map((option: SelectOptionDTO) => {
                    return option.Id;
                  })}
                  disableCloseOnSelect
                  getOptionLabel={(option) => {
                    return `${
                      storeOptions.find((store) => {
                        return store.Id === option;
                      })?.Code
                    }`;
                  }}
                  value={formValues.storeIds.value}
                  className={style.multipleSelectInput}
                  onInputChange={(event, value) => {
                    handleStoreInputChange(value);
                  }}
                  onChange={(event, value) => {
                    handleMultipleSelectChange("storeIds", value as number[]);
                  }}
                  loading={isStoreSelectLoading}
                  inputValue={storeInputValue}
                  renderTags={(tagValue, getTagProps) =>
                    tagValue.map((option, index) => (
                      <Chip
                        label={
                          storeOptions.find((store) => {
                            return store.Id === option;
                          })?.Code
                        }
                        {...getTagProps({ index })}
                        disabled={false}
                        className={style.chips}
                        key={index}
                      />
                    ))
                  }
                  renderOption={(props, option, { selected }) => (
                    <li data-testid="list-of-multi-select" {...props}>
                      <Checkbox
                        icon={
                          <Image
                            src={UntickIcon}
                            alt="icon-untick"
                            height={19}
                            width={16}
                          />
                        }
                        checkedIcon={
                          <Image
                            src={TickIcon}
                            alt="icon-tick"
                            height={16}
                            width={16}
                          />
                        }
                        style={{ marginRight: 8 }}
                        checked={selected}
                      />
                      <span className={style.multiselectListItem}>
                        {
                          storeOptions.find((store) => {
                            return store.Id === option;
                          })?.Code
                        }
                      </span>
                    </li>
                  )}
                  renderInput={(params) => (
                    <CustomTextField
                      {...params}
                      placeholder={
                        formValues.storeIds.value.length > 0
                          ? ""
                          : CountDetail.Placeholder.STORE
                      }
                      error={formValues.storeIds.error}
                    />
                  )}
                />
                {formValues.storeIds.error && (
                  <FormHelperText className={style.errorHelperText}>
                    {formValues.storeIds.errorMessage}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <InputLabel className={style.inputLabel} htmlFor="storeDist">
                  {CountDetail.Label.STORE_DISTRICT}
                </InputLabel>
                <Autocomplete
                  multiple
                  limitTags={2}
                  popupIcon={
                    <Image
                      src={MultiSlectIcon}
                      alt="multi-select-icon"
                      height={24}
                      width={24}
                    />
                  }
                  id="storeDist"
                  classes={{
                    option: style.selectOption,
                    popupIndicator: style.stopPopupIndicatorRotation,
                  }}
                  options={storeDistrictOptions.map(
                    (option: SelectOptionDTO) => {
                      return option.Id;
                    }
                  )}
                  onChange={(event, value) => {
                    handleMultipleSelectChange(
                      "storeDistrict",
                      value as number[]
                    );
                  }}
                  getOptionLabel={(option) => {
                    return `${
                      storeDistrictOptions.find((storeDist) => {
                        return storeDist.Id === option;
                      })?.Description
                    }`;
                  }}
                  renderTags={(tagValue, getTagProps) =>
                    tagValue.map((option, index) => (
                      <Chip
                        label={
                          storeDistrictOptions.find((storeDist) => {
                            return storeDist.Id === option;
                          })?.Description
                        }
                        {...getTagProps({ index })}
                        disabled={false}
                        className={style.chips}
                        key={index}
                      />
                    ))
                  }
                  value={formValues.storeDistrict.value}
                  className={style.multipleSelectInput}
                  renderOption={(props, option, { selected }) => (
                    <li data-testid="list-of-multi-select" {...props}>
                      <Checkbox
                        icon={
                          <Image
                            src={UntickIcon}
                            alt="icon-untick"
                            height={19}
                            width={16}
                          />
                        }
                        checkedIcon={
                          <Image
                            src={TickIcon}
                            alt="icon-tick"
                            height={16}
                            width={16}
                          />
                        }
                        style={{ marginRight: 8 }}
                        checked={selected}
                      />
                      <span className={style.multiselectListItem}>
                        {
                          storeDistrictOptions.find((storeDist) => {
                            return storeDist.Id === option;
                          })?.Description
                        }
                      </span>
                    </li>
                  )}
                  renderInput={(params) => (
                    <CustomTextField
                      {...params}
                      placeholder={
                        formValues.storeDistrict.value.length > 0
                          ? ""
                          : CountDetail.Placeholder.STORE_DISTRICT
                      }
                      error={formValues.storeDistrict.error}
                    />
                  )}
                  disableCloseOnSelect
                />
                {formValues.storeDistrict.error && (
                  <FormHelperText className={style.errorHelperText}>
                    {formValues.storeDistrict.errorMessage}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="cycleCountType"
                >
                  {CountDetail.Label.CYCLE_COUNT_TYPE}
                </InputLabel>
                <Select
                  name="cycleCountType"
                  value={formValues.cycleCountType.value}
                  onChange={handleSelectChange}
                  className={style.selectInput}
                  displayEmpty
                  error={formValues.cycleCountType.error}
                  inputProps={{
                    id: "cycleCountType",
                  }}
                >
                  <MenuItem value="" disabled className={style.selectOption}>
                    {CountDetail.Placeholder.CYCLE_COUNT_TYPE}
                  </MenuItem>
                  {cycleCountTypeOptions.map((option) => (
                    <MenuItem
                      key={option.Id}
                      value={option.Code}
                      className={style.selectOption}
                    >
                      {option.Description}
                    </MenuItem>
                  ))}
                </Select>
                {formValues.cycleCountType.error && (
                  <FormHelperText className={style.errorHelperText}>
                    {formValues.cycleCountType.errorMessage}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <InputLabel className={style.inputLabel} htmlFor="startDate">
                  {CountDetail.Label.START_DATE}
                </InputLabel>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DateTimePicker
                    aria-label={CountDetail.Label.START_DATE}
                    className={`${style.textInput} ${style.datePicker}`}
                    value={formValues.startDate.value}
                    minDate={dayjs()}
                    maxDate={(function () {
                      if (formValues.endDate.value)
                        return dayjs(formValues.endDate.value).subtract(1, "d");
                    })()}
                    format={DATE_TIME_FORMAT}
                    onChange={(value) => handleDateChange(value, "startDate")}
                    slotProps={{
                      textField: {
                        error: formValues.startDate.error,
                        helperText:
                          formValues.startDate.error &&
                          formValues.startDate.errorMessage,
                      },
                      popper: { placement: "top-start" },
                    }}
                  />
                </LocalizationProvider>
              </Grid>
              <Grid item xs={12} sm={6}>
                <InputLabel className={style.inputLabel} htmlFor="endDate">
                  {CountDetail.Label.END_DATE}
                </InputLabel>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DateTimePicker
                    aria-label={CountDetail.Label.END_DATE}
                    className={`${style.textInput} ${style.datePicker}`}
                    value={formValues.endDate.value}
                    minDate={dayjs(formValues.startDate.value || dayjs()).add(
                      1,
                      "d"
                    )}
                    format={DATE_TIME_FORMAT}
                    // disabled={formValues.startDate.value === null}
                    onChange={(value) => handleDateChange(value, "endDate")}
                    slotProps={{
                      textField: {
                        error: formValues.endDate.error,
                        helperText:
                          formValues.endDate.error &&
                          formValues.endDate.errorMessage,
                      },
                      popper: { placement: "top-start" },
                    }}
                  />
                </LocalizationProvider>
              </Grid>
            </Grid>
            <FormControlLabel
              className={style.checkboxLabel}
              sx={{
                height: `${
                  formValues.cycleCountType.value ===
                    CommonConstants.FRAME_CODE && formValues.isPartial.value
                    ? "34px"
                    : "fit-content"
                }`,
                marginTop: "10px",
              }}
              control={
                <Checkbox
                  value={formValues.isPartial.value}
                  onChange={handelCheckboxChange}
                  name="isPartial"
                />
              }
              label={
                <Typography className={style.label}>
                  {CountDetail.Label.IS_PARTIAL}
                </Typography>
              }
            />
            {formValues.cycleCountType.value === CommonConstants.FRAME_CODE &&
              formValues.isPartial.value && (
                <Grid
                  container
                  rowSpacing={1}
                  columnSpacing={2}
                  marginBottom={1}
                >
                  <Grid item xs={12} sm={6}>
                    <InputLabel className={style.inputLabel} htmlFor="category">
                      {CountDetail.Label.CATEGORY}
                    </InputLabel>
                    <Autocomplete
                      multiple
                      popupIcon={
                        <Image
                          src={MultiSlectIcon}
                          alt="multi-select-icon"
                          height={24}
                          width={24}
                        />
                      }
                      id="category"
                      value={formValues.category.value}
                      onChange={(event, value) => {
                        handleMultipleSelectChange(
                          "category",
                          value as number[]
                        );
                      }}
                      options={categoryOptions.map(
                        (option: SelectOptionDTO) => {
                          return option.Id;
                        }
                      )}
                      getOptionLabel={(option) => {
                        return `${
                          categoryOptions.find((category) => {
                            return category.Id === option;
                          })?.Description
                        }`;
                      }}
                      classes={{
                        option: style.selectOption,
                        popupIndicator: style.stopPopupIndicatorRotation,
                      }}
                      className={style.multipleSelectInput}
                      renderTags={(tagValue, getTagProps) =>
                        tagValue.map((option, index) => (
                          <Chip
                            label={
                              categoryOptions.find((category) => {
                                return category.Id === option;
                              })?.Description
                            }
                            {...getTagProps({ index })}
                            disabled={false}
                            className={style.chips}
                            key={index}
                          />
                        ))
                      }
                      renderOption={(props, option, { selected }) => (
                        <li data-testid="list-of-multi-select" {...props}>
                          <Checkbox
                            icon={
                              <Image
                                src={UntickIcon}
                                alt="icon-untick"
                                height={19}
                                width={16}
                              />
                            }
                            checkedIcon={
                              <Image
                                src={TickIcon}
                                alt="icon-tick"
                                height={16}
                                width={16}
                              />
                            }
                            style={{ marginRight: 8 }}
                            checked={selected}
                          />
                          <span className={style.multiselectListItem}>
                            {
                              categoryOptions.find((category) => {
                                return category.Id === option;
                              })?.Description
                            }
                          </span>
                        </li>
                      )}
                      renderInput={(params) => (
                        <CustomTextField
                          {...params}
                          placeholder={
                            formValues.category.value.length > 0
                              ? ""
                              : CountDetail.Placeholder.CATEGORY
                          }
                        />
                      )}
                      disableCloseOnSelect
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <InputLabel className={style.inputLabel} htmlFor="brand">
                      {CountDetail.Label.BRAND}
                    </InputLabel>
                    <Autocomplete
                      multiple
                      popupIcon={
                        <Image
                          src={MultiSlectIcon}
                          alt="multi-select-icon"
                          height={24}
                          width={24}
                        />
                      }
                      id="brand"
                      classes={{
                        option: style.selectOption,
                        popupIndicator: style.stopPopupIndicatorRotation,
                      }}
                      options={brandOptions.map((option: SelectOptionDTO) => {
                        return option.Id;
                      })}
                      onChange={(event, value) => {
                        handleMultipleSelectChange("brand", value as number[]);
                      }}
                      getOptionLabel={(option) => {
                        return `${
                          brandOptions.find((brand) => {
                            return brand.Id === option;
                          })?.Description
                        }`;
                      }}
                      renderTags={(tagValue, getTagProps) =>
                        tagValue.map((option, index) => (
                          <Chip
                            label={
                              brandOptions.find((brand) => {
                                return brand.Id === option;
                              })?.Description
                            }
                            {...getTagProps({ index })}
                            disabled={false}
                            className={style.chips}
                            key={index}
                          />
                        ))
                      }
                      renderOption={(props, option, { selected }) => (
                        <li data-testid="list-of-multi-select" {...props}>
                          <Checkbox
                            icon={
                              <Image
                                src={UntickIcon}
                                alt="icon-untick"
                                height={19}
                                width={16}
                              />
                            }
                            checkedIcon={
                              <Image
                                src={TickIcon}
                                alt="icon-tick"
                                height={16}
                                width={16}
                              />
                            }
                            style={{ marginRight: 8 }}
                            checked={selected}
                          />
                          <span className={style.multiselectListItem}>
                            {
                              brandOptions.find((brand) => {
                                return brand.Id === option;
                              })?.Description
                            }
                          </span>
                        </li>
                      )}
                      value={formValues.brand.value}
                      disableCloseOnSelect
                      className={style.multipleSelectInput}
                      renderInput={(params) => (
                        <CustomTextField
                          {...params}
                          placeholder={
                            formValues.brand.value.length > 0
                              ? ""
                              : CountDetail.Placeholder.BRAND
                          }
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <InputLabel className={style.inputLabel} htmlFor="gender">
                      {CountDetail.Label.GENDER}
                    </InputLabel>
                    <Autocomplete
                      multiple
                      popupIcon={
                        <Image
                          src={MultiSlectIcon}
                          alt="multi-select-icon"
                          height={24}
                          width={24}
                        />
                      }
                      id="gender"
                      classes={{
                        option: style.selectOption,
                        popupIndicator: style.stopPopupIndicatorRotation,
                      }}
                      options={genderOptions.map((option: SelectOptionDTO) => {
                        return option.Id;
                      })}
                      onChange={(event, value) => {
                        handleMultipleSelectChange("gender", value as number[]);
                      }}
                      getOptionLabel={(option) => {
                        return `${
                          genderOptions.find((gender) => {
                            return gender.Id === option;
                          })?.Description
                        }`;
                      }}
                      value={formValues.gender.value}
                      className={style.multipleSelectInput}
                      renderTags={(tagValue, getTagProps) =>
                        tagValue.map((option, index) => (
                          <Chip
                            label={
                              genderOptions.find((gender) => {
                                return gender.Id === option;
                              })?.Description
                            }
                            {...getTagProps({ index })}
                            disabled={false}
                            className={style.chips}
                            key={index}
                          />
                        ))
                      }
                      renderOption={(props, option, { selected }) => (
                        <li data-testid="list-of-multi-select" {...props}>
                          <Checkbox
                            icon={
                              <Image
                                src={UntickIcon}
                                alt="icon-untick"
                                height={19}
                                width={16}
                              />
                            }
                            checkedIcon={
                              <Image
                                src={TickIcon}
                                alt="icon-tick"
                                height={16}
                                width={16}
                              />
                            }
                            style={{ marginRight: 8 }}
                            checked={selected}
                          />
                          <span className={style.multiselectListItem}>
                            {
                              genderOptions.find((gender) => {
                                return gender.Id === option;
                              })?.Description
                            }
                          </span>
                        </li>
                      )}
                      disableCloseOnSelect
                      renderInput={(params) => (
                        <CustomTextField
                          {...params}
                          placeholder={
                            formValues.gender.value.length > 0
                              ? ""
                              : CountDetail.Placeholder.GENDER
                          }
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <InputLabel className={style.inputLabel} htmlFor="price">
                      Price
                    </InputLabel>
                    <TextField
                      type="text"
                      value={formValues.maxPrice.value}
                      className={style.textInput}
                      onChange={(e) =>
                        setFormValues((prev) => {
                          let value = e.target.value;
                          if (!decimalNumberRegex.test(value)) return prev;
                          const decimalIndex = value.indexOf(".");
                          if (
                            decimalIndex != -1 &&
                            value.length - decimalIndex > 2
                          )
                            value = value.substring(0, decimalIndex + 3);
                          return {
                            ...prev,
                            maxPrice: { ...prev.maxPrice, value: value },
                          };
                        })
                      }
                    />
                  </Grid>
                </Grid>
              )}
            {formValues.cycleCountType.value === CommonConstants.LENS_CODE &&
              formValues.isPartial.value && (
                <Grid
                  container
                  rowSpacing={1}
                  columnSpacing={2}
                  marginBottom={1}
                >
                  <Grid item xs={12} sm={6}>
                    <InputLabel className={style.inputLabel} htmlFor="code">
                      Product Name
                    </InputLabel>
                    <Autocomplete
                      multiple
                      popupIcon={
                        <Image
                          src={MultiSlectIcon}
                          alt="multi-select-icon"
                          height={24}
                          width={24}
                        />
                      }
                      id="product"
                      classes={{
                        option: style.selectOption,
                        popupIndicator: style.stopPopupIndicatorRotation,
                      }}
                      options={productOptions.map((option) => {
                        return option.Id;
                      })}
                      disableCloseOnSelect
                      getOptionLabel={(option) => {
                        return `${
                          productOptions.find((product) => {
                            return product.Id === option;
                          })?.ProductName
                        }`;
                      }}
                      value={formValues.products.value}
                      className={style.multipleSelectInput}
                      onInputChange={(event, value) => {
                        setProductInputValue(value);
                      }}
                      onChange={(event, value) => {
                        handleMultipleSelectChange(
                          "products",
                          value as number[]
                        );
                      }}
                      loading={isProductSelectLoading}
                      inputValue={productInputValue}
                      renderTags={(tagValue, getTagProps) =>
                        tagValue.map((option, index) => (
                          <Chip
                            label={getChipLabelForProduct(option)}
                            {...getTagProps({ index })}
                            disabled={false}
                            className={style.chips}
                            key={index}
                          />
                        ))
                      }
                      renderOption={(props, option, { selected }) => (
                        <li data-testid="list-of-multi-select" {...props}>
                          <Checkbox
                            icon={
                              <Image
                                src={UntickIcon}
                                alt="icon-untick"
                                height={19}
                                width={16}
                              />
                            }
                            checkedIcon={
                              <Image
                                src={TickIcon}
                                alt="icon-tick"
                                height={16}
                                width={16}
                              />
                            }
                            style={{ marginRight: 8 }}
                            checked={selected}
                            key={option}
                          />
                          <span className={style.multiselectListItem}>
                            {
                              productOptions.find((product) => {
                                return product.Id === option;
                              })?.ProductName
                            }
                          </span>
                        </li>
                      )}
                      renderInput={(params) => (
                        <CustomTextField
                          {...params}
                          placeholder={
                            formValues.products.value.length > 0
                              ? ""
                              : "Enter product to search"
                          }
                        />
                      )}
                    />
                  </Grid>
                </Grid>
              )}
          </Box>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            className={`rightAlignedActionBtn ${style.submitButton}`}
          >
            Add
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

export default AddCountDetailForm;
