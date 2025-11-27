import { HeaderConfig } from "@/config/headerConfig";
import { CatalogCategoryPathCheck } from "@/constants/catalog.constants";
import { USER_TYPE } from "@/constants/common.constants";
import { CommonUrlConstants } from "@/constants/common.url.constants";
import axios from "axios";

const baseUrl = `${process.env.NEXT_PUBLIC_UNBXD_BASE_URL}/${process.env.NEXT_PUBLIC_UNBXD_API_KEY}/${process.env.NEXT_PUBLIC_UNBXD_SITE_KEY}/category?p=categoryPath:{0}&pagetype=boolean`;

export const getProducts = (
  query: string,
  page: number,
  rowPerPage: number,
  isVariant: boolean,
  unbxdCategoryPathQuery: string = "",
  contactLensQuery: string = "",
  userType: string | null = USER_TYPE.ANONYMOUS,
  isAgentUser: string | null = null,
  pathName: string = ""
) => {
  let url = baseUrl;
  if (unbxdCategoryPathQuery.length > 0) {
    url = url.replace("{0}", unbxdCategoryPathQuery);
  }
  if (
    userType !== USER_TYPE.ASSOCIATE ||
    (userType === USER_TYPE.ASSOCIATE && isAgentUser === "1")
  ) {
    query += "&filter=mIsWebEnabled_uFilter:true";
    if (!contactLensQuery) query += "&filter=isWebEnabled_uFilter:true";
  }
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

export const getProductDetail = (id: string, storeNumber?: string | number) => {
  let url = CommonUrlConstants.GET_PRODUCT_DETAIL.replace("{0}", id);
  if (storeNumber) {
    url += `?storeNumber=${storeNumber}`;
  }

  return axios.get(url, HeaderConfig());
};


