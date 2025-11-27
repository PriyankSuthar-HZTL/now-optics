export interface RecommendedProductsDTO {
  brand: string[];
  categoryPath1: string[];
  categoryPath2: string[];
  id: string;
  mPrice: number;
  modelnumber: string;
  productImageUrl: string;
  productgroup: string;
  title: string;
  unbxd_reason_key: string;
  uniqueId: string;
  sku: string;
  price: number;
  ourPrice: number;
  isWebEnabled: string;
  mIsWebEnabled: string;
  vHasHisResImage: string;
}

export interface WidgetDTO {
  recommendations: RecommendedProductsDTO[];
  widgetTitle: string;
}
