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
import { PromotionFormConstants } from "@/constants/PromotionSetup.constants";
import { FormValues, SelectOption } from "@/types/PromotionSetup.types";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import Image from "next/image";
import {
  GetBrandDropdown,
  GetCompanyDropdown,
  GetDistrictDropdown,
  GetMarketingDropdown,
  GetStoreDropdown,
  getAllMasterLookupByType,
} from "@root/host/src/service/common.service";
import multiSelectIcon from "../../../../../../assets/images/Icons/multiSelectIcon.svg";
import { useEffect, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import {
  GetLoyaltyClubDropdown,
  GetPromotionDropdown,
} from "@/service/promotionsSetup.service";
import UniqueCodeFileUpload from "./UniqueCodeFileUpload";
import dynamic from "next/dynamic";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import PromotionCodeTable from "./PromotionCodeTable/PromotionCodeTable";

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const PromotionDetails = (props: {
  formValues: FormValues;
  setFormValues: React.Dispatch<React.SetStateAction<FormValues>>;
  handleTextFieldChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  handleMultipleSelectChange: (
    fieldName: keyof typeof formValues,
    value: SelectOption[]
  ) => void;
  availabilityError: {
    error: boolean;
    errorMessage: string;
  };
  setAvailabilityError: React.Dispatch<
    React.SetStateAction<{
      error: boolean;
      errorMessage: string;
    }>
  >;
  handleSelectChange: (event: SelectChangeEvent) => void;
  handleCheckboxChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleRadioChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  editMode?: boolean;
  copyMode?: boolean;
  updateButtonDisabled: boolean;
  updatePromotionDetails: () => void;
  initialStoreSelectOptions: SelectOption[];
  initialPromotionSelectOptions: SelectOption[];
  setUniqueCodeFile: React.Dispatch<React.SetStateAction<File | null>>;
  fieldDisabledStatus: {
    automaticPromotion: boolean;
    codeRequired: boolean;
    requireInsurance: boolean;
    inStoreSpecial: boolean;
    ageRule: boolean;
    requirePaperCapture: boolean;
    employeePromotion: boolean;
  };
}) => {
  const { showSnackBar } = useSnackBar();
  const {
    formValues,
    setFormValues,
    handleTextFieldChange,
    availabilityError,
    setAvailabilityError,
    handleMultipleSelectChange,
    handleSelectChange,
    handleCheckboxChange,
    handleRadioChange,
    setUniqueCodeFile,
    editMode,
    copyMode,
    updateButtonDisabled,
    updatePromotionDetails,
    initialStoreSelectOptions,
    initialPromotionSelectOptions,
    fieldDisabledStatus,
  } = props;
  const [companySelectOptions, setCompanySelectOptions] = useState<
    SelectOption[]
  >([]);
  const [storeSelectOptions, setStoreSelectOptions] = useState<SelectOption[]>(
    []
  );
  const [isStoreSelectLoading, setIsStoreSelectLoading] =
    useState<boolean>(false);
  const [storeInputValue, setStoreInputValue] = useState<string>("");
  const storeInputValueDebounced = useDebounce(storeInputValue, 500);
  const [
    isCompatiblePromotionSelectLoading,
    setIsCompatiblePromotionSelectLoading,
  ] = useState<boolean>(false);
  const [compatiblePromotionInputValue, setCompatiblePromotionInputValue] =
    useState<string>("");
  const compatiblePromotionInputValueDebounced = useDebounce(
    compatiblePromotionInputValue,
    500
  );
  const [districtSelectOptions, setDistrictSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [DMASelectOptions, setDMASelectOptions] = useState<SelectOption[]>([]);
  const [brandSelectOptions, setBrandSelectOptions] = useState<SelectOption[]>(
    []
  );
  const [promotionSelectOptions, setPromotionSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [
    paperCaptureCategorySelectOptions,
    setPaperCaptureCategorySelectOptions,
  ] = useState<SelectOption[]>([]);
  const [promotionCategorySelectOptions, setPromotionCategorySelectOptions] =
    useState<SelectOption[]>([]);
  const [fileUploadModalOpen, setFileUploadModalOpen] =
    useState<boolean>(false);
  const [loyaltyClubSelectOptions, setLoyaltyClubSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [selectedPromotionIdToViewCode, setSelectedPromotionIdToViewCode] =
    useState<number | null>(null);

  const getCompanySelectOprions = async () => {
    GetCompanyDropdown()
      .then((res) => {
        const data = res?.data?.Result;
        setCompanySelectOptions(data);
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

  const getDistrictSelectOprions = async () => {
    GetDistrictDropdown()
      .then((res) => {
        const data = res?.data?.Result;
        setDistrictSelectOptions(data);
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

  const getDMASelectOprions = async () => {
    GetMarketingDropdown()
      .then((res) => {
        const data = res?.data?.Result;
        setDMASelectOptions(data);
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

  const getBrandSelectOprions = async () => {
    GetBrandDropdown()
      .then((res) => {
        const data = res?.data?.Result;
        setBrandSelectOptions(data);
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

  const getPromotionSelectOprions = async (promotionCode: string) => {
    setIsCompatiblePromotionSelectLoading(true);
    GetPromotionDropdown(promotionCode)
      .then((res) => {
        const data = res?.data?.Result;
        setPromotionSelectOptions([
          ...data,
          ...promotionSelectOptions.filter((item: SelectOption) => {
            return formValues.compatiblePromotionIds.value.includes(item.Id);
          }),
        ]);
        setIsCompatiblePromotionSelectLoading(false);
      })
      .catch((err) => {
        setIsCompatiblePromotionSelectLoading(false);
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getLoyaltyClubSelectOprions = async () => {
    GetLoyaltyClubDropdown()
      .then((res) => {
        const data = res?.data?.Result;
        setLoyaltyClubSelectOptions(data);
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

  const getStoreSelectOprions = async (inputString: string) => {
    setIsStoreSelectLoading(true);
    GetStoreDropdown(inputString)
      .then((res) => {
        const data = res?.data?.Result;
        setStoreSelectOptions([
          ...data,
          ...storeSelectOptions.filter((item: SelectOption) => {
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
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getPaperCaptureCategorySelectOptions = async () => {
    getAllMasterLookupByType("PaperCaptureCategory")
      .then((res) => {
        const data = res?.data?.Result;
        setPaperCaptureCategorySelectOptions(data);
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

  const getPromotionCategorySelectOptions = async () => {
    getAllMasterLookupByType("PromotionCategory")
      .then((res) => {
        const data = res?.data?.Result;
        setPromotionCategorySelectOptions(data);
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

  const handleStoreInputChange = (inputValue: string) => {
    setStoreInputValue(inputValue);
  };

  const handleCompatiblePromitionInputChange = (inputValue: string) => {
    setCompatiblePromotionInputValue(inputValue);
  };

  const handleMultipleSelectType2Change = (
    fieldName: keyof typeof formValues,
    value: number[]
  ) => {
    setAvailabilityError({
      error: false,
      errorMessage: "",
    });
    setFormValues({
      ...formValues,
      [fieldName]: {
        ...formValues[fieldName as keyof typeof formValues],
        value: value,
        error: false,
      },
    });
  };

  useEffect(() => {
    getCompanySelectOprions();
    getDistrictSelectOprions();
    getDMASelectOprions();
    getBrandSelectOprions();
    getPaperCaptureCategorySelectOptions();
    getLoyaltyClubSelectOprions();
    getPromotionCategorySelectOptions();
  }, []);

  useEffect(() => {
    if (storeInputValueDebounced.length > 2) {
      getStoreSelectOprions(storeInputValueDebounced);
    }
  }, [storeInputValueDebounced]);

  useEffect(() => {
    if (compatiblePromotionInputValueDebounced.length > 2) {
      getPromotionSelectOprions(compatiblePromotionInputValueDebounced);
    }
  }, [compatiblePromotionInputValueDebounced]);

  useEffect(() => {
    setStoreSelectOptions([
      ...storeSelectOptions,
      ...initialStoreSelectOptions,
    ]);
  }, [initialStoreSelectOptions]);

  useEffect(() => {
    setPromotionSelectOptions([
      ...promotionSelectOptions,
      ...initialPromotionSelectOptions,
    ]);
  }, [initialPromotionSelectOptions]);

  return (
    <>
      <PrimaryModal
        cstmStyle={"promotionsetupFileUploadModal"}
        modalOpen={selectedPromotionIdToViewCode ? true : false}
        setModalOpen={(status) =>
          !status ? setSelectedPromotionIdToViewCode(null) : null
        }
        modalInner={
          <PromotionCodeTable
            setModalOpen={(status) =>
              !status ? setSelectedPromotionIdToViewCode(null) : null
            }
            promotionId={selectedPromotionIdToViewCode}
          />
        }
      />
      <PrimaryModal
        cstmStyle={"promotionsetupFileUploadModal"}
        modalOpen={fileUploadModalOpen}
        setModalOpen={setFileUploadModalOpen}
        modalInner={
          <UniqueCodeFileUpload
            setModalOpen={setFileUploadModalOpen}
            setUniqueCodeFile={setUniqueCodeFile}
          />
        }
      />
      <Box>
        <Box className={style.separatorLine}></Box>
        <Grid container>
          <Grid item xs={6}>
            <Box className={style.formItem}>
              <InputLabel className={style.inputLabel} htmlFor="codeInput">
                Code*
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="codeInput"
                placeholder={PromotionFormConstants.PLACEHOLDER.CODE}
                name="code"
                type="text"
                className={style.textInput}
                value={formValues.code.value}
                onChange={handleTextFieldChange}
                error={formValues.code.error}
                helperText={
                  formValues.code.error && formValues.code.errorMessage
                }
                inputProps={{
                  maxLength: PromotionFormConstants.MAX_LENGTH.CODE,
                }}
              />
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box className={style.formItem}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="descriptionInput"
              >
                Description*
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="descriptionInput"
                placeholder={PromotionFormConstants.PLACEHOLDER.DESCRIPTION}
                name="description"
                type="text"
                className={style.textInput}
                value={formValues.description.value}
                onChange={handleTextFieldChange}
                error={formValues.description.error}
                helperText={
                  formValues.description.error &&
                  formValues.description.errorMessage
                }
                inputProps={{
                  maxLength: PromotionFormConstants.MAX_LENGTH.DESCRIPTION,
                }}
              />
            </Box>
          </Grid>
        </Grid>
        <Grid container>
          <Grid item xs={6}>
            <Box className={style.formItem}>
              <InputLabel className={style.inputLabel} htmlFor="startDate">
                Start Date*
              </InputLabel>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DesktopDatePicker
                  className={`${style.textInput} ${style.datePicker}`}
                  value={dayjs(formValues.startDate.value)}
                  minDate={dayjs()}
                  maxDate={
                    dayjs(formValues.endDate.value).isValid()
                      ? dayjs(formValues.endDate.value)
                      : null
                  }
                  onChange={(newValue) =>
                    setFormValues({
                      ...formValues,
                      startDate: {
                        value: dayjs(newValue).format(DATE_FORMAT),
                        error: false,
                        errorMessage: formValues.startDate.errorMessage,
                      },
                    })
                  }
                  slotProps={{
                    textField: {
                      placeholder:
                        PromotionFormConstants.PLACEHOLDER.START_DATE,
                      error: formValues.startDate.error,
                      helperText:
                        formValues.startDate.error &&
                        formValues.startDate.errorMessage,
                    },
                  }}
                />
              </LocalizationProvider>
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box className={style.formItem}>
              <InputLabel className={style.inputLabel} htmlFor="endDate">
                End Date
              </InputLabel>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DesktopDatePicker
                  className={`${style.textInput} ${style.datePicker}`}
                  value={dayjs(formValues.endDate.value)}
                  minDate={
                    formValues.startDate.value
                      ? dayjs(formValues.startDate.value)
                      : dayjs()
                  }
                  onChange={(newValue) =>
                    setFormValues({
                      ...formValues,
                      endDate: {
                        value: dayjs(newValue).format(DATE_FORMAT),
                        error: false,
                        errorMessage: formValues.endDate.errorMessage,
                      },
                    })
                  }
                  slotProps={{
                    textField: {
                      placeholder: PromotionFormConstants.PLACEHOLDER.END_DATE,
                      error: formValues.endDate.error,
                      helperText:
                        formValues.endDate.error &&
                        formValues.endDate.errorMessage,
                    },
                  }}
                />
              </LocalizationProvider>
            </Box>
          </Grid>
        </Grid>
        {availabilityError.error && (
          <FormHelperText className={style.errorHelperText}>
            {availabilityError.errorMessage}
          </FormHelperText>
        )}
        <Grid container>
          <Grid item xs={6}>
            <Box className={style.formItem}>
              <InputLabel className={style.inputLabel} htmlFor="company">
                Company
              </InputLabel>
              <Autocomplete
                className={style.multipleSelectInput}
                multiple
                popupIcon={
                  <Image
                    src={multiSelectIcon}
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
                id="company"
                options={companySelectOptions}
                disableCloseOnSelect
                getOptionLabel={(option) => option.Description}
                data-testid="company-select"
                value={companySelectOptions.filter((item: SelectOption) => {
                  return formValues.companyIds.value.includes(item.Id);
                })}
                renderOption={(props, option, { selected }) => (
                  <li {...props} className={style.menuItem}>
                    <Checkbox style={{ marginRight: 8 }} checked={selected} />
                    {option.Description}
                  </li>
                )}
                onChange={(event, value) => {
                  handleMultipleSelectChange(
                    "companyIds",
                    value as SelectOption[]
                  );
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder={
                      formValues.companyIds.value.length === 0
                        ? PromotionFormConstants.PLACEHOLDER.COMPANY
                        : ""
                    }
                  />
                )}
              />
              {formValues.companyIds.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.companyIds.errorMessage}
                </FormHelperText>
              )}
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box className={style.formItem}>
              <InputLabel className={style.inputLabel} htmlFor="store">
                Store
              </InputLabel>
              <Autocomplete
                filterSelectedOptions
                className={style.multipleSelectInput}
                multiple
                popupIcon={
                  <Image
                    src={multiSelectIcon}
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
                id="store"
                options={storeSelectOptions.map((option: SelectOption) => {
                  return option.Id;
                })}
                disableCloseOnSelect
                getOptionLabel={(option) => {
                  return `${
                    storeSelectOptions.find((store) => {
                      return store.Id === option;
                    })?.Code
                  }`;
                }}
                data-testid="store-select"
                value={formValues.storeIds.value}
                renderOption={(props, option, { selected }) => (
                  <li {...props} className={style.menuItem}>
                    <Checkbox style={{ marginRight: 8 }} checked={selected} />
                    {`${
                      storeSelectOptions.find((store) => {
                        return store.Id === option;
                      })?.Code
                    }`}
                  </li>
                )}
                onChange={(event, value) => {
                  handleMultipleSelectType2Change(
                    "storeIds",
                    value as number[]
                  );
                }}
                loading={isStoreSelectLoading}
                inputValue={storeInputValue}
                onInputChange={(event, value) => {
                  handleStoreInputChange(value);
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder={
                      formValues.storeIds.value?.length === 0
                        ? PromotionFormConstants.PLACEHOLDER.STORE
                        : ""
                    }
                  />
                )}
              />
              {formValues.storeIds.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.storeIds.errorMessage}
                </FormHelperText>
              )}
            </Box>
          </Grid>
        </Grid>
        <Grid container>
          <Grid item xs={6}>
            <Box className={style.formItem}>
              <InputLabel className={style.inputLabel} htmlFor="district">
                District
              </InputLabel>
              <Autocomplete
                className={style.multipleSelectInput}
                multiple
                popupIcon={
                  <Image
                    src={multiSelectIcon}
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
                id="district"
                options={districtSelectOptions}
                disableCloseOnSelect
                getOptionLabel={(option) => option.Description}
                value={districtSelectOptions.filter((item: SelectOption) => {
                  return formValues.districtIds.value.includes(item.Id);
                })}
                renderOption={(props, option, { selected }) => (
                  <li {...props} className={style.menuItem}>
                    <Checkbox style={{ marginRight: 8 }} checked={selected} />
                    {option.Description}
                  </li>
                )}
                onChange={(event, value) => {
                  handleMultipleSelectChange(
                    "districtIds",
                    value as SelectOption[]
                  );
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder={
                      formValues.districtIds.value.length === 0
                        ? PromotionFormConstants.PLACEHOLDER.DISTRICT
                        : ""
                    }
                  />
                )}
              />
              {formValues.districtIds.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.districtIds.errorMessage}
                </FormHelperText>
              )}
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box className={style.formItem}>
              <InputLabel className={style.inputLabel} htmlFor="dma">
                DMA
              </InputLabel>
              <Autocomplete
                className={style.multipleSelectInput}
                multiple
                popupIcon={
                  <Image
                    src={multiSelectIcon}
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
                id="dma"
                options={DMASelectOptions}
                disableCloseOnSelect
                getOptionLabel={(option) => option.Description}
                value={DMASelectOptions.filter((item: SelectOption) => {
                  return formValues.dmaIds.value.includes(item.Id);
                })}
                renderOption={(props, option, { selected }) => (
                  <li {...props} className={style.menuItem}>
                    <Checkbox style={{ marginRight: 8 }} checked={selected} />
                    {option.Description}
                  </li>
                )}
                onChange={(event, value) => {
                  handleMultipleSelectChange("dmaIds", value as SelectOption[]);
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder={
                      formValues.dmaIds.value.length === 0
                        ? PromotionFormConstants.PLACEHOLDER.DMA
                        : ""
                    }
                  />
                )}
              />
              {formValues.dmaIds.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.dmaIds.errorMessage}
                </FormHelperText>
              )}
            </Box>
          </Grid>
        </Grid>
        <Grid container>
          <Grid item xs={6}>
            <Box className={style.formItem}>
              <InputLabel className={style.inputLabel} htmlFor="brand">
                Brand
              </InputLabel>
              <Autocomplete
                className={style.multipleSelectInput}
                multiple
                popupIcon={
                  <Image
                    src={multiSelectIcon}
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
                id="brand"
                options={brandSelectOptions}
                disableCloseOnSelect
                getOptionLabel={(option) => option.Description}
                value={brandSelectOptions.filter((item: SelectOption) => {
                  return formValues.brandIds.value.includes(item.Id);
                })}
                renderOption={(props, option, { selected }) => (
                  <li {...props} className={style.menuItem}>
                    <Checkbox style={{ marginRight: 8 }} checked={selected} />
                    {option.Description}
                  </li>
                )}
                onChange={(event, value) => {
                  handleMultipleSelectChange(
                    "brandIds",
                    value as SelectOption[]
                  );
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder={
                      formValues.brandIds.value.length === 0
                        ? PromotionFormConstants.PLACEHOLDER.BRAND
                        : ""
                    }
                  />
                )}
              />
              {formValues.brandIds.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.brandIds.errorMessage}
                </FormHelperText>
              )}
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box className={style.formItem}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="compatiblePromotion"
              >
                Compatible Promotion
              </InputLabel>
              <Autocomplete
                filterSelectedOptions
                className={style.multipleSelectInput}
                multiple
                popupIcon={
                  <Image
                    src={multiSelectIcon}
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
                id="compatiblePromotion"
                options={promotionSelectOptions.map((option: SelectOption) => {
                  return option.Id;
                })}
                disableCloseOnSelect
                getOptionLabel={(option) => {
                  return `${
                    promotionSelectOptions.find((store) => {
                      return store.Id === option;
                    })?.Code
                  }`;
                }}
                data-testid="store-select"
                value={formValues.compatiblePromotionIds.value}
                renderOption={(props, option, { selected }) => (
                  <li {...props} className={style.menuItem}>
                    <Checkbox style={{ marginRight: 8 }} checked={selected} />
                    {`${
                      promotionSelectOptions.find((store) => {
                        return store.Id === option;
                      })?.Code
                    }`}
                  </li>
                )}
                onChange={(event, value) => {
                  handleMultipleSelectType2Change(
                    "compatiblePromotionIds",
                    value as number[]
                  );
                }}
                loading={isCompatiblePromotionSelectLoading}
                inputValue={compatiblePromotionInputValue}
                onInputChange={(event, value) => {
                  handleCompatiblePromitionInputChange(value);
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder={
                      formValues.compatiblePromotionIds.value?.length === 0
                        ? PromotionFormConstants.PLACEHOLDER
                            .COMPATIBLE_PROMOTION
                        : ""
                    }
                  />
                )}
              />
              {formValues.compatiblePromotionIds.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.compatiblePromotionIds.errorMessage}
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
                htmlFor="compatableloyaltyclub"
              >
                Compatible Loyalty Club
              </InputLabel>
              <Autocomplete
                className={style.multipleSelectInput}
                multiple
                popupIcon={
                  <Image
                    src={multiSelectIcon}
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
                id="compatableloyaltyclub"
                options={loyaltyClubSelectOptions}
                disableCloseOnSelect
                getOptionLabel={(option) => option.Description}
                value={loyaltyClubSelectOptions.filter((item: SelectOption) => {
                  return formValues.compatibleLoyaltyClubIds.value.includes(
                    item.Id
                  );
                })}
                renderOption={(props, option, { selected }) => (
                  <li {...props} className={style.menuItem}>
                    <Checkbox style={{ marginRight: 8 }} checked={selected} />
                    {option.Description}
                  </li>
                )}
                onChange={(event, value) => {
                  handleMultipleSelectChange(
                    "compatibleLoyaltyClubIds",
                    value as SelectOption[]
                  );
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder={
                      formValues.compatibleLoyaltyClubIds.value.length === 0
                        ? PromotionFormConstants.PLACEHOLDER
                            .COMPATIBLE_LOYALTY_CLUB
                        : ""
                    }
                  />
                )}
              />
              {formValues.compatibleLoyaltyClubIds.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.compatibleLoyaltyClubIds.errorMessage}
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
                htmlFor="disclaimerMessageInput"
              >
                Disclaimer Message
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="disclaimerMessageInput"
                placeholder={
                  PromotionFormConstants.PLACEHOLDER.DISCLAIMER_MESSAGE
                }
                name="disclaimerMessage"
                type="text"
                className={style.textInput}
                value={formValues.disclaimerMessage.value}
                onChange={handleTextFieldChange}
                error={formValues.disclaimerMessage.error}
                helperText={
                  formValues.disclaimerMessage.error &&
                  formValues.disclaimerMessage.errorMessage
                }
                inputProps={{
                  maxLength:
                    PromotionFormConstants.MAX_LENGTH.DISCLAIMER_MESSAGE,
                }}
              />
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box className={style.formItem}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="insuredOrderQuantityInput"
              >
                Insured Order Quantity
              </InputLabel>
              <TextField
                disabled={fieldDisabledStatus.requireInsurance}
                margin="normal"
                required
                fullWidth
                id="insuredOrderQuantityInput"
                placeholder={
                  PromotionFormConstants.PLACEHOLDER.INSURED_ORDER_QUANTITY
                }
                name="insuredOrderQuantity"
                type="text"
                className={style.textInput}
                value={formValues.insuredOrderQuantity.value}
                onChange={handleTextFieldChange}
                error={formValues.insuredOrderQuantity.error}
                helperText={
                  formValues.insuredOrderQuantity.error &&
                  formValues.insuredOrderQuantity.errorMessage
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
        <Grid container>
          <Grid item xs={6}>
            <Box className={style.formItem}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="paperCaptureCategorySelectInput"
              >
                Paper Capture Category
              </InputLabel>
              <Select
                disabled={fieldDisabledStatus.requirePaperCapture}
                id="paperCaptureCategorySelect"
                name="paperCaptureCategoryId"
                value={
                  formValues?.paperCaptureCategoryId?.value?.toString() || ""
                }
                placeholder={
                  PromotionFormConstants.PLACEHOLDER.PAPER_CAPTURE_CATEGORY
                }
                onChange={handleSelectChange}
                className={style.selectInput}
                displayEmpty
                error={formValues.paperCaptureCategoryId.error}
                inputProps={{
                  id: "paperCaptureCategorySelectInput",
                }}
              >
                <MenuItem value={""}>
                  {PromotionFormConstants.PLACEHOLDER.PAPER_CAPTURE_CATEGORY}
                </MenuItem>
                {paperCaptureCategorySelectOptions.map(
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
              {formValues.paperCaptureCategoryId.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.paperCaptureCategoryId.errorMessage}
                </FormHelperText>
              )}
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box>
              <FormControlLabel
                className={style.checkBoxLabel}
                control={
                  <Checkbox
                    name="isCodeRequired"
                    checked={formValues.isCodeRequired?.value}
                    onChange={handleCheckboxChange}
                    className={style.checkBox}
                    disabled={fieldDisabledStatus.codeRequired}
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>
                    Is Code Required
                  </span>
                }
              />
              {formValues.isCodeRequired.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.isCodeRequired.errorMessage}
                </FormHelperText>
              )}
              {formValues.isCodeRequired?.value && (
                <Box>
                  <RadioGroup row name="codeType">
                    <FormControlLabel
                      value="uniqueCodeUpload"
                      control={
                        <Radio
                          name="uniqueCodeUpload"
                          checked={formValues.uniqueCodeUpload.value}
                          onChange={handleRadioChange}
                        />
                      }
                      label="Unique Code [Upload]"
                      className={style.radioButtonLabel}
                    />
                    <FormControlLabel
                      value="managerCredentials"
                      control={
                        <Radio
                          checked={formValues.managerCredentials.value}
                          name="managerCredentials"
                          onChange={handleRadioChange}
                        />
                      }
                      label="Manager Credentials"
                      className={style.radioButtonLabel}
                    />
                    <FormControlLabel
                      value="patientTelephoneRequired"
                      control={
                        <Radio
                          checked={formValues.patientTelephoneRequired.value}
                          name="patientTelephoneRequired"
                          onChange={handleRadioChange}
                        />
                      }
                      label="Patient Telephone Required"
                      className={style.radioButtonLabel}
                    />
                  </RadioGroup>
                  <Box
                    className={style.formItem}
                    style={{ padding: "0px 5px 10px 0px" }}
                  >
                    {formValues.isCodeRequired?.value &&
                      formValues.uniqueCodeUpload.value && (
                        <Box display={"flex"} flexDirection={"row"}>
                          <Button
                            className={style.uploadBtn}
                            onClick={() => setFileUploadModalOpen(true)}
                          >
                            UPLOAD
                          </Button>
                          {editMode ? (
                            <p
                              onClick={() =>
                                setSelectedPromotionIdToViewCode(
                                  formValues?.id?.value
                                )
                              }
                              className={style.viewCode}
                            >
                              View Codes
                            </p>
                          ) : null}
                        </Box>
                      )}

                    {formValues.isCodeRequired?.value &&
                      formValues.patientTelephoneRequired.value && (
                        <Grid container>
                          <Grid item xs={3}>
                            <Box
                              className={style.formItem}
                              style={{ padding: "0px 5px 10px 0px" }}
                            >
                              <InputLabel
                                className={style.inputLabel}
                                htmlFor="loyaltyClubId"
                              >
                                Loyalty Club
                              </InputLabel>
                              <Select
                                id="loyaltyClubId"
                                name="loyaltyClubId"
                                value={
                                  formValues?.loyaltyClubId?.value?.toString() ||
                                  ""
                                }
                                placeholder={
                                  PromotionFormConstants.PLACEHOLDER
                                    .LOYALTY_CLUB_ID
                                }
                                onChange={handleSelectChange}
                                className={style.selectInput}
                                displayEmpty
                                error={formValues.loyaltyClubId.error}
                                inputProps={{
                                  id: "loyaltyClubId",
                                }}
                              >
                                <MenuItem value={""} disabled>
                                  {
                                    PromotionFormConstants.PLACEHOLDER
                                      .LOYALTY_CLUB_ID
                                  }
                                </MenuItem>
                                {loyaltyClubSelectOptions.map(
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
                              {formValues.loyaltyClubId.error && (
                                <FormHelperText
                                  className={style.errorHelperText}
                                >
                                  {formValues.loyaltyClubId.errorMessage}
                                </FormHelperText>
                              )}
                            </Box>
                          </Grid>
                          <Grid item xs={4}>
                            <Box
                              className={style.formItem}
                              style={{ padding: "0px 5px 10px 0px" }}
                            >
                              <InputLabel
                                className={style.inputLabel}
                                htmlFor="lastTransactionLimit"
                              >
                                Last Transaction Limit in Days
                              </InputLabel>
                              <TextField
                                margin="normal"
                                required
                                fullWidth
                                id="lastTransactionLimit"
                                placeholder={
                                  PromotionFormConstants.PLACEHOLDER
                                    .LAST_TRANSACTION_LIMIT
                                }
                                name="lastTransactionLimit"
                                type="text"
                                className={style.textInput}
                                value={formValues.lastTransactionLimit.value}
                                onChange={handleTextFieldChange}
                                error={formValues.lastTransactionLimit.error}
                                helperText={
                                  formValues.lastTransactionLimit.error &&
                                  formValues.lastTransactionLimit.errorMessage
                                }
                                inputProps={{
                                  pattern: "[0-9]*",
                                }}
                                onInput={(
                                  e: React.ChangeEvent<HTMLInputElement>
                                ) => {
                                  e.target.value = e.target.value.replace(
                                    /[^0-9]/g,
                                    ""
                                  );
                                }}
                              />
                            </Box>
                          </Grid>
                          <Grid item xs={5}>
                            <Box
                              className={style.formItem}
                              style={{ padding: "0px 5px 10px 0px" }}
                            >
                              <InputLabel
                                className={style.inputLabel}
                                htmlFor="lastTransactionMinimumPurchase"
                              >
                                Last Transaction Minimum Purchase
                              </InputLabel>
                              <TextField
                                margin="normal"
                                required
                                fullWidth
                                id="lastTransactionMinimumPurchase"
                                placeholder={
                                  PromotionFormConstants.PLACEHOLDER
                                    .LAST_TRANSACTION_MINIMUM_PURCHASE
                                }
                                name="lastTransactionMinimumPurchase"
                                type="text"
                                className={style.textInput}
                                value={
                                  formValues.lastTransactionMinimumPurchase
                                    .value
                                }
                                onChange={handleTextFieldChange}
                                error={
                                  formValues.lastTransactionMinimumPurchase
                                    .error
                                }
                                helperText={
                                  formValues.lastTransactionMinimumPurchase
                                    .error &&
                                  formValues.lastTransactionMinimumPurchase
                                    .errorMessage
                                }
                                inputProps={{
                                  pattern: "[0-9]*[.]?[0-9]+",
                                }}
                                onInput={(
                                  e: React.ChangeEvent<HTMLInputElement>
                                ) => {
                                  e.target.value = e.target.value.replace(
                                    /[^0-9.]/g,
                                    ""
                                  );
                                }}
                              />
                            </Box>
                          </Grid>
                        </Grid>
                      )}
                  </Box>
                </Box>
              )}
            </Box>
          </Grid>
        </Grid>
        <Grid container>
          <Grid item xs={6}>
            <Box className={style.formItem}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="promotionCategorySelectInput"
              >
                Promotion Category
              </InputLabel>
              <Select
                id=""
                name="promotionCategoryId"
                value={formValues?.promotionCategoryId?.value?.toString() || ""}
                placeholder={
                  PromotionFormConstants.PLACEHOLDER.PROMOTION_CATEGORY
                }
                onChange={handleSelectChange}
                className={style.selectInput}
                displayEmpty
                error={formValues.promotionCategoryId.error}
                inputProps={{
                  id: "promotionCategorySelectInput",
                }}
              >
                <MenuItem value={""}>
                  {PromotionFormConstants.PLACEHOLDER.PROMOTION_CATEGORY}
                </MenuItem>
                {promotionCategorySelectOptions.map((option: SelectOption) => {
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
              {formValues.promotionCategoryId.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.promotionCategoryId.errorMessage}
                </FormHelperText>
              )}
            </Box>
          </Grid>
        </Grid>
        <Grid container>
          <Grid item xs={3}>
            <FormControlLabel
              className={style.checkBoxLabel}
              control={
                <Checkbox
                  name="ageRestriction"
                  checked={formValues.ageRestriction?.value}
                  onChange={handleCheckboxChange}
                  className={style.checkBox}
                  disabled={fieldDisabledStatus.ageRule}
                />
              }
              label={
                <span className={style.checkBoxLabelText}>Age Restriction</span>
              }
            />
            {formValues.ageRestriction?.value && (
              <Box>
                <Grid container>
                  <Grid item xs={6}>
                    <Box className={style.formItem}>
                      <InputLabel className={style.inputLabel} htmlFor="minAge">
                        Minimum Age
                      </InputLabel>
                      <TextField
                        margin="normal"
                        required
                        fullWidth
                        id="minAge"
                        placeholder={PromotionFormConstants.PLACEHOLDER.MIN_AGE}
                        name="minAge"
                        type="text"
                        className={style.textInput}
                        value={formValues.minAge.value}
                        onChange={handleTextFieldChange}
                        error={formValues.minAge.error}
                        helperText={
                          formValues.minAge.error &&
                          formValues.minAge.errorMessage
                        }
                        inputProps={{
                          pattern: "[0-9]*",
                        }}
                        onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                          e.target.value = e.target.value.replace(
                            /[^0-9]/g,
                            ""
                          );
                        }}
                      />
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box className={style.formItem}>
                      <InputLabel className={style.inputLabel} htmlFor="maxAge">
                        Maximum Age
                      </InputLabel>
                      <TextField
                        margin="normal"
                        required
                        fullWidth
                        id="maxAge"
                        placeholder={PromotionFormConstants.PLACEHOLDER.MAX_AGE}
                        name="maxAge"
                        type="text"
                        className={style.textInput}
                        value={formValues.maxAge.value}
                        onChange={handleTextFieldChange}
                        error={formValues.maxAge.error}
                        helperText={
                          formValues.maxAge.error &&
                          formValues.maxAge.errorMessage
                        }
                        inputProps={{
                          pattern: "[0-9]*",
                        }}
                        onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                          e.target.value = e.target.value.replace(
                            /[^0-9]/g,
                            ""
                          );
                        }}
                      />
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            )}
          </Grid>
          <Grid item xs={3}>
            {formValues.ageRestriction?.value && (
              <Box className={style.formItem}>
                <FormControlLabel
                  className={style.checkBoxLabel}
                  control={
                    <Checkbox
                      name="polyUpgradeKids"
                      checked={formValues.polyUpgradeKids?.value}
                      onChange={handleCheckboxChange}
                      className={style.checkBox}
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Poly Upgrade Kids
                    </span>
                  }
                />
                {formValues.polyUpgradeKids?.value && (
                  <Box className={style.formItem}>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="polyUpgradeMinAge"
                    >
                      Poly Upgrade Maximum Age
                    </InputLabel>
                    <TextField
                      margin="normal"
                      required
                      fullWidth
                      id="polyUpgradeMinAge"
                      placeholder={
                        PromotionFormConstants.PLACEHOLDER.POLY_UPGRADE_AGE
                      }
                      name="polyUpgradeMinAge"
                      type="text"
                      className={style.textInput}
                      value={formValues.polyUpgradeMinAge.value}
                      onChange={handleTextFieldChange}
                      error={formValues.polyUpgradeMinAge.error}
                      helperText={
                        formValues.polyUpgradeMinAge.error &&
                        formValues.polyUpgradeMinAge.errorMessage
                      }
                      inputProps={{
                        pattern: "[0-9]*",
                      }}
                      onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                        e.target.value = e.target.value.replace(/[^0-9]/g, "");
                      }}
                    />
                  </Box>
                )}
              </Box>
            )}
          </Grid>
          <Grid item xs={6}>
            <Box>
              <FormControlLabel
                className={style.checkBoxLabel}
                control={
                  <Checkbox
                    name="employeePromotion"
                    checked={formValues.employeePromotion?.value}
                    onChange={handleCheckboxChange}
                    className={style.checkBox}
                    disabled={fieldDisabledStatus.employeePromotion}
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>
                    Employee Promotion
                  </span>
                }
              />
              {formValues.employeePromotion?.value && (
                <Box>
                  <FormControlLabel
                    className={style.checkBoxLabel}
                    control={
                      <Checkbox
                        name="payRollIdRequired"
                        checked={formValues.payRollIdRequired?.value}
                        onChange={handleCheckboxChange}
                        className={style.checkBox}
                      />
                    }
                    label={
                      <span className={style.checkBoxLabelText}>
                        Payroll ID Required
                      </span>
                    }
                  />
                  <Box className={style.formItem}>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="employeePromotionLimit"
                    >
                      Limit
                    </InputLabel>
                    <TextField
                      margin="normal"
                      required
                      fullWidth
                      id="employeePromotionLimit"
                      placeholder={
                        PromotionFormConstants.PLACEHOLDER
                          .EMPLOYEE_PROMOTION_LIMIT
                      }
                      name="employeePromotionLimit"
                      type="text"
                      className={style.textInput}
                      value={formValues.employeePromotionLimit.value}
                      onChange={handleTextFieldChange}
                      error={formValues.employeePromotionLimit.error}
                      helperText={
                        formValues.employeePromotionLimit.error &&
                        formValues.employeePromotionLimit.errorMessage
                      }
                      inputProps={{
                        pattern: "[0-9]*",
                      }}
                      onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                        e.target.value = e.target.value.replace(/[^0-9]/g, "");
                      }}
                    />
                  </Box>
                </Box>
              )}
            </Box>
          </Grid>
        </Grid>
        <Box className={style.separatorLine}></Box>
        <Grid container>
          <Grid item xs={3}>
            <Box className={style.formItem}>
              <FormControlLabel
                className={style.checkBoxLabel}
                control={
                  <Checkbox
                    name="automaticPromotion"
                    checked={formValues.automaticPromotion?.value}
                    onChange={handleCheckboxChange}
                    className={style.checkBox}
                    disabled={fieldDisabledStatus.automaticPromotion}
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>
                    Automatic Promotion
                  </span>
                }
              />
            </Box>
          </Grid>
          <Grid item xs={3}>
            <Box>
              <FormControlLabel
                className={style.checkBoxLabel}
                control={
                  <Checkbox
                    name="inStoreSpecial"
                    checked={formValues.inStoreSpecial?.value}
                    onChange={handleCheckboxChange}
                    className={style.checkBox}
                    disabled={fieldDisabledStatus.inStoreSpecial}
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>
                    In Store Special
                  </span>
                }
              />
            </Box>
          </Grid>
          <Grid item xs={3}>
            <Box className={style.formItem}>
              <FormControlLabel
                className={style.checkBoxLabel}
                control={
                  <Checkbox
                    name="excludePof"
                    checked={formValues.excludePof?.value}
                    onChange={handleCheckboxChange}
                    className={style.checkBox}
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>Exclude POF</span>
                }
              />
            </Box>
          </Grid>
          <Grid item xs={3}>
            <Box>
              <FormControlLabel
                className={style.checkBoxLabel}
                control={
                  <Checkbox
                    name="pofFeeFree"
                    checked={formValues.pofFeeFree?.value}
                    onChange={handleCheckboxChange}
                    className={style.checkBox}
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>POF Fee Free</span>
                }
              />
            </Box>
          </Grid>
        </Grid>
        <Grid container>
          <Grid item xs={3}>
            <Box className={style.formItem}>
              <FormControlLabel
                className={style.checkBoxLabel}
                disabled={formValues?.examCreditApplicable.value}
                control={
                  <Checkbox
                    name="generatesCredit"
                    checked={formValues.generatesCredit?.value}
                    onChange={handleCheckboxChange}
                    className={style.checkBox}
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>
                    Generates Credit
                  </span>
                }
              />
            </Box>
          </Grid>
          <Grid item xs={3}>
            <Box>
              <FormControlLabel
                className={style.checkBoxLabel}
                disabled={formValues?.generatesCredit.value}
                control={
                  <Checkbox
                    name="examCreditApplicable"
                    checked={formValues.examCreditApplicable?.value}
                    onChange={handleCheckboxChange}
                    className={style.checkBox}
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>
                    Exam Credit Applicable
                  </span>
                }
              />
            </Box>
          </Grid>
          {/* NOTE: Removed as per ticket [ADO-6888] remove comment after qa verification */}
          {/* <Grid item xs={3}>
            <Box className={style.formItem}>
              <FormControlLabel
                className={style.checkBoxLabel}
                control={
                  <Checkbox
                    name="allowIfAMCM"
                    checked={formValues.allowIfAMCM?.value}
                    onChange={handleCheckboxChange}
                    className={style.checkBox}
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>
                    Allow if any mandatory condition met
                  </span>
                }
              />
            </Box>
          </Grid> */}
          <Grid item xs={3}>
            <Box className={style.formItem}>
              <FormControlLabel
                className={style.checkBoxLabel}
                control={
                  <Checkbox
                    name="IsAvailbleWhileBuildingCart"
                    checked={formValues.IsAvailbleWhileBuildingCart?.value}
                    onChange={handleCheckboxChange}
                    className={style.checkBox}
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>
                    Available Promo
                  </span>
                }
              />
            </Box>
          </Grid>
        </Grid>
        {editMode && (
          <Button
            variant="contained"
            color="primary"
            className={`rightAlignedActionBtn ${style.addBtn}`}
            disabled={updateButtonDisabled}
            onClick={updatePromotionDetails}
          >
            UPDATE
          </Button>
        )}
      </Box>
    </>
  );
};

export default PromotionDetails;
