import {
  AlertColor,
  Box,
  Button,
  FormControl,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { DropdownDTO, UpdateCityDTO } from "@/types/masterSetup.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { FC, useEffect, useState } from "react";
import style from "./EditCityModal.module.scss";
import {
  getCityDetailsByCityId,
  getCountyDropdownFromStateId,
  getStatesDropdownFromCountryId,
  updateCity,
} from "@/service/city.service";
import { GetALLCountriesDropdown } from "@/service/masterSetup.service";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
  },
}));

interface EditCityModalProps {
  selectedCityId: number;
  handleCloseModal: () => void;
}

const EditCityModal: FC<EditCityModalProps> = ({
  selectedCityId,
  handleCloseModal,
}) => {
  const [cityName, setCityName] = useState("");
  const [countryList, setCountryList] = useState<DropdownDTO[]>([]);
  const [selectedCountryId, setSelectedCountryId] = useState("-1");
  const [stateList, setStateList] = useState<DropdownDTO[]>([]);
  const [selectedStateId, setSelectedStateId] = useState("-1");
  const [countyList, setCountyList] = useState<DropdownDTO[]>([]);
  const [selectedCountyId, setSelectedCountyId] = useState("-1");

  const { showSnackBar } = useSnackBar();

  const resetCounty = () => {
    setCountyList([]);
    setSelectedCountyId("");
  };

  const resetState = () => {
    setStateList([]);
    setSelectedStateId("");
    resetCounty();
  };

  const resetCountry = () => {
    setCountryList([]);
    setSelectedCountryId("");
    resetState();
  };

  const getCountriesDropdown = () => {
    GetALLCountriesDropdown()
      .then((res) => {
        setCountryList(res.data.Result);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const getStatesDropdown = (countryId: string) => {
    getStatesDropdownFromCountryId(countryId)
      .then((res) => {
        if (!res?.data?.Result || res?.data?.Result.length === 0)
          showSnackBar(
            "No State found",
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        setStateList(res.data.Result);
      })
      .catch((error) => {
        const errorMessage =
          error?.response?.data?.Error?.Description ?? "An error occured";
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const getCountyDropdown = (stateId: string) => {
    getCountyDropdownFromStateId(stateId)
      .then((res) => {
        if (!res?.data?.Result || res?.data?.Result.length === 0)
          showSnackBar(
            "No County found",
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        setCountyList(res.data.Result);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  useEffect(() => {
    getCityDetailsByCityId(selectedCityId).then((data: any) => {
      const cityName = data?.data?.Result?.Name;
      const countryId = data?.data?.Result?.CountryId;
      const stateId = data?.data?.Result?.StateId;
      const countyId = data?.data?.Result?.CountyId;
      getCountriesDropdown();
      getStatesDropdown(countryId);
      getCountyDropdown(stateId);
      setCityName(cityName);
      setSelectedCountryId(countryId);
      setSelectedStateId(stateId);
      setSelectedCountyId(countyId);
    });
  }, []);

  const handleCountryChange = (e: SelectChangeEvent<string>) => {
    if (!e.target.value) resetCountry();
    else {
      getStatesDropdown(e.target.value);
      resetCounty();
    }
    setSelectedCountryId(e.target.value);
  };

  const handleStateChange = (e: SelectChangeEvent<string>) => {
    if (!e.target.value) resetState();
    else getCountyDropdown(e.target.value);
    setSelectedStateId(e.target.value);
  };

  const handleUpdateCity = () => {
    if (!cityName)
      return showSnackBar(
        "Please enter city name",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    if (!selectedCountryId)
      return showSnackBar(
        "Please select country",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    if (!selectedStateId)
      return showSnackBar(
        "Please select state",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    if (!selectedCountyId)
      return showSnackBar(
        "Please select county",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );

    const data: UpdateCityDTO = {
      id: selectedCityId.toString(),
      name: cityName,
      countyId: parseInt(selectedCountyId),
    };
    updateCity(data)
      .then((data) => {
        showSnackBar(
          "City Updated Successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        handleCloseModal();
      })
      .catch((err: any) => {
        const errorMessage = err?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  return (
    <Box className={style.countyModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          Edit City
        </Typography>
        <Button onClick={handleCloseModal}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box className={style.formGroup}>
        <label className={style.inputLabel}>Edit City Name *</label>
        <CustomTextField
          margin="none"
          placeholder="New City Name"
          fullWidth
          value={cityName}
          onChange={(e) => setCityName(e.target.value)}
          className={style.textInput}
        />
        <Box className={style.selectBox}>
          <label className={style.inputLabel}>Select Country</label>
          <FormControl className={style.selectSection}>
            <Select value={selectedCountryId} onChange={handleCountryChange}>
              <MenuItem className={style.selectOption} value={""}>
                Select Country
              </MenuItem>
              {countryList.map((country) => (
                <MenuItem
                  key={country.Id}
                  value={country.Id}
                  className={style.selectOption}
                >
                  {country.Description}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Box className={style.selectBox}>
          <label className={style.inputLabel}>Select State *</label>
          <FormControl className={style.selectSection}>
            <Select value={selectedStateId} onChange={handleStateChange}>
              <MenuItem className={style.selectOption} value={""}>
                Select State
              </MenuItem>
              {stateList.map((state) => (
                <MenuItem
                  key={state.Id}
                  value={state.Id}
                  className={style.selectOption}
                >
                  {state.Description}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Box className={style.selectBox}>
          <label className={style.inputLabel}>Select County *</label>
          <FormControl className={style.selectSection}>
            <Select
              value={selectedCountyId}
              onChange={(e) => setSelectedCountyId(e.target.value)}
            >
              <MenuItem className={style.selectOption} value={""}>
                Select County
              </MenuItem>
              {countyList.map((county) => (
                <MenuItem
                  key={county.Id}
                  value={county.Id}
                  className={style.selectOption}
                >
                  {county.Description}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Box>

      <Button
        onClick={handleUpdateCity}
        fullWidth
        variant="contained"
        className={`rightAlignedActionBtn ${style.addBtn}`}
      >
        Update City
      </Button>
    </Box>
  );
};

export default EditCityModal;
