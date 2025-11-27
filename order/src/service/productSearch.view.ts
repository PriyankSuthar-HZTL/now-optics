import { OrderUrlConstants } from "@/constants/order.url.constants";
import { buildUrlHelper } from "@/utils/productSearch.utils";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import axios from "axios";
import { USER_TYPE } from "@root/host/src/constants/common.constants";
import { CatalogCategoryPathCheck } from "@root/host/src/constants/catalog.constants";

const baseUrl = `${process.env.NEXT_PUBLIC_UNBXD_BASE_URL}/${process.env.NEXT_PUBLIC_UNBXD_API_KEY}/${process.env.NEXT_PUBLIC_UNBXD_SITE_KEY}/category?p=categoryPath:{0}&pagetype=boolean`;

export const getProducts = (
  query: string,
  page: number,
  rowPerPage: number,
  isVariant: boolean,
  unbxdCategoryPathQuery: string = "",
  contactLensQuery: string = "",
  userType: string | null = USER_TYPE.ANONYMOUS
) => {
  const isAgentUser = localStorage.getItem("isAgentUser");
  let url = baseUrl;
  if (unbxdCategoryPathQuery.length > 0) {
    url = url.replace("{0}", unbxdCategoryPathQuery);
  }
  const filters = localStorage.getItem("filters");
  query = query ? query : buildUrlHelper(JSON.parse(filters || "{}"), null);
  if (
    userType !== USER_TYPE.ASSOCIATE ||
    (userType === USER_TYPE.ASSOCIATE && isAgentUser === "1")
  ) {
    query += "&filter=mIsWebEnabled_uFilter:true";
    if (!contactLensQuery) query += "&filter=isWebEnabled_uFilter:true";
  }
  const pathName = window.location.pathname;
  if (
    !pathName.includes(CatalogCategoryPathCheck.VISION_SUPPLEMENTS) &&
    (pathName.includes(CatalogCategoryPathCheck.ALL_FRAMES) ||
      pathName.includes(CatalogCategoryPathCheck.CATALOG_ALL_EYEGLASSES) ||
      pathName.includes(CatalogCategoryPathCheck.CATALOG_MEN) ||
      pathName.includes(CatalogCategoryPathCheck.CATALOG_WOMEN) ||
      pathName.includes(CatalogCategoryPathCheck.CATALOG_KIDS) ||
      pathName.includes(CatalogCategoryPathCheck.CATALOG_METAL) ||
      pathName.includes(CatalogCategoryPathCheck.CATALOG_PLASTIC) ||
      pathName.includes(CatalogCategoryPathCheck.CATALOG_RIMLESS) ||
      pathName.includes(CatalogCategoryPathCheck.CATALOG_CAT_EYE) ||
      pathName.includes(CatalogCategoryPathCheck.CATALOG_ROUND) ||
      pathName.includes(CatalogCategoryPathCheck.CATALOG_OVAL) ||
      pathName.includes(CatalogCategoryPathCheck.CATALOG_RECTANGLE) ||
      pathName.includes(CatalogCategoryPathCheck.CATALOG_SQUARE) ||
      pathName.includes(CatalogCategoryPathCheck.BEST_SELLER_GLASSES) ||
      pathName.includes(CatalogCategoryPathCheck.CATALOG_ALL_SUNGLASSES) ||
      pathName.includes(CatalogCategoryPathCheck.EYEGLASSES_UNDER_50) ||
      pathName.includes(CatalogCategoryPathCheck.CATALOG_SAFETY_FRAMES) ||
      pathName.includes(CatalogCategoryPathCheck.SUNGLASSES_UNDER_50))
  ) {
    query += "&filter=vHasHisResImage:true";
  }

  if (query) {
    url = `${url}&${query}`;
  }
  url = `${url}&page=${page}&rows=${rowPerPage}&variants=${isVariant}&variants.count=50`;
  url = url.replace("&&", "&");
  return axios.get(url);
};

export const addProductToFavourite = (
  patientId: string,
  productId: string,
  storeId: string,
  variantNumber: string,
  captchaToken?: string,
  isOtcOrContactLens?: boolean
) => {
  return axios.post(
    OrderUrlConstants.ADD_FAVOURITE_PRODUCT.replace("{0}", patientId)
      .replace("{1}", variantNumber)
      .replace("{2}", storeId),
    {},
    {
      params: {
        isMasterProductId: isOtcOrContactLens ? "true" : "false",
      },

      headers: {
        ...HeaderConfig().headers,
        recaptchaToken: captchaToken,
      },
    }
  );
};

export const deleteProductToFavourite = (
  variantNumber: string,
  captchaToken?: string | null,
  isOtcOrContactLens?: boolean
) => {
  return axios.delete(
    OrderUrlConstants.DELETE_FAVOURITE_PRODUCT.replace("{0}", variantNumber),
    {
      params: {
        isMasterProductId: isOtcOrContactLens ? "true" : "false",
      },
      headers: { ...HeaderConfig().headers, recaptchaToken: captchaToken },
    }
  );
};
