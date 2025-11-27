export const orderCimmunicationTableMock = {
  columns: [
    {
      id: "OrderStatus",
      label: "Status",
      sorting: true,
      isFilter: true,
    },
    {
      id: "IsReminder",
      label: "Is Reminder",
      sorting: true,
    },
    {
      id: "SmsContent",
      label: "SMS Content",
      sorting: true,
    },
    {
      id: "SmsVariables",
      label: "SMS Variables",
      sorting: false,
    },
    {
      id: "IsSms",
      label: "Send SMS",
      sorting: true,
    },
    {
      id: "IsEmail",
      label: "Send Email",
      sorting: true,
    },
    {
      id: "OrderTypes",
      label: "Order Type",
      sorting: true,
    },
    {
      id: "OrderJobType",
      label: "Order Job Type",
    },
    {
      id: "OrderSource",
      label: "Order Source Type",
    },
    {
      id: "OrderShippingMode",
      label: "Order Shipping Mode",
    },
    {
      id: "Store",
      label: "Store",
    },
    {
      id: "CompanyCategoryList",
      label: "Company",
    },
  ],
  showTableAction: true,
};

export const orderCommunicationHeader = [
  {
    id: "OrderStatus",
    name: "Status",
    isFilter: true,
    type: "string",
  },
];
