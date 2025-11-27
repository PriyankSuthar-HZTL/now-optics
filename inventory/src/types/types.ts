import { SelectChangeEvent } from "@mui/material";

export interface HeadersDTO {
  label: string;
  sorting: boolean;
  isFilter: boolean;
  type: string;
  dataKey: string;
}

export interface DropdownProps {
  label?: string;
  value?: string;
  showLabel: boolean;
  list: SelectOption[];
  handleChange(event: SelectChangeEvent<string>): void;
  width?: string;
  firstItem?: string;
  selectedData: (data: SelectOption) => void;
  error?: boolean;
}

export interface SelectOption {
  Id: number;
  Code: string;
  Description: string;
}

export interface ListDataProps {
  Id: number;
  Code: string;
  Description: string;
  value?: string;
  templateValue?: string;
  error?: string;
  templateError?: string;
}
export interface MultiSelectProps {
  label: string | React.ReactNode;
  list: ListDataProps[];
  value: ListDataProps[];
  changeHandler(newValue: ListDataProps[], keyName: string): void;
  keyName: string;
  required?: boolean;
  error?: string;
  disabled?: boolean;
}

export interface AddReturnToCreditDTO {
  orderNumber: string;
  orderId: number;
  upcNumber: string;
  productName: string;
  qty: number;
  productVariantId: number;
}

export interface OrderNumberAutoCompleteDTO {
  OrderId: number;
  OrderNumber: string;
}

export interface storeDTO {
  Code: string;
  Description: string;
  Id: number;
}

export interface ProductDTO {
  Upc: string;
  ProductName: string;
  Quantity: number;
  ProductVariantId: number;
}

export interface ReturnToCreditDetailDTO {
  productVariantId: string;
  orderId: number;
  quantity: number;
}

export interface SaveReturnToCreditDTO {
  storeId: string;
  returnToCreditDetail: ReturnToCreditDetailDTO[];
}

export interface EditReturnToCreditDTO {
  Id: number;
  OrderNumber: string;
  ProductName: string;
  Quantity: number;
  Upc: string;
  MaxQuantity: number;
  OrderId: number;
  ProductVariantId: number;
  ReturnStatus: string;
}

export interface EditFormDetailsDTO {
  rmaNumber: string;
  shippedDate: string;
  trackingNumber: string;
}

export interface UpdateQtyDTO {
  Id: number;
  StoreReplenishmentLunaReturnFormId: number;
  ProductVariantId: number;
  OrderId: number;
  Quantity: number;
}
