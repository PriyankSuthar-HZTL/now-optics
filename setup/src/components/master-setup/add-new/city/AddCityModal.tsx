import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { GetALLCountriesDropdown } from "@/service/masterSetup.service";
import {
  AddNewCityDTO,
  CityGridDTO,
  SelectOption,
  UpdateCityDTO,
  countyModalDTO,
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
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { GetCountryDropdown } from "@root/host/src/service/common.service";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import Dropdown from "../../../common/dropdown/Dropdown";
import style from "./AddCityModal.module.scss";
import { MASTER_SETUP_ERROR_MESSAGE } from "@/constants/master-setup.constant";
import {
  addNewCity,
  getCountyDropdownFromStateId,
  updateCity,
} from "@/service/city.service";

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
  },
}));

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddCityModal = (props: {
  handleCloseModal: (reload: boolean) => void;
  formData: CityGridDTO;
  editMode: boolean;
}) => {
  const [selectedCountry, setSelectedCountry] = useState<string>(
    props.formData?.Country ? props.formData.Country : ""
  );
  const [selectedState, setSelectedState] = useState<string>(
    props.formData?.State ? props.formData.State : ""
  );
  const [selectedCounty, setSelectedCounty] = useState<string>(
    props.formData?.County ? props.formData.County : ""
  );
  const [countryList, setCountryList] = useState<SelectOption[]>([]);
  const [stateList, setStateList] = useState<SelectOption[]>([]);
  const [countyList, setCountyList] = useState<SelectOption[]>([]);
  const [countyId, setCountyId] = useState<number>(0);
  const handleClose = () => props.handleCloseModal(false);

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
      name: props?.formData?.Name ? props.formData.Name : "",
      country: selectedCountry,
      state: selectedState,
      county: selectedCounty,
    },
  });

  const onSubmit = (data: countyModalDTO) => {
    if (props.editMode) {
      const payload: UpdateCityDTO = {
        id: props?.formData?.Id.toString(),
        name: data.name.trim(),
        countyId: +countyId,
      };
      updateCityDetails(payload);
    } else {
      const payload: AddNewCityDTO = {
        name: data.name.trim(),
        countyId: +countyId,
      };
      createNewCity(payload);
    }
  };

  const updateCityDetails = (data: UpdateCityDTO) => {
    updateCity(data)
      .then((response) => {
        showSnackBar(
          response?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        props.handleCloseModal(true);
      })
      .catch((error) => {
        const errorMessage = error?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const createNewCity = (data: AddNewCityDTO) => {
    addNewCity(data)
      .then((response) => {
        showSnackBar(
          response?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        props.handleCloseModal(true);
      })
      .catch((error) => {
        const errorMessage = error?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const getCountries = () => {
    GetALLCountriesDropdown()
      .then((resp) => {
        const countries: SelectOption[] = resp.data.Result;
        setCountryList(countries);
      })
      .catch((error) => {
        const message = error.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const getStates = (countyCode: string) => {
    GetCountryDropdown(countyCode)
      .then((resp) => {
        const states: SelectOption[] = resp.data.Result;
        setStateList(states);
      })
      .catch((error) => {
        const message = error.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const getCounties = (stateId: string) => {
    getCountyDropdownFromStateId(stateId)
      .then((resp) => {
        const counties: SelectOption[] = resp.data.Result;
        setCountyList(counties);
      })
      .catch((error) => {
        const message = error.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  useEffect(() => {
    if (!props?.editMode) {
      setStateList([]);
      setSelectedState("");
      setCountyList([]);
      setSelectedCounty("");
      if (
        (selectedState && selectedCountry) ||
        (selectedCounty && selectedCountry)
      ) {
        resetField("state", { keepError: true });
        resetField("county", { keepError: true });
      }
    }
    if (selectedCountry) {
      for (const item of countryList) {
        if (item.Description === selectedCountry) {
          item.Code;
          getStates(item.Code);
        }
      }
    }
  }, [countryList, selectedCountry]);

  useEffect(() => {
    if (!props?.editMode) {
      setCountyList([]);
      setSelectedCounty("");
      if (selectedCounty && selectedCountry) {
        resetField("county", { keepError: true });
      }
    }
    if (selectedState) {
      for (const item of stateList) {
        if (item.Description === selectedState) {
          item.Code;
          getCounties(item.Id.toString());
        }
      }
    }
  }, [stateList, selectedState]);

  useEffect(() => {
    getCountries();
    setCountyId(props.formData?.CountyId);
  }, []);

  const validateName = (name: string) => {
    if (!name.trim()) {
      return MASTER_SETUP_ERROR_MESSAGE.INVALID_COUNTY_NAME;
    } else if (name.trim().length > 150) {
      return MASTER_SETUP_ERROR_MESSAGE.INVALID_CITY_NAME;
    }
    return true;
  };

  return (
    <Box className={style.cityModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props?.editMode ? "Edit City" : "Add City"}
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
              name="name"
              control={control}
              rules={{
                required: MASTER_SETUP_ERROR_MESSAGE.CITY_NAME,
                validate: validateName,
              }}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel className={style.inputLabel} htmlFor="addCity">
                    Name *
                  </InputLabel>
                  <CustomTextField
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="addCity"
                    placeholder="Enter Name"
                    error={!!fieldState?.error}
                    className={style.textInput}
                    {...field}
                  />
                  {errors.name && (
                    <FormHelperText error>
                      {errors?.name?.message as string}
                    </FormHelperText>
                  )}
                </div>
              )}
            />
            <Controller
              name="country"
              control={control}
              rules={{
                required: MASTER_SETUP_ERROR_MESSAGE.COUNTRY_NAME_SELECTOR,
              }}
              render={({ field, fieldState }) => (
                <div>
                  <Dropdown
                    label="Country"
                    value={selectedCountry}
                    list={countryList}
                    showLabel={true}
                    error={!!fieldState?.error}
                    selectedData={(data) => {
                      if (props?.editMode) {
                        setStateList([]);
                        setSelectedState("");
                        setCountyList([]);
                        setSelectedCounty("");
                        reset(
                          {
                            name: getValues("name"),
                            country: data.Description,
                            state: "",
                            county: "",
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
              rules={{ required: MASTER_SETUP_ERROR_MESSAGE.STATE_NAME }}
              render={({ field, fieldState }) => (
                <div>
                  <Dropdown
                    label="State"
                    value={selectedState}
                    list={stateList}
                    showLabel={true}
                    error={!!fieldState?.error}
                    selectedData={(data) => {
                      if (props?.editMode) {
                        setCountyList([]);
                        setSelectedCounty("");
                        if (selectedCounty) {
                          reset(
                            {
                              name: getValues("name"),
                              country: getValues("country"),
                              state: data.Description,
                              county: "",
                            },
                            { keepErrors: true }
                          );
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
                    selectedData={(data) => setCountyId(data.Id)}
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
          </div>
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.addBtn}`}
        >
          {props.editMode ? "Update" : "Add"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddCityModal;
