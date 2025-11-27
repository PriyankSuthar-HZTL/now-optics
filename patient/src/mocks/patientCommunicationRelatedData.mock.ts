import {
  ActivityTableProps,
  MarketingMessageTableProps,
  PreferenceTableProps,
} from "@/types/Patient.types";

export const ActivityTableData: Array<ActivityTableProps> = [
  {
    dateAndTime: "10/12/2020 10:20 AM",
    channel: "Email/SMS/Call",
    notificationMessage: "Appointment Confirmation",
    status: "SMS = Not Delivered, Email = Opened, Call = Not Connected",
    action: "action",
  },
  {
    dateAndTime: "10/12/2020 10:20 AM",
    channel: "Email",
    notificationMessage: "Appointment Reminder in 3 day",
    status: "Delivered",
    action: "action",
  },
  {
    dateAndTime: "10/12/2020 10:20 AM",
    channel: "SMS",
    notificationMessage: "Appointment Reminder Same Day",
    status: "Delivered",
    action: "action",
  },
  {
    dateAndTime: "10/12/2020 10:20 AM",
    channel: "Call",
    notificationMessage: "Appointment Reminder Same Day",
    status: "Connected",
    action: "action",
  },
];

export const PreferenceTableData: Array<PreferenceTableProps> = [
  {
    id: "1",
    type: "MARKETING MESSAGES",
    email: true,
    sms: true,
    call: false,
    typeDetail: "Promotional Offers, Product Launches, Highlights",
    dateAndTime: "10/12/2020 10:20 AM",
    associate: "John Doe",
  },
  {
    id: "2",
    type: "NOTIFICATIONS",
    email: false,
    sms: true,
    call: false,
    typeDetail: "Reminder, Appointments, Orders",
    dateAndTime: "10/12/2020 10:20 AM",
    associate: "John Doe",
  },
];

export const MarketingMessageTableData: Array<MarketingMessageTableProps> = [
  {
    email: true,
    sms: true,
    call: false,
    dateAndTime: "10/12/2020 10:20 AM",
    associate: null,
    modifiedDateAndTime: "10/12/2020 10:20 AM",
    modifiedBy: "Peter karry",
  },
  {
    email: true,
    sms: false,
    call: false,
    dateAndTime: "09/25/2020 11:45 AM",
    associate: "John Doe",
    modifiedDateAndTime: null,
    modifiedBy: null,
  },
];
