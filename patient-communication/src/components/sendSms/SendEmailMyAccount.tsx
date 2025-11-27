import { Grid, Box } from "@mui/material";
import React from "react";
import InputBox from "../common/input/InputBox";
import Header from "../common/header/Header";
import styles from "./SendSms.module.scss";
import {
  MyAccountDataDTO,
  RxRenewalDataDTO,
  SchedulingModalDataDTO,
  SendEmailMyAccountProps,
  StantonAccessDataDTO,
} from "@/types/patientCommunication.types";
import { isValidEmail } from "@/utils/myAccountValidation";
import { filterChange } from "@/utils/helpers";
import { errorMessage } from "@/constants/messages.constants";
import { EasyReorderDataDTO } from "@/types/easyReorder.types";

function SendEmailMyAccount(props: SendEmailMyAccountProps) {
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    title: string
  ) => {
    const {
      target: { value },
    } = e;
    const error = isValidEmail(value);
    const updatedBrand = filterChange(title, props.brands, value, error);
    if (props.setMyAccount) {
      props.setMyAccount((prev: MyAccountDataDTO) => ({
        ...prev,
        brand: updatedBrand,
      }));
    }
    if (props.setScheduling) {
      props.setScheduling((prev: SchedulingModalDataDTO) => ({
        ...prev,
        brand: updatedBrand,
      }));
    }
    if (props.setRxRenewal) {
      props.setRxRenewal((prev: RxRenewalDataDTO) => ({
        ...prev,
        brand: updatedBrand,
      }));
    }
    if (props.setStantonAccess){
      props.setStantonAccess((prev: StantonAccessDataDTO) => ({
        ...prev,
        brand: updatedBrand,
      }));
    }
    if(props.setEasyReorder){
      props.setEasyReorder((prev: EasyReorderDataDTO) => ({
        ...prev,
        brand: updatedBrand,
      }));
    }
  };

  return (
    <Box data-testid="send-sms-my-account">
      <Box sx={{ mt: 2 }}>
        <Header title="Email" showBorder={false} />
      </Box>
      {props.brands.length === 0 && (
        <Box data-testid="error-brand">
          <p className="errorMessage">{errorMessage.BRAND_ERROR_MESSAGE}</p>
        </Box>
      )}
      <Grid container>
        {props.brands.map((brand, idx) => (
          <Grid key={idx} sx={{ mb: 1 }} container spacing={2}>
            <Grid item sm={2.5}>
              <InputBox
                id={`disabled-${idx}`}
                labelName="Brand"
                placeHolderName=""
                value={brand.Description}
                type="text"
                required={false}
                disabled={true}
              />
            </Grid>
            <Grid item sm={9.3}>
              <InputBox
                id={`emailId-${idx}`}
                labelName="Email Template ID"
                placeHolderName="Email Template Id"
                value={brand.value || ""}
                handler={(e: React.ChangeEvent<HTMLInputElement>) => {
                  handleChange(e, brand.Description);
                }}
                type="text"
                required={true}
                error={brand.error}
              />
            </Grid>
          </Grid>
        ))}
      </Grid>
      {props?.showDivider && (
        <Box data-testid="divider" sx={{ my: 2 }}>
          <div className={styles.line}></div>
        </Box>
      )}
    </Box>
  );
}

export default SendEmailMyAccount;
