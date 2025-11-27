import React, { useEffect } from "react";
import Header from "../common/header/Header";
import styles from "./SendReminder.module.scss";
import Dropdown from "../common/dropdown/Dropdown";
import {
  REMINDER_SIGN,
  ONLY_POSITIVE_REMINDER,
} from "@/constants/addOrderForm.constants";
import { Box, Button, Grid, SelectChangeEvent } from "@mui/material";
import InputBox from "../common/input/InputBox";
import { SendReminderSchedulingProps } from "@/types/patientCommunication.types";
import {
  mapSmsReminder,
  updateEmailValue,
  updateReminderTime,
  updateTemplateValue,
} from "@/utils/helpers";
import { isValidEmail } from "@/utils/myAccountValidation";
import { errorMessage } from "@/constants/messages.constants";
import DeleteIcon from "@root/assets/Images/icons/delete.svg";
import SmsReminder from "../smsReminder/SmsReminder";
import Image from "next/image";

function SendReminderScheduling(props: SendReminderSchedulingProps) {
  const {
    schedulingReminder,
    setSchedulinReminder,
    scheduling = true,
    showGridTemplate = true,
    smsData,
    smsVariables,
    setSmsData,
    showTheSmsReminder,
    hasPartial,
    noNegativeReminder,
  } = props;

  const handleChangeInput = (
    e: React.ChangeEvent<HTMLInputElement>,
    keyName: string,
    index: number,
    subIndex: number,
    isEmail = true
  ) => {
    const {
      target: { value },
    } = e;
    const error = isValidEmail(value);
    const updatedData = isEmail
      ? updateEmailValue(
          value,
          index,
          subIndex,
          keyName,
          error,
          schedulingReminder
        )
      : updateTemplateValue(
          value,
          index,
          subIndex,
          keyName,
          error,
          schedulingReminder
        );
    setSchedulinReminder(updatedData);
  };

  const handleClickOnAdd = () => {
    setSchedulinReminder((prevState) => {
      return [...prevState, prevState[0]];
    });
    setSmsData((prevState) => {
      return [
        ...prevState,
        {
          SmsContentVariables: [],
          PartialSmsContentVariables: [],
          SmsContent: {
            value: "",
            error: "",
          },
          SmsPartialContent: {
            value: "",
            error: "",
          },
        },
      ];
    });
  };

  const handleClickOnRemove = (index: number) => {
    setSchedulinReminder((prevState) => {
      return prevState.filter((_, idx) => idx !== index);
    });
    setSmsData((prevState) => {
      return prevState.filter((_, idx) => idx !== index);
    });
  };

  const handleChangeMinsField = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const {
      target: { value },
    } = e;
    if (
      e.target.value === "0" ||
      (e.target.value.length > 1 && e.target.value[0] === "0")
    ) {
      return;
    }

    setSchedulinReminder(
      updateReminderTime(value, "mins", index, schedulingReminder)
    );
  };

  const handleChangeTime = (
    e: SelectChangeEvent<string>,
    index: number,
    key: "sign" | "mins"
  ) => {
    const {
      target: { value },
    } = e;
    setSchedulinReminder(
      updateReminderTime(value, key, index, schedulingReminder)
    );
  };

  let hasOneOption = schedulingReminder.length === 1;

  useEffect(() => {
    let smsDataUpBy = schedulingReminder.length - smsData.length;
    if (smsDataUpBy > 0) {
      mapSmsReminder(setSmsData, smsDataUpBy);
    }
  }, []);

  return (
    <Box data-testid="send-reminder-scheduling">
      <Box sx={{ my: 1.5 }}>
        <Header title="Reminder" showBorder={false} />
      </Box>
      {schedulingReminder.length === 0 && (
        <Box data-testid="error-brand">
          <p className="errorMessage">{errorMessage.REMINDER_ERROR_MESSAGE}</p>
        </Box>
      )}
      <Grid container>
        {schedulingReminder.length > 0 &&
          schedulingReminder.map((itemObj, idx) => {
            return (
              <React.Fragment key={`schedulingReminder-${idx}`}>
                <Grid sx={{ mb: 2 }} item sm={5}>
                  <Grid container direction={"column"}>
                    <Grid spacing={1} container direction={"row"}>
                      <Grid item>
                        <Dropdown
                          list={
                            noNegativeReminder
                              ? ONLY_POSITIVE_REMINDER
                              : REMINDER_SIGN
                          }
                          showLabel={true}
                          handleChange={(e: SelectChangeEvent<string>) => {
                            handleChangeTime(e, idx, "sign");
                          }}
                          label={"Sign"}
                          value={itemObj.data[0].totalReminder.sign}
                          width="60px"
                          firstItem="Hours"
                          error=""
                        />
                      </Grid>
                      <Grid item>
                        {/* <Dropdown
                          list={MINUTES_IN_HOUR}
                          showLabel={true}
                          handleChange={(e: SelectChangeEvent<string>) => {
                            handleChangeTime(e, idx, "mins");
                          }}
                          label={"Minutes"}
                          value={itemObj.data[0].totalReminder.mins}
                          width="110px"
                          firstItem="Minutes"
                          error=""
                        /> */}
                        <InputBox
                          id={"Minutes"}
                          labelName="Minutes"
                          placeHolderName={""}
                          value={itemObj.data[0].totalReminder.mins}
                          type="number"
                          required={true}
                          disabled={false}
                          handler={(e: React.ChangeEvent<HTMLInputElement>) => {
                            handleChangeMinsField(e, idx);
                          }}
                        />
                      </Grid>
                      <Grid item>
                        <Grid container direction={"column"}>
                          <Grid item>
                            <Button
                              onClick={handleClickOnAdd}
                              className={styles.addMore}
                            >
                              +
                            </Button>
                          </Grid>
                          {!hasOneOption && (
                            <Grid item>
                              <Button
                                onClick={() => handleClickOnRemove(idx)}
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
                    </Grid>
                  </Grid>
                </Grid>
                {showGridTemplate && (
                  <Grid sx={{ mb: 2 }} item sm={7}>
                    {itemObj.data.map((scheduleObj, index) => (
                      <Grid key={`index-${index}`} container direction={"row"}>
                        <Grid item className={styles.brandInput}>
                          <InputBox
                            id={scheduleObj.brand}
                            labelName="Brand"
                            placeHolderName={scheduleObj.brand}
                            value={""}
                            type="text"
                            required={false}
                            disabled={true}
                          />
                        </Grid>
                        <Grid item className={styles.reminderTempContainer}>
                          <InputBox
                            id={scheduleObj.brand}
                            labelName="Reminder Template ID"
                            placeHolderName="Reminder Template ID"
                            value={scheduleObj.value.value}
                            type="text"
                            required={true}
                            disabled={false}
                            handler={(
                              e: React.ChangeEvent<HTMLInputElement>
                            ) => {
                              handleChangeInput(
                                e,
                                scheduleObj.brand,
                                idx,
                                index
                              );
                            }}
                            error={scheduleObj.value.error}
                          />
                        </Grid>
                        {scheduling && (
                          <Grid item className={styles.reminderTempContainer}>
                            <InputBox
                              id={scheduleObj.brand}
                              labelName="Partial Template ID"
                              placeHolderName="Partial Template ID"
                              value={scheduleObj.templateValue.value}
                              type="text"
                              required={false}
                              disabled={false}
                              handler={(
                                e: React.ChangeEvent<HTMLInputElement>
                              ) => {
                                handleChangeInput(
                                  e,
                                  scheduleObj.brand,
                                  idx,
                                  index,
                                  false
                                );
                              }}
                            />
                          </Grid>
                        )}
                      </Grid>
                    ))}
                    {showTheSmsReminder && (
                      <Grid item>
                        <SmsReminder
                          index={idx}
                          hasPartial={hasPartial}
                          smsVariables={smsVariables}
                          data={smsData}
                          setSmsData={setSmsData}
                        />
                      </Grid>
                    )}
                  </Grid>
                )}
              </React.Fragment>
            );
          })}
      </Grid>
    </Box>
  );
}

export default SendReminderScheduling;
