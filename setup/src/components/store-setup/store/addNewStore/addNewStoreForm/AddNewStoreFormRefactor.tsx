import React, { useEffect } from "react";
import Image from "next/image";

import dayjs, { Dayjs } from "dayjs";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

import { StoreIpAddress } from "@/types/Store.types";
import { SelectOption } from "@/types/common.types";

import {
  Autocomplete,
  Box,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  Chip,
  SelectChangeEvent,
  AlertColor,
  Button,
} from "@mui/material";
import style from "./AddNewStoreForm.module.scss";

import CalendarIcon from "@root/assets/Images/icons/calendar.svg";
import {
  AddNewStoreConstants,
  storeFormTriggerKeys,
  StoreStatus,
  StoreType,
} from "@/constants/store.constants";
import {
  DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
  ipV4Regex,
  isUrlValidRegex,
} from "@root/host/src/constants/common.constants";

import { useSnackBar } from "../../../../../contexts/Snackbar/SnackbarContext";
import {
  GetAllAssociatedStores,
  GetAllCompanyType,
  GetAllMarketingDMA,
  GetAllProximityStores,
  GetAllStoreBrand,
  GetAllStoreDistrict,
  GetAllStoreLanguage,
  GetAllStoreOrderType,
  GetAllStoreStatus,
  GetAllStoreType,
  GetAllTaxEntity,
  GetStoreDetailsById,
  GetUserByUsername,
  UpdateStoreDetails,
} from "@/service/store.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import MultiSelect from "@/components/common/multiselect/MultiSelect";
import { Controller, useFormContext } from "react-hook-form";
import { setStoreSetupFormValues } from "@/utils/addNewStoreAttribute";
import { isEnableForTenant } from "@root/host//src/utils/tenant.utils";

const AddNewStoreForm = (props: {
  handleTextFieldChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  registerFormFields: any;
  handleCheckboxChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  isStoreEditMode?: boolean;
  editStoreId?: number;
  handleCloseModal: React.Dispatch<React.SetStateAction<boolean>>;
  handleChangeStoreType: (type: string) => void;
  storeTypeData: string;
  getStoreData: () => void;
  updateLabAndAddressIds: (
    labId: number,
    addressIds: {
      primaryAddressId: number | null;
      billingAddressId: number | null;
    }
  ) => void;
  setShowContactForm: React.Dispatch<React.SetStateAction<boolean>>;
  setAttributSectionFormValuesInEditMode: (storeAttribute: any) => void;
  convertToLocationUrl: (value: string) => string;
  methods?: any;
}) => {
  const { showSnackBar } = useSnackBar();
  const {
    control,
    trigger,
    formState,
    getValues,
    getFieldState,
    setValue,
    reset,
    watch,
    clearErrors,
  } = useFormContext();
  const {
    handleTextFieldChange,
    handleCheckboxChange,
    isStoreEditMode,
    editStoreId,
    handleCloseModal,
    handleChangeStoreType,
    storeTypeData,
    getStoreData,
    setShowContactForm,
    setAttributSectionFormValuesInEditMode,
    convertToLocationUrl,
    registerFormFields,
  } = props;
  const isTerminalIntegrated = watch("isTerminalIntegrated");
  const [companyType, setCompanyType] = React.useState<SelectOption[]>([]);
  const [storeBrand, setStoreBrand] = React.useState<SelectOption[]>([]);
  const [marketingDMA, setMarketingDMA] = React.useState<SelectOption[]>([]);
  const [taxEntity, setTaxEntity] = React.useState<SelectOption[]>([]);
  const [examTaxEntity, setExamTaxEntity] = React.useState<SelectOption[]>([]);
  const [storeType, setStoreType] = React.useState<SelectOption[]>([]);
  const [orderType, setOrderType] = React.useState<SelectOption[]>([]);
  const [storeIpSetting, setStoreIpSetting] = React.useState<number[]>([]);
  const [storeLanguage, setStoreLanguage] = React.useState<SelectOption[]>([]);
  const [storeStatus, setStoreStatus] = React.useState<SelectOption[]>([]);
  const [storeDistrict, setStoreDistrict] = React.useState<SelectOption[]>([]);
  const [associateStoreSelectOptions, setAssociateStoreSelectOptions] =
    React.useState<SelectOption[]>([]);
  const [proximityStoreSelectOptions, setProximityStoreSelectOptions] =
    React.useState<SelectOption[]>([]);
  const [collectorSelectOptions, setCollectorSelectOptions] = React.useState<
    SelectOption[]
  >([]);
  const [proximityStoreData, setProximityStoreData] = React.useState<
    SelectOption[]
  >([]);
  const [collectorData, setCollectorData] = React.useState<SelectOption[]>([]);
  const [associatedStoreData, setAssociatedStoreData] = React.useState<
    SelectOption[]
  >([]);
  const [
    excludeStoreAndBrandPageMappingsData,
    setExcludeStoreAndBrandPageMappingsData,
  ] = React.useState<SelectOption[]>([]);

  const [getRolesText, setRolesText] = React.useState<string>("");
  const [getCollectorText, setCollectorText] = React.useState<string>("");
  const [getAssociatedText, setAssociatedText] = React.useState<string>("");
  const [loading, setLoading] = React.useState<boolean>(false);
  const [isNoOfStoreRequired, setIsNoOfStoreRequired] =
    React.useState<boolean>(false);
  const [isAssociateStoreRequired, setIsAssociateStoreRequired] =
    React.useState<boolean>(false);
  const [proximityStore, setProximityStore] = React.useState<SelectOption[]>(
    []
  );
  const [collector, setCollector] = React.useState<SelectOption[]>([]);
  const [associatedStore, setAssociatedStore] = React.useState<SelectOption[]>(
    []
  );

  useEffect(() => {
    if (getRolesText.length >= 3) {
      setLoading(true);
      getProximityStores(getRolesText);
    }
  }, [getRolesText]);

  useEffect(() => {
    if (getCollectorText.length >= 3) {
      setLoading(true);
      getUserByUserName(getCollectorText);
    }
  }, [getCollectorText]);

  useEffect(() => {
    if (getAssociatedText.length >= 3) {
      setLoading(true);
      getAssociatedStore(getAssociatedText);
    }
  }, [getAssociatedText]);

  useEffect(() => {
    getAllSelectOptions();
  }, []);

  const getAllSelectOptions = async () => {
    Promise.all([
      GetAllCompanyType(),
      GetAllStoreBrand(),
      GetAllMarketingDMA(),
      GetAllTaxEntity(),
      GetAllStoreStatus(),
      GetAllStoreType(),
      GetAllStoreLanguage(),
      GetAllStoreDistrict(),
      GetAllStoreOrderType(),
      isStoreEditMode && editStoreId
        ? GetStoreDetailsById(editStoreId as number)
        : Promise.resolve({ data: {} }),
    ])
      .then((res) => {
        setCompanyType(res[0].data?.Result);
        setStoreBrand(res[1].data?.Result);
        setMarketingDMA(res[2].data?.Result);
        setTaxEntity(res[3].data?.Result);
        setExamTaxEntity(res[3].data?.Result);
        setStoreStatus(res[4].data?.Result);
        setStoreType(res[5].data?.Result);
        setStoreLanguage(res[6].data?.Result);
        setStoreDistrict(res[7].data?.Result);
        setOrderType(res[8].data?.Result);
        if (isStoreEditMode && editStoreId) {
          const data = res[9].data?.Result;
          props.updateLabAndAddressIds(data?.Lab?.Id, {
            primaryAddressId: data?.PrimaryAddress?.Id,
            billingAddressId: data?.BillingAddress?.Id,
          });
          const result = storeStatus.find((item: SelectOption) => {
            return item.Code === StoreStatus.CLOSED;
          });
          const newData = setStoreSetupFormValues(data, result);
          reset(newData);
          registerFormFields(newData);
          setProximityStore(data?.StoreProximityStoreMappingStores);
          setAssociatedStore(data?.AssociatedStoreId);
          setCollector(data?.CollectorUserId);
        }
      })
      .finally(() => {
        setShowContactForm(true);
      });
  };

  useEffect(() => {
    const result = storeType.find((item: SelectOption) => {
      const storeTypeId = getValues("storeTypeId");
      return item.Id === +storeTypeId;
    });
    if (result) {
      if (
        result.Description === StoreType.RETAIL ||
        result.Description === StoreType.RETAIL_DOCTOR
      ) {
        setIsNoOfStoreRequired(true);
        setIsAssociateStoreRequired(false);
      } else if (result.Description === StoreType.DOCTOR) {
        setIsNoOfStoreRequired(false);
        // NOTE: Added common hardcoded condition for PEG UI. later we will handle from api.
        !isEnableForTenant()
          ? setIsAssociateStoreRequired(false)
          : setIsAssociateStoreRequired(true);
      } else if (
        result.Description === StoreType.WEB ||
        result.Description === StoreType.SUPPORT
      ) {
        setIsNoOfStoreRequired(false);
        setIsAssociateStoreRequired(false);
      }
    }
  }, [getValues("storeTypeId")]);

  // here we set the store status according to the opening date
  const handleDateChange = (value: any, field: string) => {
    if (field === "storeOpeningDateTime") {
      const currentDate = dayjs().format(DATE_FORMAT);
      const selectedDate = dayjs(value).format(DATE_FORMAT);
      const res = storeStatus.find((item: SelectOption) => {
        return item.Code === StoreStatus.CLOSED;
      });
      const storeStatusId = getValues("storeStatusId");
      if (storeStatusId === res?.Id?.toString()) {
        showSnackBar(
          AddNewStoreConstants.ERROR.STORE_DATE_ERROR,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        return;
      }

      if (dayjs(currentDate).isSame(selectedDate)) {
        setValue("storeStatusId", "434");
        setValue("storeOpeningDateTime", selectedDate);
      } else {
        setValue("storeStatusId", "435"),
          setValue("storeOpeningDateTime", selectedDate);
      }
    } else if (field === "storeClosingDateTime") {
      setValue("storeClosingDateTime", dayjs(value).format(DATE_FORMAT));
    }
  };

  const handleMultipleSelectChange = (
    fieldName: string,
    value: SelectOption[]
  ) => {
    setValue(fieldName, [...value.map((item: SelectOption) => item.Id)]);
  };

  const handleChangeMultiselectDropDown = (
    newValue: SelectOption[],
    keyName: string
  ) => {
    let val: SelectOption[] = [];
    switch (keyName) {
      case "store":
        setProximityStoreData(newValue);
        setValue(
          "storeProximityStoreMappingStores",
          newValue?.map((obj) => obj.Id)
        );
        break;
      case "associatedStore":
        setAssociatedStoreData(newValue);
        if (newValue.length) {
          val = newValue.reverse();
          val = [newValue[0]];
        } else {
          val = [];
        }
        setValue(
          "associatedStoreId",
          val?.map((obj) => obj.Id)
        );
        break;
      case "collector":
        setCollectorData(newValue);
        if (newValue.length) {
          val = newValue.reverse();
          val = [newValue[0]];
        } else {
          val = [];
        }
        setValue(
          "collectorUserId",
          val?.map((obj) => obj.Id)
        );
        break;
      case "excludeStoreAndBrandPageMappings":
        setExcludeStoreAndBrandPageMappingsData(newValue);
        setValue(
          "excludeStoreAndBrandPageMappings",
          newValue?.map((obj) => obj.Id)
        );
        break;
    }
  };

  //need to update these in react hook form
  const handleMultipleIpAddressChange = (
    value: string[],
    reason: string,
    details: any
  ) => {
    if (reason === "removeOption") {
      const ipAddresses = getValues("storeIpAddressMappings");
      const updatedIpAddresses = ipAddresses.filter(
        (_: any, index: number) => _.IpAddress !== details.option
      );
      setValue("storeIpAddressMappings", updatedIpAddresses);
      return;
    }

    if (value.length === 0) {
      setValue("storeIpAddressMappings", []);
      return;
    }
    const ipAddresses = getValues("storeIpAddressMappings");
    ipAddresses.push({
      Id: 0,
      IpAddress: value[value.length - 1],
    });
    setValue("storeIpAddressMappings", ipAddresses);
  };

  //need to update these in react hook form as well
  const handleSelectChange = (e: SelectChangeEvent, child: any) => {
    const { name, value } = e.target;
    const fieldName = child?.props?.children;
    if (
      fieldName === StoreType.RETAIL ||
      fieldName === StoreType.RETAIL_DOCTOR
    ) {
      setIsNoOfStoreRequired(true);
      setIsAssociateStoreRequired(false);
      handleChangeStoreType(fieldName);
    } else if (fieldName === StoreType.DOCTOR) {
      setIsNoOfStoreRequired(false);
      setIsAssociateStoreRequired(true);
      handleChangeStoreType(fieldName);
    } else if (fieldName === StoreType.WEB || fieldName === StoreType.SUPPORT) {
      setIsNoOfStoreRequired(false);
      setIsAssociateStoreRequired(false);
      handleChangeStoreType(fieldName);
    }

    if (fieldName === StoreType.DOCTOR) {
      setValue("storeTypeId", value);
      setValue("numberOfStoreExamRooms", "");
    }
  };

  const getAssociatedStore = async (id: string) => {
    GetAllAssociatedStores(id)
      .then((res) => {
        const data = res?.data?.Result;
        setAssociateStoreSelectOptions(data);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getProximityStores = async (text: string) => {
    GetAllProximityStores(text)
      .then((res) => {
        const data = res?.data?.Result?.Data;
        setProximityStoreSelectOptions(data);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getUserByUserName = async (userName: string) => {
    GetUserByUsername(userName)
      .then((res) => {
        const data = res?.data?.Result?.Data;
        setCollectorSelectOptions(data);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleUpdateStore = async () => {
    const isFormValid = await trigger(storeFormTriggerKeys);
    const formValues = getValues();
    if (!isFormValid) {
      const isAssociatedStoreError =
        formValues.associatedStoreId[0] === editStoreId;
      if (
        getFieldState("associatedStoreId").invalid ||
        isAssociatedStoreError
      ) {
        showSnackBar(
          AddNewStoreConstants.ERROR.ASSOCIATED_STORE.msg,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      } else {
        showSnackBar(
          AddNewStoreConstants.ERROR.FORM_VALIDATION_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      }
      return;
    }
    const updatedStoreData = {
      ...formValues,
      id: editStoreId!,
      collectorUserId: formValues.collectorUserId
        ? formValues.collectorUserId[0]
        : null,
      storeClosingDateTime: dayjs(formValues.storeClosingDateTime).isValid()
        ? dayjs(formValues.storeClosingDateTime).format(DATE_FORMAT)
        : null,
      storeOpeningDateTime: dayjs(formValues.storeOpeningDateTime).format(
        DATE_FORMAT
      ),
      associatedStoreId: formValues.associatedStoreId
        ? formValues.associatedStoreId[0]
        : null,
      StoreAttribute: {
        ...formValues.StoreAttribute,
        storeId: editStoreId!,
      },
      storeIpAddressMappings: formValues.storeIpAddressMappings.map(
        (item: StoreIpAddress) => {
          return {
            ...item,
            IpAddress: item.IpAddress,
          };
        }
      ),
    };
    delete updatedStoreData.StoreAttribute;

    for (const item of updatedStoreData.storeIpAddressMappings) {
      if (!ipV4Regex.test(item.IpAddress)) {
        showSnackBar(
          "Please enter a valid IP address",
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        return;
      }
    }
    UpdateStoreDetails(updatedStoreData)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getStoreData();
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

  useEffect(() => {
    if (proximityStore) setProximityStoreData(proximityStore);

    if (collector) setCollectorData(collector);

    if (associatedStore) setAssociatedStoreData(associatedStore);
  }, [proximityStore, collector, associatedStore]);

  const generateLocationPageUrl = () => {
    const url = getValues("locationPageUrl");
    if (isUrlValidRegex.test(url)) {
      let newUrl = new URL(url);
      let domain = newUrl.origin;
      return url.replace(domain, window.location.origin);
    } else {
      return window.location.origin + url;
    }
  };

  return (
    <Box className={style.newStoreFormWrapper} data-testid="add-new-store-form">
      <Box className={style.formGroup}>
        <div className={style.formRowContainer}>
          <div className={style.formFieldContainer}>
            <InputLabel
              className={style.inputLabel}
              htmlFor="addNewStoreNumber"
            >
              Store Number*
            </InputLabel>
            <Controller
              name="storeNumber"
              control={control}
              defaultValue="" // Set a default value if necessary
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  margin="normal"
                  required
                  fullWidth
                  id="addNewStoreNumber"
                  placeholder={AddNewStoreConstants.PLACEHOLDER.STORE_NUMBER}
                  type="text"
                  value={field.value}
                  className={style.textInput}
                  data-testid="add-new-store-number"
                  error={!!fieldState.error} // Check if there's an error for this field
                  helperText={fieldState.error ? fieldState.error.message : ""}
                />
              )}
            />
          </div>
          <div className={style.formFieldContainer}>
            <InputLabel
              className={style.inputLabel}
              htmlFor="addNewStoreMaterialRenderingNPI"
            >
              Material Rendering NPI*
            </InputLabel>
            <Controller
              name="npiNumber"
              control={control}
              defaultValue="" // Set a default value if necessary
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  margin="normal"
                  required
                  fullWidth
                  id="addNewStoreMaterialRenderingNPI"
                  placeholder={
                    AddNewStoreConstants.PLACEHOLDER.MATERIAL_RENDERING_NPI
                  }
                  type="text"
                  className={style.textInput}
                  data-testid="add-new-store-material-rendering-npi"
                  error={!!fieldState.error} // Check if there's an error for this field
                  helperText={fieldState.error ? fieldState.error.message : ""}
                />
              )}
            />
          </div>
        </div>

        <div className={style.formRowContainer}>
          <div className={style.formFieldContainer}>
            <InputLabel
              className={style.inputLabel}
              htmlFor="addNewStorePosDescription"
            >
              POS Description*
            </InputLabel>
            <Controller
              name="posDescription"
              control={control}
              defaultValue="" // Set a default value if necessary
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  margin="normal"
                  required
                  fullWidth
                  id="addNewStorePosDescription"
                  placeholder={AddNewStoreConstants.PLACEHOLDER.POS_DESCRIPTION}
                  type="text"
                  className={style.textInput}
                  data-testid="add-new-store-pos-description"
                  error={!!fieldState.error} // Check if there's an error for this field
                  helperText={fieldState.error ? fieldState.error.message : ""}
                />
              )}
            />
          </div>
          <div className={style.formFieldContainer}></div>
        </div>
        <div className={style.formRowContainer}>
          <div className={style.formFieldContainer}>
            <InputLabel
              className={style.inputLabel}
              htmlFor="addNewStoreOpeningDateTime"
            >
              Store Opening Date*
            </InputLabel>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <Controller
                name="storeOpeningDateTime"
                control={control}
                render={({ field, fieldState }) => (
                  <DesktopDatePicker<Dayjs>
                    aria-label="Store Opening Date"
                    className={`${style.textInput} ${style.datePicker}`}
                    minDate={dayjs()}
                    value={field.value ? dayjs(field.value) : null}
                    data-testid="add-new-store-opening-date-time"
                    onChange={(value) => {
                      handleDateChange(value, "storeOpeningDateTime");
                      field.onChange(value);
                    }}
                    slotProps={{
                      openPickerIcon: () => (
                        <div className={style.dateTimeIconWrapper}>
                          <Image
                            src={CalendarIcon}
                            alt="date"
                            height={24}
                            width={24}
                            className={style.iconStyle}
                            color="black"
                          />
                        </div>
                      ),
                      textField: {
                        inputProps: {
                          "data-testid": "add-new-store-opening-date-time",
                          readOnly: true,
                        },
                        helperText: fieldState.error
                          ? fieldState.error.message
                          : "",
                        error: !!fieldState.error,
                      },
                    }}
                  />
                )}
              />
            </LocalizationProvider>{" "}
          </div>
          <div className={style.formFieldContainer}>
            <InputLabel
              className={style.inputLabel}
              htmlFor="addNewStoreClosingDateTime"
            >
              Store Closing Date
            </InputLabel>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <Controller
                name="storeClosingDateTime"
                control={control}
                render={({ field }) => (
                  <DesktopDatePicker<Dayjs>
                    aria-label="Store Closing Date"
                    className={`${style.textInput} ${style.datePicker}`}
                    minDate={dayjs()}
                    value={field.value ? dayjs(field.value) : null}
                    data-testid="add-new-store-closing-date-time"
                    onChange={(value) => {
                      handleDateChange(value, "storeClosingDateTime");
                      field.onChange(value); // Update the value in React Hook Form
                    }}
                    slotProps={{
                      openPickerIcon: () => (
                        <div className={style.dateTimeIconWrapper}>
                          <Image
                            src={CalendarIcon}
                            alt="date"
                            height={24}
                            width={24}
                            className={style.iconStyle}
                            color="black"
                          />
                        </div>
                      ),
                      textField: {
                        inputProps: {
                          "data-testid": "add-new-store-closing-date-time",
                          readOnly: true,
                        },
                      },
                    }}
                  />
                )}
              />
            </LocalizationProvider>
          </div>
        </div>

        <div className={style.formRowContainer}>
          <div className={style.formFieldContainer}>
            <InputLabel
              className={style.inputLabel}
              htmlFor="addNewStoreWebDescription"
            >
              Web Description
            </InputLabel>
            <Controller
              name="webDescription"
              control={control}
              defaultValue="" // Set a default value if necessary
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  margin="normal"
                  fullWidth
                  id="addNewStoreWebDescription"
                  placeholder={AddNewStoreConstants.PLACEHOLDER.WEB_DESCRIPTION}
                  type="text"
                  className={style.textInput}
                  data-testid="add-new-store-web-description"
                  error={!!fieldState.error}
                  helperText={fieldState.error ? fieldState.error.message : ""}
                />
              )}
            />
          </div>
          <div className={style.formFieldContainer}>
            <InputLabel
              className={style.inputLabel}
              htmlFor="addNewStoreLocationPageName"
            >
              Location Page Name
            </InputLabel>
            <Controller
              name="locationPageName"
              control={control}
              defaultValue="" // Set a default value if necessary
              render={({ field, fieldState }) => {
                return (
                  <>
                    <TextField
                      {...field}
                      margin="normal"
                      fullWidth
                      id="addNewStoreLocationPageName"
                      placeholder={
                        AddNewStoreConstants.PLACEHOLDER.LOCATION_PAGE_NAME
                      }
                      type="text"
                      className={style.textInput}
                      data-testid="add-new-store-location-page-name"
                      error={!!fieldState.error} // Check if there's an error for this field
                      helperText={
                        fieldState.error ? fieldState.error.message : ""
                      }
                      onChange={(e) => {
                        field.onChange(e.target.value);
                        handleTextFieldChange(
                          e as React.ChangeEvent<HTMLInputElement>
                        );
                      }}
                    />
                    {field.value ? (
                      <FormHelperText className={style.locationPageUrl}>
                        {generateLocationPageUrl()}
                      </FormHelperText>
                    ) : null}
                  </>
                );
              }}
            />
          </div>
        </div>

        <div className={style.formRowContainer}>
          <div className={style.formFieldContainer}>
            <InputLabel
              className={style.inputLabel}
              htmlFor="addNewStoreCompanyType"
            >
              Company Type*
            </InputLabel>
            <Controller
              name="companyCategoryId"
              control={control}
              render={({ field, fieldState }) => (
                <>
                  <Select
                    required
                    labelId="addNewStoreCompanyType"
                    id="addNewStoreCompanyType"
                    name="companyCategoryId"
                    value={field.value ? field.value : ""}
                    onChange={(e, child: any) => {
                      handleSelectChange(e, child);
                      field.onChange(e);
                    }}
                    className={style.selectInput}
                    data-testid="add-new-store-company-type"
                    displayEmpty
                    error={!!fieldState.error}
                  >
                    <MenuItem value="" disabled>
                      {AddNewStoreConstants.PLACEHOLDER.COMPANY_TYPE}
                    </MenuItem>
                    {companyType?.map((option: SelectOption) => {
                      return (
                        <MenuItem value={option.Id} key={option.Id}>
                          {option.Description}
                        </MenuItem>
                      );
                    })}
                  </Select>
                  {fieldState.error && (
                    <FormHelperText className={style.errorHelperText}>
                      {fieldState.error ? fieldState.error.message : ""}
                    </FormHelperText>
                  )}
                </>
              )}
            />
          </div>
          <div className={style.formFieldContainer}>
            <InputLabel className={style.inputLabel} htmlFor="addNewStoreBrand">
              Store Brand*
            </InputLabel>
            <Controller
              name="brandId"
              control={control}
              render={({ field, fieldState }) => (
                <>
                  <Select
                    required
                    labelId="addNewStoreBrand"
                    id="addNewStoreBrand"
                    name="brandId"
                    value={field.value ? field.value : ""}
                    onChange={(e, child: any) => {
                      handleSelectChange(e, child);
                      field.onChange(e);
                    }}
                    className={style.selectInput}
                    data-testid="add-new-store-brand"
                    displayEmpty
                    error={!!fieldState.error}
                  >
                    <MenuItem value="" disabled>
                      {AddNewStoreConstants.PLACEHOLDER.STORE_BRAND}
                    </MenuItem>
                    {storeBrand?.map((option: SelectOption) => {
                      return (
                        <MenuItem value={option.Id} key={option.Id}>
                          {option.Description}
                        </MenuItem>
                      );
                    })}
                  </Select>
                  {fieldState.error && (
                    <FormHelperText className={style.errorHelperText}>
                      {fieldState.error ? fieldState.error.message : ""}
                    </FormHelperText>
                  )}
                </>
              )}
            />
          </div>
        </div>

        <div className={style.formRowContainer}>
          <div className={style.formFieldContainer}>
            <InputLabel
              className={style.inputLabel}
              htmlFor="addNewStoreMarketingDMA"
            >
              Marketing DMA
            </InputLabel>
            <Controller
              name="marketingDmaId"
              control={control}
              render={({ field, fieldState }) => (
                <>
                  <Select
                    labelId="addNewStoreMarketingDMA"
                    id="addNewStoreMarketingDMA"
                    name="marketingDmaId"
                    value={field.value ? field.value : ""}
                    onChange={(e, child: any) => {
                      handleSelectChange(e, child);
                      field.onChange(e);
                    }}
                    className={style.selectInput}
                    data-testid="add-new-store-marketing-DMA"
                    displayEmpty
                    error={!!fieldState.error}
                  >
                    <MenuItem value="" disabled>
                      {AddNewStoreConstants.PLACEHOLDER.MARKETING_DMA}
                    </MenuItem>
                    {marketingDMA?.map((option: SelectOption) => {
                      return (
                        <MenuItem value={option.Id} key={option.Id}>
                          {option.Description}
                        </MenuItem>
                      );
                    })}
                  </Select>
                  {fieldState.error && (
                    <FormHelperText className={style.errorHelperText}>
                      {fieldState.error ? fieldState.error.message : ""}
                    </FormHelperText>
                  )}
                </>
              )}
            />
          </div>

          <div className={style.formFieldContainer}>
            <InputLabel
              className={style.inputLabel}
              htmlFor="addNewStoreTaxEntity"
            >
              Tax Entity*
            </InputLabel>
            <Controller
              name="taxEntityId"
              control={control}
              render={({ field, fieldState }) => (
                <>
                  <Select
                    required
                    labelId="addNewStoreTaxEntity"
                    id="addNewStoreTaxEntity"
                    name="taxEntityId"
                    value={field.value ? field.value : ""}
                    onChange={(e, child: any) => {
                      handleSelectChange(e, child);
                      field.onChange(e);
                    }}
                    className={style.selectInput}
                    data-testid="add-new-store-tax-entity"
                    displayEmpty
                    error={!!fieldState.error}
                  >
                    <MenuItem value="" disabled>
                      {AddNewStoreConstants.PLACEHOLDER.TAX_ENTITY}
                    </MenuItem>
                    {taxEntity?.map((option: SelectOption) => {
                      return (
                        <MenuItem value={option.Id} key={option.Id}>
                          {option.Description}
                        </MenuItem>
                      );
                    })}
                  </Select>
                  {fieldState.error && (
                    <FormHelperText className={style.errorHelperText}>
                      {fieldState.error ? fieldState.error.message : ""}
                    </FormHelperText>
                  )}
                </>
              )}
            />
          </div>
        </div>

        <div className={style.formRowContainer}>
          <div className={style.formFieldContainer}>
            <InputLabel
              className={style.inputLabel}
              htmlFor="addNewStoreStatus"
            >
              Store Status*
            </InputLabel>
            <Controller
              name="storeStatusId"
              control={control}
              render={({ field, fieldState }) => (
                <>
                  <Select
                    required
                    labelId="addNewStoreStatus"
                    id="addNewStoreStatus"
                    name="storeStatusId"
                    value={field.value ? field.value : ""}
                    onChange={(e, child: any) => {
                      handleSelectChange(e, child);
                      field.onChange(e);
                    }}
                    disabled
                    className={style.selectInput}
                    data-testid="add-new-store-status"
                    displayEmpty
                    error={!!fieldState.error}
                  >
                    <MenuItem value="" disabled>
                      {AddNewStoreConstants.PLACEHOLDER.STORE_STATUS}
                    </MenuItem>
                    {storeStatus?.map((option: SelectOption) => {
                      return (
                        <MenuItem value={option.Id} key={option.Id}>
                          {option.Description}
                        </MenuItem>
                      );
                    })}
                  </Select>
                </>
              )}
            />
          </div>
          <div className={style.formFieldContainer}>
            <InputLabel
              className={style.inputLabel}
              htmlFor="addNewStoreExamTaxEntity"
            >
              Exam Tax Entity
            </InputLabel>
            <Controller
              name="examTaxEntityId"
              control={control}
              render={({ field, fieldState }) => (
                <>
                  <Select
                    labelId="addNewStoreExamTaxEntity"
                    id="addNewStoreExamTaxEntity"
                    name="examTaxEntityId"
                    className={style.selectInput}
                    value={field.value ? field.value : ""}
                    onChange={(e, child: any) => {
                      handleSelectChange(e, child);
                      field.onChange(e);
                    }}
                    data-testid="add-new-store-exam-tax-entity"
                    displayEmpty
                    error={!!fieldState.error}
                  >
                    <MenuItem value="" disabled>
                      {AddNewStoreConstants.PLACEHOLDER.EXAM_TAX_ENTITY}
                    </MenuItem>
                    {examTaxEntity?.map((option: SelectOption) => {
                      return (
                        <MenuItem value={option.Id} key={option.Id}>
                          {option.Description}
                        </MenuItem>
                      );
                    })}
                  </Select>
                </>
              )}
            />
          </div>
        </div>

        <div className={style.formRowContainer}>
          <div className={style.formFieldContainer}>
            <MultiSelect
              data-testid="company-type-test-id"
              label={
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="associatedStore"
                >
                  {isAssociateStoreRequired
                    ? "Associated Store*"
                    : "Associated Store"}
                </InputLabel>
              }
              changeHandler={handleChangeMultiselectDropDown}
              list={associateStoreSelectOptions}
              keyName={"associatedStore"}
              value={associatedStoreData}
              onChange={setAssociatedText}
              loading={loading}
              placeHolderText={
                AddNewStoreConstants.PLACEHOLDER.ASSOCIATED_STORE
              }
              err={
                isAssociateStoreRequired
                  ? {
                      error: Boolean(
                        formState.errors.associatedStoreId?.message
                      ),
                      errorMessage: Boolean(
                        formState.errors.associatedStoreId?.message
                      )
                        ? (formState.errors.associatedStoreId
                            ?.message as string)
                        : "",
                    }
                  : {}
              }
            />
          </div>
          <div className={style.formFieldContainer}>
            <InputLabel className={style.inputLabel} htmlFor="addNewStoreType">
              Store Type*
            </InputLabel>
            <Controller
              name="storeTypeId"
              control={control}
              render={({ field, fieldState }) => (
                <>
                  <Select
                    required
                    labelId="addNewStoreType"
                    id="addNewStoreType"
                    name="storeTypeId"
                    className={style.selectInput}
                    data-testid="add-new-store-type"
                    value={field.value ? field.value : ""}
                    onChange={(e, child: any) => {
                      handleSelectChange(e, child);
                      field.onChange(e);
                    }}
                    displayEmpty
                    error={!!fieldState.error}
                  >
                    <MenuItem value="" disabled>
                      {AddNewStoreConstants.PLACEHOLDER.STORE_TYPE}
                    </MenuItem>
                    {storeType?.map((option: SelectOption) => {
                      return (
                        <MenuItem value={option.Id} key={option.Id}>
                          {option.Description}
                        </MenuItem>
                      );
                    })}
                  </Select>
                  {fieldState.error && (
                    <FormHelperText className={style.errorHelperText}>
                      {fieldState.error ? fieldState.error.message : ""}
                    </FormHelperText>
                  )}
                </>
              )}
            />
          </div>
        </div>

        <div className={style.formRowContainer}>
          <div className={style.formFieldContainer}>
            <InputLabel
              className={style.inputLabel}
              htmlFor="addNewStoreDistrict"
            >
              Store District
            </InputLabel>
            <Controller
              name="storeDistrictId"
              control={control}
              render={({ field, fieldState }) => (
                <>
                  <Select
                    labelId="addNewStoreDistrict"
                    id="addNewStoreDistrict"
                    name="storeDistrictId"
                    className={style.selectInput}
                    value={field.value ? field.value : ""}
                    onChange={(e, child: any) => {
                      handleSelectChange(e, child);
                      field.onChange(e);
                    }}
                    data-testid="add-new-store-district"
                    displayEmpty
                    error={!!fieldState.error}
                  >
                    <MenuItem value="" disabled>
                      {AddNewStoreConstants.PLACEHOLDER.STORE_DISTRICT}
                    </MenuItem>
                    {storeDistrict?.map((option: SelectOption) => {
                      return (
                        <MenuItem value={option.Id} key={option.Id}>
                          {option.Description}
                        </MenuItem>
                      );
                    })}
                  </Select>
                  {fieldState.error && (
                    <FormHelperText className={style.errorHelperText}>
                      {fieldState.error ? fieldState.error.message : ""}
                    </FormHelperText>
                  )}
                </>
              )}
            />
          </div>
          <div className={style.formFieldContainer}>
            <InputLabel
              className={style.inputLabel}
              htmlFor="addNewStoreScannedFolder"
            >
              Scanned Folder
            </InputLabel>
            <Controller
              name="scannedFolder"
              control={control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  margin="normal"
                  fullWidth
                  id="addNewStoreScannedFolder"
                  placeholder={AddNewStoreConstants.PLACEHOLDER.SCANNED_FOLDER}
                  type="text"
                  className={style.textInput}
                  data-testid="add-new-store-scanned-folder"
                  error={!!fieldState.error} // Check if there's an error for this field
                  helperText={fieldState.error ? fieldState.error.message : ""}
                />
              )}
            />
          </div>
        </div>

        <div className={style.formRowContainer}>
          <div className={style.formFieldContainer}>
            <MultiSelect
              data-testid="store-test-id"
              label={
                <InputLabel className={style.inputLabel} htmlFor="collector">
                  Collector
                </InputLabel>
              }
              changeHandler={handleChangeMultiselectDropDown}
              list={collectorSelectOptions}
              keyName={"collector"}
              value={collectorData}
              onChange={setCollectorText}
              loading={loading}
              placeHolderText={
                AddNewStoreConstants.PLACEHOLDER.ASSOCIATED_STORE
              }
            />
          </div>
          <div className={style.formFieldContainer}>
            <InputLabel
              className={style.inputLabel}
              htmlFor="addNewStoreNoOfLanes"
            >
              {isNoOfStoreRequired ? "No of Lanes*" : "No of Lanes"}
            </InputLabel>
            <Controller
              name="numberOfStoreExamRooms"
              control={control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  margin="normal"
                  fullWidth
                  required={isNoOfStoreRequired}
                  id="addNewStoreNoOfLanes"
                  placeholder={AddNewStoreConstants.PLACEHOLDER.NO_OF_LANE}
                  type="text"
                  className={style.textInput}
                  data-testid="add-new-store-no-of-lanes"
                  error={!!fieldState.error} // Check if there's an error for this field
                  helperText={fieldState.error ? fieldState.error.message : ""}
                  disabled={isAssociateStoreRequired}
                />
              )}
            />
          </div>
        </div>

        <div className={style.formRowContainer}>
          <div className={style.formFieldContainer}>
            <InputLabel className={style.inputLabel} htmlFor="addNewStoreIP">
              Store IP Setting
            </InputLabel>
            <Controller
              name="storeIpAddressMappings"
              control={control}
              render={({ field, fieldState }) => (
                <Autocomplete
                  className={style.multipleSelectInput}
                  multiple
                  id="addNewStoreIP"
                  freeSolo
                  clearIcon={false}
                  options={storeIpSetting}
                  data-testid="add-new-store-ip"
                  value={field.value.map((data: any) => data?.IpAddress)} // change the any type
                  renderTags={(value, props) =>
                    value.map((option, index) => {
                      return (
                        <span key={index}>
                          <Chip label={option} {...props({ index })} />
                        </span>
                      );
                    })
                  }
                  onChange={(event, value, reason, details) => {
                    // field.onChange(value);
                    handleMultipleIpAddressChange(
                      value as string[], //check what is the value
                      reason,
                      details
                    );
                  }}
                  renderInput={(params) => {
                    return (
                      <TextField
                        {...params}
                        placeholder={
                          AddNewStoreConstants.PLACEHOLDER.STORE_IP_SETTING
                        }
                        error={!!fieldState.error} // Check if there's an error for this field
                        helperText={
                          fieldState.error ? fieldState.error.message : ""
                        }
                      />
                    );
                  }}
                />
              )}
            />
          </div>
          <div className={style.formFieldContainer}>
            <InputLabel
              className={style.inputLabel}
              htmlFor="addNewStoreSpokenLanguage"
            >
              Spoken Language
            </InputLabel>
            <Controller
              name="storeLanguageMappings"
              control={control}
              render={({ field }) => (
                <Autocomplete
                  className={style.multipleSelectInput}
                  multiple
                  id="addNewStoreSpokenLanguage"
                  options={storeLanguage}
                  disableCloseOnSelect
                  getOptionLabel={(option) => option.Description}
                  data-testid="add-new-store-spoken-language"
                  value={storeLanguage.filter((item: SelectOption) => {
                    const storeLanguageMappings = getValues(
                      "storeLanguageMappings"
                    );
                    return storeLanguageMappings.includes(item.Id);
                  })}
                  renderOption={(props, option, { selected }) => (
                    <li {...props}>
                      <Checkbox style={{ marginRight: 8 }} checked={selected} />
                      <span className={style.multiselectListItem}>
                        {option.Description}
                      </span>
                    </li>
                  )}
                  onChange={(event, value) => {
                    handleMultipleSelectChange(
                      "storeLanguageMappings",
                      value as SelectOption[]
                    );
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder={
                        AddNewStoreConstants.PLACEHOLDER.SPOKEN_LANGUAGE
                      }
                    />
                  )}
                />
              )}
            />
          </div>
        </div>

        <div className={style.formRowContainer}>
          <div className={style.formFieldContainer}>
            <InputLabel
              className={style.inputLabel}
              htmlFor="addNewStoreReplenishmentCustomerNumber"
            >
              Replenishment Customer Number
            </InputLabel>
            <Controller
              name="replenishmentCustomerNumber"
              control={control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  margin="normal"
                  required
                  fullWidth
                  id="addNewStoreReplenishmentCustomerNumber"
                  placeholder={
                    AddNewStoreConstants.PLACEHOLDER
                      .REPLENISHMENT_CUSTOMER_NUMBER
                  }
                  type="text"
                  className={style.textInput}
                  data-testid="add-new-store-replenishment-number"
                  error={!!fieldState.error} // Check if there's an error for this field
                  helperText={fieldState.error ? fieldState.error.message : ""}
                />
              )}
            />
          </div>
          <div className={style.formFieldContainer}>
            <InputLabel className={style.inputLabel} htmlFor="addNewOrderType">
              Order Type
            </InputLabel>
            <Controller
              name="storeOrderTypeMappings"
              control={control}
              render={({ field, fieldState }) => (
                <Autocomplete
                  className={style.multipleSelectInput}
                  multiple
                  id="addNewStoreOrderType"
                  options={orderType}
                  disableCloseOnSelect
                  getOptionLabel={(option) => option.Description}
                  data-testid="add-new-store-order-type"
                  value={orderType.filter((item: SelectOption) => {
                    const storeOrderTypeMappings = getValues(
                      "storeOrderTypeMappings"
                    );
                    return storeOrderTypeMappings.includes(item.Id);
                  })}
                  renderOption={(props, option, { selected }) => (
                    <li {...props}>
                      <Checkbox style={{ marginRight: 8 }} checked={selected} />
                      <span className={style.multiselectListItem}>
                        {option.Description}
                      </span>
                    </li>
                  )}
                  onChange={(event, value) => {
                    handleMultipleSelectChange(
                      "storeOrderTypeMappings",
                      value as SelectOption[]
                    );
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder={AddNewStoreConstants.PLACEHOLDER.ORDER_TYPE}
                    />
                  )}
                />
              )}
            />
          </div>
        </div>

        <div className={style.formRowContainer}>
          <div className={`${style.formFieldContainer} ${style.checkBox}`}>
            <Controller
              name="isProximityStoreSupport"
              control={control}
              render={({ field }) => (
                <FormControlLabel
                  className={style.checkBoxLabel}
                  label={
                    <span className={style.checkBoxLabelText}>
                      Is Proximity Store Support
                    </span>
                  }
                  labelPlacement="start"
                  control={
                    <Checkbox
                      name="isProximityStoreSupport"
                      checked={field.value}
                      value={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                      className={style.checkBox}
                      data-testid="is-proximity-store-support"
                    />
                  }
                />
              )}
            />
          </div>
          <div className={style.formFieldContainer}>
            <MultiSelect
              data-testid="store-test-id"
              label={
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="proximityStore"
                >
                  Proximity Stores
                </InputLabel>
              }
              changeHandler={handleChangeMultiselectDropDown}
              list={proximityStoreSelectOptions}
              keyName={"store"}
              value={proximityStoreData}
              onChange={setRolesText}
              loading={loading}
              placeHolderText={
                AddNewStoreConstants.PLACEHOLDER.ASSOCIATED_STORE
              }
            />
          </div>
        </div>
        <div className={style.formRowContainer}>
          <div className={`${style.formFieldContainer} ${style.checkBox}`}>
            <Controller
              name="isBuyOnlinePickupOrderEnabled"
              control={control}
              render={({ field }) => (
                <FormControlLabel
                  className={style.checkBoxLabel}
                  label={
                    <span className={style.checkBoxLabelText}>
                      Is Buy Online Pickup Order Enable
                    </span>
                  }
                  labelPlacement="start"
                  control={
                    <Checkbox
                      name="isBuyOnlinePickupOrderEnabled"
                      checked={field.value}
                      value={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                      className={style.checkBox}
                      data-testid="is-buy-online-pickup-enable"
                    />
                  }
                />
              )}
            />
          </div>
          <div className={style.formFieldContainer}>
            <InputLabel className={style.inputLabel} htmlFor="addIsExcluded">
              Is Excluded
            </InputLabel>
            <Controller
              name="excludeStoreAndBrandPageMappings"
              control={control}
              render={({ field }) => (
                <Autocomplete
                  className={style.multipleSelectInput}
                  multiple
                  id="addIsExcluded"
                  options={storeBrand}
                  disableCloseOnSelect
                  getOptionLabel={(option) => option.Description}
                  data-testid="add-new-store-order-type"
                  value={storeBrand.filter((item: SelectOption) => {
                    const excludeStoreAndBrandPageMappings = getValues(
                      "excludeStoreAndBrandPageMappings"
                    );
                    return excludeStoreAndBrandPageMappings.includes(item.Id);
                  })}
                  renderOption={(props, option, { selected }) => (
                    <li {...props}>
                      <Checkbox style={{ marginRight: 8 }} checked={selected} />
                      <span className={style.multiselectListItem}>
                        {option.Description}
                      </span>
                    </li>
                  )}
                  onChange={(event, value) => {
                    handleMultipleSelectChange(
                      "excludeStoreAndBrandPageMappings",
                      value as SelectOption[]
                    );
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder={
                        AddNewStoreConstants.PLACEHOLDER.IS_EXCLUDED_BRAND
                      }
                    />
                  )}
                />
              )}
            />
          </div>
        </div>
        <div className={style.formRowContainer}>
          <div className={`${style.formFieldContainer} ${style.checkBox}`}>
            <Controller
              name="isPatientCommunicationDisabled"
              control={control}
              render={({ field }) => (
                <FormControlLabel
                  className={style.checkBoxLabel}
                  label={
                    <span className={style.checkBoxLabelText}>
                      Disable Patient Communication
                    </span>
                  }
                  labelPlacement="start"
                  control={
                    <Checkbox
                      name="isPatientCommunicationDisabled"
                      checked={field.value}
                      value={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                      className={style.checkBox}
                      data-testid="disable-patient-communication"
                    />
                  }
                />
              )}
            />
          </div>
          <div className={`${style.formFieldContainer} ${style.checkBox}`}>
            <Controller
              name="IsDryEyeExamEnabled"
              control={control}
              render={({ field }) => (
                <FormControlLabel
                  className={style.checkBoxLabel}
                  label={
                    <span className={style.checkBoxLabelText}>
                      Dry Eye Screening
                    </span>
                  }
                  labelPlacement="start"
                  control={
                    <Checkbox
                      name="IsDryEyeExamEnabled"
                      checked={field.value}
                      value={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                      className={style.checkBox}
                      data-testid="dry-eye-screening-enabled"
                    />
                  }
                />
              )}
            />
          </div>
        </div>
        <Box className={style.TerminalContainer}>
          <Typography
            className={style.TerminalHeading}
            variant="h6"
            component="h3"
          >
            Terminal
          </Typography>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <Controller
                name="isTerminalIntegrated"
                control={control}
                render={({ field }) => (
                  <FormControlLabel
                    className={style.checkBoxLabel}
                    label={
                      <span className={style.checkBoxLabelText}>
                        Is Terminal Integrated
                      </span>
                    }
                    labelPlacement="start"
                    control={
                      <Checkbox
                        name="isTerminalIntegrated"
                        checked={field.value}
                        value={field.value}
                        onChange={(e) => {
                          field.onChange(e.target.checked);
                          if (!e.target.checked) {
                            clearErrors("cloverMerchantId");
                            clearErrors("careCreditMerchantId");
                            clearErrors("teleCheckMerchantId");
                          }
                        }}
                        className={style.checkBox}
                        data-testid="is-terminal-integrated"
                      />
                    }
                  />
                )}
              />
            </div>
            <div className={style.formFieldContainer}>
              <Controller
                name="isSurchargeApplicable"
                control={control}
                render={({ field }) => (
                  <FormControlLabel
                    className={style.checkBoxLabel}
                    label={
                      <span className={style.checkBoxLabelText}>
                        Is Surcharge Applicable
                      </span>
                    }
                    labelPlacement="start"
                    control={
                      <Checkbox
                        name="isSurchargeApplicable"
                        checked={field.value}
                        value={field.value}
                        onChange={(e) => field.onChange(e.target.checked)}
                        className={style.checkBox}
                        data-testid="is-surcharge-applicable"
                      />
                    }
                  />
                )}
              />
            </div>
          </div>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewStoreCloverMerchantId"
              >
                Clover Merchant Id
                {isTerminalIntegrated ? "*" : ""}
              </InputLabel>
              <Controller
                name="cloverMerchantId"
                control={control}
                render={({ field, fieldState }) => (
                  <TextField
                    {...field}
                    margin="normal"
                    fullWidth
                    id="addNewStoreCloverMerchantId"
                    placeholder={
                      AddNewStoreConstants.PLACEHOLDER.CLOVER_MERCHANT_ID
                    }
                    type="text"
                    className={style.textInput}
                    data-testid="add-new-store-clover-merchant-id"
                    error={!!fieldState.error} // Check if there's an error for this field
                    helperText={
                      fieldState.error ? fieldState.error.message : ""
                    }
                  />
                )}
              />
            </div>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewStoreCareCreditMerchantId"
              >
                CareCredit Merchant Id
                {isTerminalIntegrated ? "*" : ""}
              </InputLabel>
              <Controller
                name="careCreditMerchantId"
                control={control}
                render={({ field, fieldState }) => (
                  <TextField
                    {...field}
                    margin="normal"
                    fullWidth
                    id="addNewStoreCareCreditMerchantId"
                    placeholder={
                      AddNewStoreConstants.PLACEHOLDER.CARE_CREDIT_MERCHANT_ID
                    }
                    type="text"
                    className={style.textInput}
                    data-testid="add-new-store-care-credit-merchant-id"
                    error={!!fieldState.error} // Check if there's an error for this field
                    helperText={
                      fieldState.error ? fieldState.error.message : ""
                    }
                  />
                )}
              />
            </div>
          </div>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewStoreTeleCheckMerchantId"
              >
                TeleCheck Merchant Id
                {isTerminalIntegrated ? "*" : ""}
              </InputLabel>
              <Controller
                name="teleCheckMerchantId"
                control={control}
                render={({ field, fieldState }) => (
                  <TextField
                    {...field}
                    margin="normal"
                    fullWidth
                    id="addNewStoreTeleCheckMerchantId"
                    placeholder={
                      AddNewStoreConstants.PLACEHOLDER.TELE_CHECK_MERCHANT_ID
                    }
                    type="text"
                    className={style.textInput}
                    data-testid="add-new-store-tele-check-merchant-id"
                    error={!!fieldState.error} // Check if there's an error for this field
                    helperText={
                      fieldState.error ? fieldState.error.message : ""
                    }
                  />
                )}
              />
            </div>
            <div className={`${style.formFieldContainer} ${style.checkBox}`}>
              <Controller
                name="CanUseD365companyCodeForExport"
                control={control}
                render={({ field }) => (
                  <FormControlLabel
                    className={style.checkBoxLabel}
                    label={
                      <span className={style.checkBoxLabelText}>
                        Can use D365 company code for export
                      </span>
                    }
                    labelPlacement="start"
                    control={
                      <Checkbox
                        name="CanUseD365companyCodeForExport"
                        checked={field.value}
                        value={field.value}
                        onChange={(e) => field.onChange(e.target.checked)}
                        className={style.checkBox}
                        data-testid="can-use-d365-company-code-for-export"
                      />
                    }
                  />
                )}
              />
            </div>
          </div>
        </Box>
        <Box className={style.VirtualOpticianContainer}>
          <Typography
            className={style.TerminalHeading}
            variant="h6"
            component="h3"
          >
            Virtual Optician
          </Typography>
          <div className={style.formFieldContainer}>
            <div className={style.checkBox}>
              <div className={style.checkBoxHeading}>
                <span></span>
                <span>Camera</span>
                <span>Approval</span>
              </div>

              <FormControlLabel
                className={style.checkBoxLabel}
                label={
                  <span className={style.checkBoxLabelText}>Measurement</span>
                }
                labelPlacement="start"
                control={
                  <>
                    <Controller
                      name="isVomeasurementCamEnabled"
                      control={control}
                      render={({ field }) => (
                        <Checkbox
                          name="isVomeasurementCamEnabled"
                          checked={field.value}
                          value={field.value}
                          onChange={(e) => field.onChange(e.target.checked)}
                          className={style.checkBox}
                          data-testid="is-vom-measurement-cam-enable"
                        />
                      )}
                    />
                    <Controller
                      name="isVomeasurementApprovalEnabled"
                      control={control}
                      render={({ field }) => (
                        <Checkbox
                          name="isVomeasurementApprovalEnabled"
                          checked={field.value}
                          value={field.value}
                          onChange={(e) => field.onChange(e.target.checked)}
                          className={style.checkBox}
                          data-testid="is-vom-measurement-approval-enable"
                        />
                      )}
                    />
                  </>
                }
              />
            </div>
          </div>

          <div className={style.formFieldContainer}>
            <div className={style.checkBox}>
              <FormControlLabel
                className={style.checkBoxLabel}
                label={
                  <span className={style.checkBoxLabelText}>Dispense</span>
                }
                labelPlacement="start"
                control={
                  <>
                    <Controller
                      name="isVodispenseCamEnabled"
                      control={control}
                      render={({ field }) => (
                        <Checkbox
                          name="isVodispenseCamEnabled"
                          checked={field.value}
                          value={field.value}
                          onChange={(e) => field.onChange(e.target.checked)}
                          className={style.checkBox}
                          data-testid="is-vom-dispense-cam-enable"
                        />
                      )}
                    />
                    <Controller
                      name="isVodispenseApprovalEnabled"
                      control={control}
                      render={({ field }) => (
                        <Checkbox
                          name="isVodispenseApprovalEnabled"
                          checked={field.value}
                          value={field.value}
                          onChange={(e) => field.onChange(e.target.checked)}
                          className={style.checkBox}
                          data-testid="is-vom-dispense-approval-enable"
                        />
                      )}
                    />
                  </>
                }
              />
            </div>
          </div>
        </Box>
        {isStoreEditMode ? (
          <Button
            className={`rightAlignedActionBtn ${style.updateButton}`}
            data-testid="add-new-store-modal-open-button"
            onClick={() => handleUpdateStore()}
            type="button"
          >
            UPDATE
          </Button>
        ) : null}
      </Box>
    </Box>
  );
};

export default AddNewStoreForm;
