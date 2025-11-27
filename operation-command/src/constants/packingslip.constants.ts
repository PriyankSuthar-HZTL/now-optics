import { SelectOptions } from "@/types/baseInput.types";
import {
  ActivePackingSlipType,
  FormErrorType,
  PackingSlipDetailsErrors,
  PackingSlipHistoryType,
} from "@/types/packingSlip.types";

export const PackingSlipTabs = ["Active Packing Slip", "Packing Slip History"];

export const DEFAULT_EMPTY_TABLE_MESSAGE = "No Records Found";

export const ActivePackingSlipData: ActivePackingSlipType[] = [
  {
    slipNumber: 1,
    numberOfOrders: 2,
    createdOn: "2021-10-10",
  },
  {
    slipNumber: 2,
    numberOfOrders: 3,
    createdOn: "2021-10-10",
  },
  {
    slipNumber: 3,
    numberOfOrders: 4,

    createdOn: "2021-10-10",
  },
];

export const PackingSlipHistoryData: PackingSlipHistoryType[] = [
  {
    slipNumber: 1,
    numberOfOrders: 2,
    createdOn: "2021-10-10",
    shippedBy: "CDC",
    shippedOn: "2021-10-10",
    courierServiceProvider: "FedEx",
    trackNumber: "123456789",
    cdcRemarks: "CDC Remarks",
  },
  {
    slipNumber: 2,
    numberOfOrders: 3,
    createdOn: "2021-10-10",
    shippedBy: "CDC",
    shippedOn: "2021-10-10",
    courierServiceProvider: "FedEx",
    trackNumber: "123456789",
    cdcRemarks: "CDC Remarks",
  },
  {
    slipNumber: 3,
    numberOfOrders: 4,
    createdOn: "2021-10-10",
    shippedBy: "CDC",
    shippedOn: "2021-10-10",
    courierServiceProvider: "FedEx",
    trackNumber: "123456789",
    cdcRemarks: "CDC Remarks",
  },
];

export const DateFilterOptions: SelectOptions[] = [
  {
    label: "Created On",
    value: 1,
  },
  {
    label: "Shipped On",
    value: 2,
  },
  {
    label: "Received On",
    value: 3,
  },
];

export const StatusFilterOptions: SelectOptions[] = [
  {
    label: "Received",
    value: 1,
  },
  {
    label: "Shipped",
    value: 2,
  },
];

export const packingSlipDetailsFormErrors: FormErrorType<PackingSlipDetailsErrors> =
  {
    scanNumber: {
      error: false,
      message: "",
    },
    trackingNumber: {
      error: false,
      message: "",
    },
    courierServiceProvider: {
      error: false,
      message: "",
    },
  };
