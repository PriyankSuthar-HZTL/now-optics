import { Grid } from "@mui/material";
import React from "react";
import BasicTextArea from "../common/textarea/BasicTextArea";
import MultiSelect from "../common/multiselect/MultiSelect";
import {
  ListDataProps,
  SmsReminderProps,
} from "@/types/patientCommunication.types";
import style from "./SendReminder.module.scss";
import { isEmpty } from "@/utils/myAccountValidation";

interface SmsReminderComponentProps {
  index: number;
  hasPartial: boolean;
  smsVariables: ListDataProps[];
  data: SmsReminderProps[];
  setSmsData: React.Dispatch<React.SetStateAction<SmsReminderProps[]>>;
}

function SmsReminder(props: SmsReminderComponentProps) {
  const { index, hasPartial, smsVariables, data, setSmsData } = props;
  const handleChangeMultiselectDropDown = (
    newValue: ListDataProps[],
    keyName: "SmsContentVariables" | "PartialSmsContentVariables"
  ) => {
    const currentData = data.map((item, itemIndex) => {
      if (itemIndex === index) {
        item[keyName] = newValue;
      }
      return item;
    });
    setSmsData(currentData);
  };
  const handleChangeTextArea = (
    e: React.ChangeEvent<HTMLInputElement>,
    keyname: "SmsContent" | "SmsPartialContent"
  ) => {
    const {
      target: { value },
    } = e;
    const errorMsg = isEmpty(value, "SMS Content");
    const currentData = data.map((item, itemIndex) => {
      if (itemIndex === index) {
        item[keyname].value = value;
        item[keyname].error = errorMsg;
      }
      return item;
    });
    setSmsData(currentData);
  };
  const { value, error } = data[index]?.SmsContent;
  const { value: partialValue, error: partialError } =
    data[index]?.SmsPartialContent;

  const smsVariableValue = data[index]?.SmsContentVariables;
  const partialSmsVariableValue = data[index]?.PartialSmsContentVariables;

  return (
    <div>
      <Grid container direction={"row"}>
        <Grid container spacing={1}>
          <Grid item xs={6}>
            <BasicTextArea
              id="smsContent"
              labelName="SMS Content"
              placeHolderName="Hello <<1>>, Please access your account here <<2>>."
              value={value}
              handler={(e: React.ChangeEvent<HTMLInputElement>) => {
                handleChangeTextArea(e, "SmsContent");
              }}
              type="text"
              row={3}
              style={{ height: "90px" }}
              required={true}
              error={error}
            />
          </Grid>
          <Grid item xs={6}>
            <MultiSelect
              label={"SMS Variable"}
              changeHandler={handleChangeMultiselectDropDown}
              list={smsVariables}
              keyName={"SmsContentVariables"}
              value={smsVariableValue}
            />
          </Grid>
        </Grid>
        {hasPartial && (
          <Grid container className={style.mt10} spacing={1}>
            <Grid item xs={6}>
              <BasicTextArea
                id="smsContentTwo"
                labelName="SMS Content (Partial)"
                placeHolderName="Hello <<1>>, Please access your account here <<2>>."
                value={partialValue}
                handler={(e: React.ChangeEvent<HTMLInputElement>) => {
                  handleChangeTextArea(e, "SmsPartialContent");
                }}
                type="text"
                row={6}
                style={{ height: "147px" }}
                required={true}
                error={partialError}
              />
            </Grid>
            <Grid item xs={6}>
              <MultiSelect
                label={"SMS Variable"}
                changeHandler={handleChangeMultiselectDropDown}
                list={smsVariables}
                keyName={"PartialSmsContentVariables"}
                value={partialSmsVariableValue}
              />
            </Grid>
          </Grid>
        )}
      </Grid>
    </div>
  );
}

export default SmsReminder;
