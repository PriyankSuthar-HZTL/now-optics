import React, { useState } from "react";
import styles from "./PatientPaymentMethod.module.scss";
import {
  FormControlLabel,
  Radio,
  TextField,
  FormControl,
  Select,
  InputLabel,
  MenuItem,
} from "@mui/material";
import {
  cardDetailsType,
  patientPaymentMethodProps,
} from "@/types/Checkout.types";
import {
  PATIENT_PAYMENT_METHOD_TYPE,
  monthOptions,
} from "@/constants/checkout.constants";
import { SelectChangeEvent } from "@mui/material";

const PatientPaymentMethod = ({
  setPatientPaymentMethod,
  patientPaymentMethod,
}: patientPaymentMethodProps) => {
  const [selectedMonth, setSelectedMonth] = useState<string>("");
  const [cardDetails, setCardDetails] = useState<cardDetailsType>({
    number: "",
    expirationMonth: "",
    expirationYear: "",
    cvv: "",
  });

  const createYearOptionsArray = () => {
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth() + 1;
    const endYear = currentYear + 15;
    const yearOptions = [];

    for (let year = currentYear; year <= endYear; year++) {
      if (year === currentYear && Number(selectedMonth) <= currentMonth) {
        continue;
      }
      yearOptions.push(year.toString());
    }

    return yearOptions;
  };

  const handleCardDataUpdate = (
    e:
      | React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      | SelectChangeEvent<string | null>
  ) => {
    const { name, value } = e.target;
    if (
      (name === "number" && value && value?.length > 16) ||
      (name === "cvv" && value && value?.length > 3)
    ) {
      return;
    }
    setCardDetails(previousDetail => ({
      ...previousDetail,
      [name]: value,
    }));
  };

  return (
    <>
      <div className={styles.cardMethodContiner}>
        <div className={styles.topContainer}>
          <FormControlLabel
            control={
              <Radio
                color="default"
                checked={
                  patientPaymentMethod === PATIENT_PAYMENT_METHOD_TYPE.CARD
                }
                onChange={() =>
                  setPatientPaymentMethod(PATIENT_PAYMENT_METHOD_TYPE.CARD)
                }
              />
            }
            label="Credit/Debit Card"
          />
        </div>
        {patientPaymentMethod === PATIENT_PAYMENT_METHOD_TYPE.CARD && (
          <>
            <div className={styles.cardDetailsContainer}>
              <TextField
                className={styles.creditText}
                placeholder="4111 1111 1111 1111"
                type="number"
                value={cardDetails.number}
                name="number"
                onChange={e => handleCardDataUpdate(e)}
              />
              <div className={styles.detailsContainer}>
                <FormControl fullWidth className={styles.overrideDataSelect}>
                  <InputLabel id="demo-simple-select-label">Month</InputLabel>
                  <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    value={selectedMonth}
                    label="Month"
                    onChange={e => {
                      setSelectedMonth(e.target.value);
                      handleCardDataUpdate(e);
                    }}
                    name="expirationMonth"
                  >
                    {monthOptions.map(month => {
                      return (
                        <MenuItem value={month} key={month}>
                          {month}
                        </MenuItem>
                      );
                    })}
                  </Select>
                </FormControl>
                <FormControl fullWidth className={styles.overrideDataSelect}>
                  <InputLabel id="demo-simple-select-label">Year</InputLabel>
                  <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    value={cardDetails.expirationYear}
                    onChange={e => handleCardDataUpdate(e)}
                    label="Year"
                    name="expirationYear"
                  >
                    {createYearOptionsArray().map(year => {
                      return (
                        <MenuItem value={year} key={year}>
                          {year}
                        </MenuItem>
                      );
                    })}
                  </Select>
                </FormControl>
                <TextField
                  className={styles.creditText}
                  placeholder="CVV"
                  type="number"
                  name="cvv"
                  value={cardDetails.cvv}
                  onChange={e => handleCardDataUpdate(e)}
                />
              </div>
            </div>
          </>
        )}
      </div>

      <div className={styles.cardMethodContiner}>
        <FormControlLabel
          className={styles.paypalContainer}
          control={
            <Radio
              color="default"
              checked={
                patientPaymentMethod === PATIENT_PAYMENT_METHOD_TYPE.PAYPAL
              }
              onChange={() =>
                setPatientPaymentMethod(PATIENT_PAYMENT_METHOD_TYPE.PAYPAL)
              }
            />
          }
          label="Paypal"
        />
      </div>
    </>
  );
};

export default PatientPaymentMethod;
