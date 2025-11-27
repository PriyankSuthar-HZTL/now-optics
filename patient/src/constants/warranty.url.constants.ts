export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const WarrantyUrlConstants = {
  GET_AVAILABLE_WARRANTY: BASE_URL_REST_API + "order/warranty/{0}",
  GET_PRODUCT_TYPE: BASE_URL_REST_API + "orderSetup/productTypeDropdown",
  GET_BARCODE:
    BASE_URL_REST_API + "inventory/products/productType/{0}/true/{1}",
  GET_PRESCRIPTION:
    BASE_URL_REST_API + "patient/{0}/prescriptions/{1}/{2}/Grid",
  GET_LENS_SELECTION_URL: BASE_URL_REST_API + "inventory/products/lens/{0}",
  GET_PRODUCT_PRICE:
    BASE_URL_REST_API + "inventory/productPriceCost/storePrices",
  GET_ORDER_DETAILS: BASE_URL_REST_API + "order/remakeexchange/{0}",
  GET_PRODUCT_DETAIL:
    BASE_URL_REST_API + "inventory/user/products/{0}?storeNumber={1}",
  GET_CURRENT_STORE_STOCK_QUANTITY:
    BASE_URL_REST_API + "inventory/products/stockQuantity/{0}/currentStore/{1}",
};
