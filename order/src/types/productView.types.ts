import { ProductDetailType } from "./ProductDetail.types";

export interface UNBXD_DTO {
  pid?: String;
  url: String;
  visit_type: String;
  requestId?: String;
  uid?: String;
  t: String;
  referrer?: string;
}

export interface ProductViewProps {
  pid?: string;
  requestId?: string;
  sku?: string;
  userType: string | null;
  productDetails: ProductDetailType | any;
}
