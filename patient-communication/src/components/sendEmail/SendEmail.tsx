import React from "react";
import { Box, Grid } from "@mui/material";
import Header from "../common/header/Header";
import InputBox from "../common/input/InputBox";
import { SendEmailOrderDTO } from "@/types/patientCommunication.types";
import { isValidEmail } from "@/utils/myAccountValidation";
import { filterChange, filterChangePartial } from "@/utils/helpers";
import styles from "./SendEmail.module.scss";
import { errorMessage } from "@/constants/messages.constants";

function SendEmail(props: SendEmailOrderDTO) {
  const handleChangeTextField = (
    e: React.ChangeEvent<HTMLInputElement>,
    title: string
  ) => {
    const {
      target: { value },
    } = e;
    const error = isValidEmail(value);
    const updatedBrand = filterChange(title, props.brands, value, error);
    props.setOrderData((prev) => ({
      ...prev,
      brand: updatedBrand,
    }));
  };

  const handleChangeTextFieldPartial = (
    e: React.ChangeEvent<HTMLInputElement>,
    title: string
  ) => {
    const {
      target: { value },
    } = e;
    const error = isValidEmail(value);
    const updatedBrand = filterChangePartial(title, props.brands, value, error);
    props.setOrderData((prev) => ({
      ...prev,
      brand: updatedBrand,
    }));
  };

  return (
    <Box data-testid="send-email-my-account" sx={{ mt:2 }}>
      <Header title="Email" showBorder={false} />
      {props.brands.length === 0 && (
        <Box data-testid="error-brand">
          <p className="errorMessage">{errorMessage.BRAND_ERROR_MESSAGE}</p>
        </Box>
      )}
      <Box sx={{ mt: 1 }}>
        {props.brands.map((brand, idx) => (
          <Grid key={idx} container spacing={2} className={styles.marginBottom}>
            <Grid item sm={3}>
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

            <Grid item sm={4.5}>
              <InputBox
                id={`emailId-${brand.Description}`}
                labelName="Email Template ID"
                placeHolderName="Email Template Id"
                value={brand.value || ""}
                handler={(e: React.ChangeEvent<HTMLInputElement>) => {
                  handleChangeTextField(e, brand.Description);
                }}
                type="text"
                required={true}
                error={brand.error}
              />
            </Grid>

            <Grid item sm={4.5}>
              <InputBox
                id={`emailTemplateId-${brand.Description}`}
                labelName="Email Template Id (Partial)"
                placeHolderName="Email Template Id (Partial)"
                value={brand.templateValue || ""}
                handler={(e: React.ChangeEvent<HTMLInputElement>) => {
                  handleChangeTextFieldPartial(e, brand.Description);
                }}
                type="text"
                required={false}
                error={brand.templateError}
              />
            </Grid>
          </Grid>
        ))}
      </Box>
      {props?.showDivider && (
        <Box data-testid="divider" sx={{ my: 3 }}>
          <div className={styles.line}></div>
        </Box>
      )}
    </Box>
  );
}

export default SendEmail;
