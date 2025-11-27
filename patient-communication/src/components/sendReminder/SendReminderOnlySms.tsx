import React from "react";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import { SelectChangeEvent } from "@mui/material";
import Dropdown from "../common/dropdown/Dropdown";
import InputBox from "../common/input/InputBox";
import {
  REMINDER_SIGN,
  ONLY_POSITIVE_REMINDER,
} from "@/constants/addOrderForm.constants";
import {
  ListDataProps,
  SmsReminderProps,
  TotalReminder,
} from "@/types/patientCommunication.types";
import styles from "./SendReminder.module.scss";
import SmsReminder from "../smsReminder/SmsReminder";
import DeleteIcon from "@root/assets/Images/icons/delete.svg";
import Image from "next/image";

function SendReminderOnlySms(props: {
  data: TotalReminder[];
  handleDropDownChange: (index: number, value: string) => void;
  handleInputChange: (index: number, value: string) => void;
  increaseReminderCount: () => void;
  smsData: SmsReminderProps[];
  smsVariables: ListDataProps[];
  setSmsData: React.Dispatch<React.SetStateAction<SmsReminderProps[]>>;
  removeReminderRecord: (index: number) => void;
  hasPartial: boolean;
  noNegativeReminder?: boolean;
}) {
  let hasOneOption = props.data.length === 1;

  return (
    <Grid container>
      {props.data.map((item, idx) => (
        <Grid key={idx} className={styles.mt10} container direction={"column"}>
          <Grid spacing={1} container direction={"row"}>
            <Grid item>
              <Dropdown
                list={
                  props.noNegativeReminder
                    ? ONLY_POSITIVE_REMINDER
                    : REMINDER_SIGN
                }
                showLabel={true}
                handleChange={(e: SelectChangeEvent<string>) => {
                  props.handleDropDownChange(idx, e.target.value);
                }}
                label={"Sign"}
                value={item.sign}
                width="60px"
                firstItem="Hours"
                error=""
              />
            </Grid>
            <Grid item>
              <InputBox
                id={"Minutes"}
                labelName="Minutes"
                placeHolderName={""}
                value={item.mins}
                type="number"
                required={true}
                disabled={false}
                handler={(e: React.ChangeEvent<HTMLInputElement>) => {
                  props.handleInputChange(idx, e.target.value);
                }}
              />
            </Grid>
            <Grid item>
              <Grid container direction={"column"}>
                <Grid item>
                  <Button
                    onClick={props.increaseReminderCount}
                    className={styles.addMore}
                  >
                    +
                  </Button>
                </Grid>
                {!hasOneOption && (
                  <Grid item>
                    <Button
                      onClick={() => props.removeReminderRecord(idx)}
                      className={styles.addMore}
                    >
                      <Image
                        src={DeleteIcon}
                        alt="delete"
                        width={15}
                        height={18}
                        className={styles.deleteIcon}
                      />
                    </Button>
                  </Grid>
                )}
              </Grid>
            </Grid>

            <Grid item xs={7}>
              <SmsReminder
                index={idx}
                hasPartial={props.hasPartial}
                smsVariables={props.smsVariables}
                data={props.smsData}
                setSmsData={props.setSmsData}
              />
            </Grid>
          </Grid>
        </Grid>
      ))}
    </Grid>
  );
}

export default SendReminderOnlySms;
