export interface ReceiptType {
  Id: number;
  LastPaymentDate: string;
  OrderAmount: number;
  OrderGroupId: number;
  OrderType: Array<string>;
  PrepaidOrProcessed: string;
  Store: string;
}

export interface EmailReceiptPayloadType {
  orderGroupId: number;
  storeId: string | null;
}
