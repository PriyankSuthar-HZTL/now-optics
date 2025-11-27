import React from "react";
import Header from "../common/header/Header";
import { Box, Grid, Typography } from "@mui/material";
import styles from "./SendSms.module.scss";
import BasicTextArea from "../common/textarea/BasicTextArea";
import {
  ListDataProps,
  SendSmsOrderDTO,
} from "@/types/patientCommunication.types";
import MultiSelect from "../common/multiselect/MultiSelect";
import { isEmpty } from "@/utils/myAccountValidation";

function SendSms(props: SendSmsOrderDTO) {
  const { sendSmsData, setSendSmsData, list, showDivider } = props;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    keyName: string
  ) => {
    const {
      target: { value },
    } = e;

    const errorMsg = isEmpty(value, "SMS Content");

    setSendSmsData((prev) => ({
      ...prev,
      [keyName]: {
        value,
        error: errorMsg,
      },
    }));
  };

  const handleChangeMultiselectDropDown = (
    newValue: ListDataProps[],
    keyName: string
  ) => {
    setSendSmsData((prev) => ({
      ...prev,
      [keyName]: newValue,
    }));
  };

  return (
    <Box sx={{ my: 2 }}>
      <Header title={"SMS"} showBorder={false} />
      <Box className={styles.root}>
        <Box>
          <Grid container direction={"column"}>
            <Grid item sx={{ mt: 1 }}>
              <BasicTextArea
                id="smsContent"
                labelName="SMS Content"
                placeHolderName="Hello <<1>>, Please access your account here <<2>>."
                value={sendSmsData.smsContent.value}
                handler={(e: React.ChangeEvent<HTMLInputElement>) => {
                  handleChange(e, "smsContent");
                }}
                type="text"
                row={3}
                style={{ height: "90px" }}
                required={true}
                error={sendSmsData["smsContent"].error}
              />
            </Grid>
            <Grid item sx={{ mt: 2 }}>
              <BasicTextArea
                id="smsContentTwo"
                labelName="SMS Content (Partial)"
                placeHolderName="Hello <<1>>, Please access your account here <<2>>."
                value={sendSmsData.smsContentTwo.value}
                handler={(e: React.ChangeEvent<HTMLInputElement>) => {
                  handleChange(e, "smsContentTwo");
                }}
                type="text"
                row={6}
                style={{ height: "147px" }}
                required={true}
                error={sendSmsData["smsContentTwo"].error}
              />
            </Grid>
          </Grid>
        </Box>
        <Box>
          <Grid container direction={"column"}>
            <Grid item sx={{ mt: 1 }}>
              <MultiSelect
                label={"SMS Variable"}
                changeHandler={handleChangeMultiselectDropDown}
                list={list}
                keyName={"smsVariable"}
                value={sendSmsData.smsVariable}
              />
            </Grid>
            <Grid item sx={{ mt: 10 }}>
              <MultiSelect
                label={"SMS Variable"}
                changeHandler={handleChangeMultiselectDropDown}
                list={list}
                keyName={"smsVariableTwo"}
                value={sendSmsData.smsVariableTwo}
              />
            </Grid>
          </Grid>
        </Box>
      </Box>
      <Box className={styles.textContainer}>
        <Typography className={styles.subtitle}>
          Note: Please select SMS variables in order they should appear in the
          messages and use this format &lt;&lt;Sequence Number&gt;&gt; in place
          of variable.
        </Typography>
      </Box>
      {showDivider && (
        <Box data-testid="divider" sx={{ my: 3 }}>
          <div className={styles.line}></div>
        </Box>
      )}
    </Box>
  );
}

export default SendSms;
