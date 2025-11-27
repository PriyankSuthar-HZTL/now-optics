import TimezoneDropdown from "@/components/common/timezoneDropdown/TimezoneDropdown";
import { MASTER_SETUP_ERROR_MESSAGE } from "@/constants/master-setup.constant";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { getCountyDropdownFromStateId } from "@/service/city.service";
import {
  AddNewZip,
  GetALLCountriesDropdown,
  GetCities,
  updateZip,
} from "@/service/masterSetup.service";
import {
  AddNewZipDTO,
  AddNewZipModalDTO,
  DropdownDTO,
  SelectOption,
  UpdateZipDTO,
  ZipAddAndEditFromDataDTO,
} from "@/types/masterSetup.types";
import {
  AlertColor,
  Box,
  Button,
  FormHelperText,
  InputLabel,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  SNACKBAR_COLOR_TYPE,
  isZipcodeValidRegex,
} from "@root/host/src/constants/common.constants";
import { GetCountryDropdown } from "@root/host/src/service/common.service";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import Dropdown from "../../../common/dropdown/Dropdown";
import style from "./AddZipModal.module.scss";
import { ZipCodeMask } from "@/components/common/ZipCodeMask/ZipCodeMask";

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
  },
}));

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddNewZipModal = ({
  handleCloseModal,
  formData,
  editMode,
  postalTypesList,
  timezoneTypesList,
}: AddNewZipModalDTO) => {
  const handleClose = () => handleCloseModal(false);

  const [selectedPostalTypeData, setSelectedPostalTypeData] =
    useState<DropdownDTO>();
  const [selectedPostalType, setSelectedPostalType] = useState<string>(
    formData?.postalType ? formData?.postalType : ""
  );
  const [selectedTimezoneTypeData, setSelectedTimezoneTypeData] =
    useState<DropdownDTO>();
  const [selectedTimezoneType, setSelectedTimezoneType] = useState<string>(
    formData?.timezone ? formData?.timezone : ""
  );
  const [selectedCountry, setSelectedCountry] = useState<string>(
    formData?.CountryName ? formData?.CountryName : ""
  );
  const [selectedState, setSelectedState] = useState<string>(
    formData?.StateName ? formData?.StateName : ""
  );
  const [selectedCounty, setSelectedCounty] = useState<string>(
    formData?.CountyName ? formData?.CountyName : ""
  );
  const [selectedCityData, setSelectedCityData] = useState<DropdownDTO>();
  const [selectedCity, setSelectedCity] = useState<string>(
    formData?.CityName ? formData?.CityName : ""
  );

  const [countryList, setCountryList] = useState<SelectOption[]>([]);
  const [stateList, setStateList] = useState<SelectOption[]>([]);
  const [countyList, setCountyList] = useState<SelectOption[]>([]);
  const [cityList, setCityList] = useState<SelectOption[]>([]);
  const [maskedPostalCode, setMaskedPostalCode] = useState<string>(
    formData?.PostalCode ? formData?.PostalCode : ""
  );

  const { showSnackBar } = useSnackBar();

  const {
    handleSubmit,
    control,
    formState: { errors },
    reset,
    resetField,
    getValues,
  } = useForm({
    defaultValues: {
      id: formData?.Id,
      postalCode: formData?.PostalCode,
      postalTypeId: formData?.PostalTypeId,
      timezoneId: formData?.TimezoneId,
      cityId: formData?.CityId,
      country: selectedCountry,
      state: formData?.StateName,
      county: formData?.CountyName,
      city: formData?.CityName,
    },
  });

  const onSubmit = (data: ZipAddAndEditFromDataDTO) => {
    const { id, cityId, postalCode, postalTypeId, timezoneId } = data;

    if (editMode) {
      const apiRequest = {
        id,
        cityId: selectedCityData ? selectedCityData.Id : cityId,
        postalCode: postalCode.trim(),
        postalTypeId: selectedPostalTypeData
          ? selectedPostalTypeData.Id
          : postalTypeId,
        timezoneId: selectedTimezoneTypeData
          ? selectedTimezoneTypeData.Id
          : timezoneId,
      };
      updateZipDetails(apiRequest);
    } else if (
      selectedCityData &&
      selectedPostalTypeData &&
      selectedTimezoneTypeData
    ) {
      const apiRequest = {
        CityId: selectedCityData.Id,
        PostalCode: postalCode.trim(),
        PostalTypeId: selectedPostalTypeData.Id,
        TimezoneId: selectedTimezoneTypeData.Id,
      };
      createNewZip(apiRequest);
    }
  };

  const updateZipDetails = async (data: UpdateZipDTO) => {
    try {
      const response = await updateZip(data);
      showSnackBar(
        response?.data?.SuccessMessage,
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );
      handleCloseModal(true);
    } catch (error: any) {
      showSnackBar(
        error?.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const createNewZip = async (data: AddNewZipDTO) => {
    try {
      const response = await AddNewZip(data);
      showSnackBar(
        response?.data?.SuccessMessage,
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );
      handleCloseModal(true);
    } catch (error: any) {
      showSnackBar(
        error?.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const getCountries = async () => {
    try {
      const response = await GetALLCountriesDropdown();
      const countries: SelectOption[] = response.data.Result;
      setCountryList(countries);
      return countries;
    } catch (error: any) {
      showSnackBar(
        error?.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const getStatesByCountryCode = async (countryCode: string) => {
    try {
      const response = await GetCountryDropdown(countryCode);
      const states: SelectOption[] = response.data.Result;
      setStateList(states);
      return states;
    } catch (error: any) {
      showSnackBar(
        error?.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const getCountyByStateId = async (stateId: number) => {
    try {
      const response = await getCountyDropdownFromStateId(stateId.toString());
      const countiesList: SelectOption[] = response.data.Result;
      setCountyList(countiesList);
      return countiesList;
    } catch (error: any) {
      showSnackBar(
        error?.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const getCityByCountyId = async (countyId: number) => {
    try {
      const response = await GetCities(countyId);
      const citiesList: SelectOption[] = response.data.Result;
      setCityList(citiesList);
    } catch (error: any) {
      showSnackBar(
        error?.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const getAllDropdown = async () => {
    const countiesList = await getCountries();
    const countryCode = countiesList?.find(
      (item) => item.Description === formData?.CountryName
    )?.Code;
    if (countryCode) {
      const stateList = await getStatesByCountryCode(countryCode);
      const stateId = stateList?.find(
        (item) => item.Description === formData?.StateName
      )?.Id;
      if (stateId) {
        const countyList = await getCountyByStateId(stateId);
        const countyId = countyList?.find(
          (item) => item.Description === formData?.CountyName
        )?.Id;
        if (countyId) {
          getCityByCountyId(countyId);
        }
      }
    }
  };

  useEffect(() => {
    if (!editMode) {
      setStateList([]);
      setSelectedState("");
      setCountyList([]);
      setSelectedCounty("");
      setCityList([]);
      setSelectedCity("");
      if (
        (selectedState && selectedCountry) ||
        (selectedCounty && selectedCountry) ||
        (selectedCity && selectedCountry)
      ) {
        resetField("state", { keepError: true });
        resetField("county", { keepError: true });
        resetField("city", { keepError: true });
      }
    }
  }, [countryList, selectedCountry]);

  useEffect(() => {
    if (!editMode) {
      setCountyList([]);
      setSelectedCounty("");
      setCityList([]);
      setSelectedCity("");
      if (
        (selectedCounty && selectedCountry) ||
        (selectedCity && selectedCountry)
      ) {
        resetField("county", { keepError: true });
        resetField("city", { keepError: true });
      }
    }
  }, [stateList, selectedState]);

  useEffect(() => {
    if (!editMode) {
      setCityList([]);
      setSelectedCity("");
      if (selectedCity && selectedCountry) {
        resetField("city", { keepError: true });
      }
    }
  }, [countyList, selectedCounty]);

  useEffect(() => {
    if (editMode) getAllDropdown();
    getCountries();
  }, []);

  const validatePostalCode = (zipcode: string) => {
    if (!isZipcodeValidRegex.test(zipcode)) {
      return MASTER_SETUP_ERROR_MESSAGE.INVALID_ZIP_CODE;
    }
    return true;
  };

  return (
    <Box className={style.zipModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {editMode ? "Edit Zip Code" : "Add Zip Code"}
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
        <Box className={style.formGroup}>
          <div>
            <Controller
              name="postalCode"
              control={control}
              rules={{
                required: MASTER_SETUP_ERROR_MESSAGE.ZIP_CODE,
                validate: validatePostalCode,
              }}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="addAndEditZip"
                  >
                    Postal Code *
                  </InputLabel>
                  <CustomTextField
                    {...field}
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="addAndEditZip"
                    placeholder="Enter Postal Code"
                    error={!!fieldState?.error}
                    className={style.textInput}
                    value={maskedPostalCode}
                    onChange={(e) => {
                      setMaskedPostalCode(e.target.value);
                      const unMaskedValue = e.target.value.replace(/-/g, "");
                      field.onChange({
                        ...e,
                        target: { ...e.target, value: unMaskedValue },
                      });
                    }}
                    InputProps={{
                      inputComponent: ZipCodeMask as any,
                    }}
                  />
                  {errors.postalCode && (
                    <FormHelperText error>
                      {errors?.postalCode?.message as string}
                    </FormHelperText>
                  )}
                </div>
              )}
            />
            <Controller
              name="postalTypeId"
              control={control}
              rules={{ required: MASTER_SETUP_ERROR_MESSAGE.POSTAL_TYPE }}
              render={({ field, fieldState }) => (
                <div>
                  <Dropdown
                    label="Postal Type"
                    value={selectedPostalType}
                    list={postalTypesList}
                    showLabel={true}
                    error={!!fieldState?.error}
                    selectedData={(data) => {
                      setSelectedPostalTypeData(data);
                    }}
                    handleChange={(event: any) => {
                      setSelectedPostalType(event.target.value);
                      field.onChange(event);
                    }}
                    width="100%"
                  />
                  {errors.postalTypeId && (
                    <FormHelperText error>
                      {errors.postalTypeId.message as string}
                    </FormHelperText>
                  )}
                </div>
              )}
            />
            <Controller
              name="timezoneId"
              control={control}
              rules={{ required: MASTER_SETUP_ERROR_MESSAGE.TIMEZONE }}
              render={({ field, fieldState }) => (
                <div>
                  <TimezoneDropdown
                    label="Timezone"
                    value={selectedTimezoneType}
                    list={timezoneTypesList}
                    showLabel={true}
                    error={!!fieldState?.error}
                    selectedData={(data) => {
                      setSelectedTimezoneTypeData(data);
                    }}
                    handleChange={(event: any) => {
                      setSelectedTimezoneType(event.target.value);
                      field.onChange(event);
                    }}
                    width="100%"
                  />
                  {errors.timezoneId && (
                    <FormHelperText error>
                      {errors.timezoneId.message as string}
                    </FormHelperText>
                  )}
                </div>
              )}
            />
            <Controller
              name="country"
              control={control}
              rules={{ required: MASTER_SETUP_ERROR_MESSAGE.COUNTRY }}
              render={({ field, fieldState }) => (
                <div>
                  <Dropdown
                    label="Country"
                    value={selectedCountry}
                    list={countryList}
                    showLabel={true}
                    error={!!fieldState?.error}
                    selectedData={(data) => {
                      getStatesByCountryCode(data.Code);
                      if (editMode) {
                        setStateList([]);
                        setSelectedState("");
                        setCountyList([]);
                        setSelectedCounty("");
                        setCityList([]);
                        setSelectedCity("");
                        reset(
                          {
                            id: getValues("id"),
                            postalCode: getValues("postalCode"),
                            postalTypeId: getValues("postalTypeId"),
                            timezoneId: getValues("timezoneId"),
                            cityId: getValues("cityId"),
                            country: data.Description,
                            state: "",
                            county: "",
                            city: "",
                          },
                          { keepErrors: true }
                        );
                      }
                    }}
                    handleChange={(event: any) => {
                      setSelectedCountry(event.target.value);
                      field.onChange(event);
                    }}
                    width="100%"
                  />
                  {errors.country && (
                    <FormHelperText error>
                      {errors.country.message as string}
                    </FormHelperText>
                  )}
                </div>
              )}
            />
            <Controller
              name="state"
              control={control}
              rules={{ required: MASTER_SETUP_ERROR_MESSAGE.STATE }}
              render={({ field, fieldState }) => (
                <div>
                  <Dropdown
                    label="State"
                    value={selectedState}
                    list={stateList}
                    showLabel={true}
                    error={!!fieldState?.error}
                    selectedData={(data) => {
                      getCountyByStateId(data.Id);
                      if (editMode) {
                        setCountyList([]);
                        setSelectedCounty("");
                        setCityList([]);
                        setSelectedCity("");
                        if (selectedState) {
                          reset({
                            id: getValues("id"),
                            postalCode: getValues("postalCode"),
                            postalTypeId: getValues("postalTypeId"),
                            timezoneId: getValues("timezoneId"),
                            cityId: getValues("cityId"),
                            country: getValues("country"),
                            state: data.Description,
                            county: "",
                            city: "",
                          });
                        }
                      }
                    }}
                    handleChange={(event: any) => {
                      setSelectedState(event.target.value);
                      field.onChange(event);
                    }}
                    width="100%"
                  />
                  {errors.state && (
                    <FormHelperText error>
                      {errors.state.message as string}
                    </FormHelperText>
                  )}
                </div>
              )}
            />
            <Controller
              name="county"
              control={control}
              rules={{ required: MASTER_SETUP_ERROR_MESSAGE.COUNTY }}
              render={({ field, fieldState }) => (
                <div>
                  <Dropdown
                    label="County"
                    value={selectedCounty}
                    list={countyList}
                    showLabel={true}
                    error={!!fieldState?.error}
                    selectedData={(data) => {
                      getCityByCountyId(data.Id);
                      if (editMode) {
                        setCityList([]);
                        setSelectedCity("");
                        if (selectedCounty && selectedState) {
                          reset(
                            {
                              id: getValues("id"),
                              postalCode: getValues("postalCode"),
                              postalTypeId: getValues("postalTypeId"),
                              timezoneId: getValues("timezoneId"),
                              cityId: getValues("cityId"),
                              country: getValues("country"),
                              state: getValues("state"),
                              county: data.Description,
                              city: "",
                            },
                            { keepErrors: true }
                          );
                        }
                      }
                    }}
                    handleChange={(event: any) => {
                      setSelectedCounty(event.target.value);
                      field.onChange(event);
                    }}
                    width="100%"
                  />
                  {errors.county && (
                    <FormHelperText error>
                      {errors.county.message as string}
                    </FormHelperText>
                  )}
                </div>
              )}
            />
            <Controller
              name="city"
              control={control}
              rules={{ required: MASTER_SETUP_ERROR_MESSAGE.CITY }}
              render={({ field, fieldState }) => (
                <div>
                  <Dropdown
                    label="City"
                    value={selectedCity}
                    list={cityList}
                    showLabel={true}
                    error={!!fieldState?.error}
                    selectedData={(data) => {
                      setSelectedCityData(data);
                    }}
                    handleChange={(event: any) => {
                      setSelectedCity(event.target.value);
                      field.onChange(event);
                    }}
                    width="100%"
                  />
                  {errors.city && (
                    <FormHelperText error>
                      {errors.city.message as string}
                    </FormHelperText>
                  )}
                </div>
              )}
            />
          </div>
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.addBtn}`}
        >
          {editMode ? "Update" : "Add"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddNewZipModal;
