import { SelectOptions } from "@/types/baseInput.types";

export const StringFilterOperatorOptions: SelectOptions[] = [
    {
      label: "Contains",
      value: "Contains",
    },
    {
      label: "Starts with",
      value: "Starts with",
    },
    {
      label: "Ends with",
      value: "Ends with",
    },
  ];
  
  export const NumberFilterOperatorOptions: SelectOptions[] = [
    {
      label: "Is equal to",
      value: "Is equal to",
    },
    {
      label: "Is not equal to",
      value: "Is not equal to",
    },
  ];

  export const MASTER_LOOKUP_TYPE = {
    JobTransferReason : "JobTransferReason",
    MountType:"MountType",
    LensBreakageReason:"LensBreakageReason"
  }