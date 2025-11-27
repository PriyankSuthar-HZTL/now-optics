import React from "react";
import styles from "./SendSms.module.scss";
import { Box, Typography } from "@mui/material";
import Header from "../common/header/Header";
import BasicTextArea from "../common/textarea/BasicTextArea";
import MultiSelect from "../common/multiselect/MultiSelect";
import {
  ListDataProps,
  SendSmsMyAccountProps,
} from "@/types/patientCommunication.types";
import { isEmpty } from "@/utils/myAccountValidation";

function SendSmsMyAccount(props: SendSmsMyAccountProps) {
  const { myAccountSendSms, setMyAccountSendSms, smsVariables, showDivider } =
    props;
  const handleChangeMultiselectDropDown = (
    newValue: ListDataProps[],
    keyName: string
  ) => {
    setMyAccountSendSms((prev) => ({
      ...prev,
      [keyName]: newValue,
    }));
  };
  const handleChangeTextArea = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      target: { value },
    } = e;
    const errorMsg = isEmpty(value, "SMS Content");

    setMyAccountSendSms((prev) => ({
      ...prev,
      smsContent: {
        value,
        error: errorMsg,
      },
    }));
  };

  return (
    <Box data-testid="send-sms-my-account" sx={{ my: 2 }}>
      <Header title={"SMS"} showBorder={false} />
      <Box sx={{ my: 2 }} className={styles.root}>
        <BasicTextArea
          id="smsContent"
          labelName="SMS Content"
          placeHolderName="Hello <<1>>, Please access your account here <<2>>."
          value={myAccountSendSms["smsContent"].value}
          handler={(e: React.ChangeEvent<HTMLInputElement>) => {
            handleChangeTextArea(e);
          }}
          type="text"
          row={3}
          style={{ height: "90px" }}
          required={true}
          error={myAccountSendSms["smsContent"].error}
        />

        <MultiSelect
          label={"SMS Variables"}
          list={smsVariables}
          value={myAccountSendSms["smsVariables"]}
          keyName="smsVariables"
          changeHandler={handleChangeMultiselectDropDown}
        />
      </Box>
      <Box className={styles.textContainer}>
        <Typography className={styles.subtitle}>
          Note: Please select SMS variables in the order they should appear in
          the SMS Content. Use this format &lt;&lt;Sequence Number&gt;&gt; in
          SMS Content to place the variable.
        </Typography>
      </Box>
      {showDivider && (
        <Box data-testid="divider" sx={{ my: 4 }}>
          <div className={styles.line}></div>
        </Box>
      )}
    </Box>
  );
}

export default SendSmsMyAccount;
