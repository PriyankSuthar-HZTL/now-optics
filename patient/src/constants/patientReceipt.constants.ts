import { TableHeaderOptions } from "@/types/BaseInput.types";

export const ReceiptTableHeader: TableHeaderOptions[] = [
  {
    id: "Id",
    name: "Receipt Number",
    isSort: true,
    isFilter: true,
    type: "number",
  },
  { id: "LastPaymentDate", name: "Last Payment Date", isSort: true },
  { id: "Store", name: "Store", isSort: true, isFilter: true, type: "string" },
  { id: "OrderType", name: "Order Type", isSort: false },
  { id: "PrepaidOrProcessed", name: "Prepaid / Processed", isSort: true },
  { id: "OrderAmount", name: "Order Total", isSort: true },
  { id: "Action", name: "Action", isSort: false },
];
