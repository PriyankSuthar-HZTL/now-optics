import { Box, Button, InputLabel, Typography } from "@mui/material";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import style from "./ClaimsTableSearchBox.module.scss";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useState } from "react";
import dayjs, { Dayjs } from "dayjs";
import { ClaimsTableSearchFormData } from "../../../types/claims.types";
import { claimsTableSearchBoxConstants } from "../../../constants/claims.constants";

const ClaimsTableSearchBox = (props: {
  setFromOrderDate: React.Dispatch<React.SetStateAction<Dayjs | null>>;
  setToOrderDate: React.Dispatch<React.SetStateAction<Dayjs | null>>;
}) => {
  const { setFromOrderDate, setToOrderDate } = props;
  const [formValues, setFormValues] = useState<ClaimsTableSearchFormData>({
    fromDate: {
      value: null,
      error: false,
      errorMessage: claimsTableSearchBoxConstants.ERROR.FROM_ORDER_DATE,
    },
    toDate: {
      value: null,
      error: false,
      errorMessage: claimsTableSearchBoxConstants.ERROR.TO_ORDER_DATE,
    },
  });

  const validateForm = () => {
    let newFormValues = { ...formValues };
    let isFormValid = true;

    if (!formValues.fromDate.value) {
      newFormValues.fromDate.error = true;
      isFormValid = false;
    }

    if (!formValues.toDate.value) {
      newFormValues.toDate.error = true;
      isFormValid = false;
    }

    setFormValues(newFormValues);
    return isFormValid;
  };

  const handleSearch = () => {
    if (validateForm()) {
      setFromOrderDate(formValues.fromDate.value);
      setToOrderDate(formValues.toDate.value);
    }
  };

  const handleSearchReset = () => {
    setFormValues({
      fromDate: {
        value: null,
        error: false,
        errorMessage: claimsTableSearchBoxConstants.ERROR.FROM_ORDER_DATE,
      },
      toDate: {
        value: null,
        error: false,
        errorMessage: claimsTableSearchBoxConstants.ERROR.TO_ORDER_DATE,
      },
    });
    setFromOrderDate(null);
    setToOrderDate(null);
  };

  return (
    <Box className={`cardSection ${style.searchBox}`}>
      <Typography
        component="h2"
        variant="h6"
        className={style.claimsSearchHeading}
      >
        Search Claims
      </Typography>
      <Box className={style.claimsSearchFormContainer}>
        <Box>
          <InputLabel className={style.inputLabel} htmlFor="fromDate">
            From Order Date
          </InputLabel>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DesktopDatePicker
              className={`${style.textInput} ${style.datePicker}`}
              value={formValues.fromDate.value}
              maxDate={
                formValues.toDate.value ? formValues.toDate.value : dayjs()
              }
              onChange={(newValue) =>
                setFormValues({
                  ...formValues,
                  fromDate: {
                    value: newValue,
                    error: false,
                    errorMessage: formValues.fromDate.errorMessage,
                  },
                })
              }
              slotProps={{
                textField: {
                  placeholder:
                    claimsTableSearchBoxConstants.PLACEHOLDER.FROM_ORDER_DATE,
                  inputProps: {
                    "data-testid": "from-order-date-input",
                  },
                  error: formValues.fromDate.error,
                  helperText:
                    formValues.fromDate.error &&
                    formValues.fromDate.errorMessage,
                },
              }}
            />
          </LocalizationProvider>
        </Box>
        <Box>
          <InputLabel className={style.inputLabel} htmlFor="toDate">
            To Order Date
          </InputLabel>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DesktopDatePicker
              className={`${style.textInput} ${style.datePicker}`}
              value={formValues.toDate.value}
              maxDate={dayjs()}
              minDate={formValues.fromDate.value}
              onChange={(newValue) =>
                setFormValues({
                  ...formValues,
                  toDate: {
                    value: newValue,
                    error: false,
                    errorMessage: formValues.toDate.errorMessage,
                  },
                })
              }
              slotProps={{
                textField: {
                  placeholder:
                    claimsTableSearchBoxConstants.PLACEHOLDER.TO_ORDER_DATE,
                  inputProps: {
                    "data-testid": "to-order-date-input",
                  },
                  error: formValues.toDate.error,
                  helperText:
                    formValues.toDate.error && formValues.toDate.errorMessage,
                },
              }}
            />
          </LocalizationProvider>
        </Box>
        <Box className={style.buttonContainer}>
          <Button
            className={style.searchButton}
            onClick={handleSearch}
            data-testid="search-button"
          >
            SEARCH
          </Button>
          <Button
            className={style.resetButton}
            onClick={handleSearchReset}
            data-testid="reset-button"
          >
            RESET
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default ClaimsTableSearchBox;
