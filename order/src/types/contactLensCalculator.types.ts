export interface ContactLensDataDTO {
  rightEye: CLCalculatorDataDTO | null;
  leftEye: CLCalculatorDataDTO | null;
}

export interface CLCalculatorDataDTO {
  Product: ProductDTO;
  WearSchedule: string | null;
  BoxPriceSupplies: BoxPriceSupplyDTO[];
  AnnualNewWearer: number | null;
  SixMonthsNewWearer: number | null;
  ThreeMonthsNewWearer: number | null;
  AnnualRepurchase: number | null;
  AnnualSupply: SupplyDTO;
  SixMonthsSupply: SupplyDTO;
  eye?: string;
}

export interface SupplyDTO {
  PackSize: number | null;
  NoOfBoxes: number | null;
  BoxPrice: number | null;
  TotalBoxPrice: number | null;
  BoxPriceAfterPromotion: number | null;
  TotalPriceAfterPromotion: number | null;
  AfterRebateBoxPrice: number | null;
  TotalAfterRebatePrice: number | null;
  PromotionPrecentage: number | null;
}

export interface BoxPriceSupplyDTO {
  BoxPrice: number | null;
  Supply: number | null;
}

export interface ProductDTO {
  Id: number;
  Code: string | null;
  Description: string | null;
  IsDefault: boolean;
}
