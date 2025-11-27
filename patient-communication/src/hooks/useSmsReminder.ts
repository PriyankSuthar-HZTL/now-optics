import React from "react";
import {
  SmsReminderProps,
  TotalReminder,
} from "@/types/patientCommunication.types";

function useSmsReminder() {
  const [smsReminders, setSmsReminders] = React.useState<TotalReminder[]>([
    {
      sign: "+",
      mins: "10",
    },
  ]);
  const [smsData, setSmsData] = React.useState<SmsReminderProps[]>([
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
  ]);

  const handleDropDownChange = (index: number, value: string) => {
    const newReminders = [...smsReminders];
    newReminders[index].sign = value;
    setSmsReminders(newReminders);
  };

  const handleInputChange = (index: number, value: string) => {
    const newReminders = [...smsReminders];
    newReminders[index].mins = value;
    setSmsReminders(newReminders);
  };

  const increaseReminderCount = () => {
    const newReminders = [...smsReminders];
    newReminders.push({
      sign: "+",
      mins: "10",
    });
    const newSmsData = [...smsData];
    newSmsData.push({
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
    });
    setSmsReminders(newReminders);
    setSmsData(newSmsData);
  };

  const removeReminderRecord = (index: number) => {
    const newReminders = smsReminders.filter((item, idx) => idx !== index);
    const newSmsData = smsData.filter((item, idx) => idx !== index);
    setSmsData(newSmsData);
    setSmsReminders(newReminders);
  };

  return {
    smsData,
    setSmsData,
    smsReminders,
    setSmsReminders,
    handleDropDownChange,
    handleInputChange,
    increaseReminderCount,
    removeReminderRecord,
  };
}

export default useSmsReminder;
