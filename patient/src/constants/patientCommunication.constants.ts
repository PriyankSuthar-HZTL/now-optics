// TODO :- The fields EmailSentOn and SmsSentOn are avaible
export const ActivityTableHeader = [
  {
    id: "LastCommunicationSentDate",
    name: "Date & Time",
    isSort: true,
    isFilter: false,
  },
  {
    id: "Channel",
    name: "Channel",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "NotificationMessage",
    name: "Notification Message",
    isSort: true,
    isFilter: false,
  },
  {
    id: "Status",
    name: "Status",
    isSort: true,
    isFilter: true,
    type: "string",
  },
];

export const PreferenceTableHeader = [
  { id:"Type", name: "Type", isSort: false },
  { id:"Name", name: "Email", isSort: false },
  { id: "SMS", name: "SMS", isSort: false },
  { id: "Call", name: "Call", isSort: false },
  { id: "DateTime", name: "Date & Time", isSort: false },
  { id: "ModifiedBy", name: "Modified By", isSort: false },
  { id: "Action", name: "Action", isSort: false },
];

export const MarketingMessageTableHeader = [
  { id: "Email", name: "Email", isSort: false },
  { id: "Sms", name: "SMS", isSort: false },
  { id: "Call", name: "Call", isSort: false },
  {
    id: "DateTime",
    name: "Modified Date & Time",
    isSort: true,
  },
  { id: "ModifiedBy", name: "Modified By", isSort: true },
];
