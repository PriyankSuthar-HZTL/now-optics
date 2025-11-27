export interface availableRebatesType {
  Manufacturer: string | null;
  RebateUrl: string | null;
  RebateInfo: rebateInfoType[] | [];
}

export interface rebateInfoType {
  Brand: string | null;
  Product: string | null;
  AnnualNewWearer: number | null;
  SixMonthNewWearer: number | null;
  ThreeMonthNewWearer: number | null;
  AnnualRepurchase: number | null;
  IsExclusive: boolean;
}
