import {
  ContactLensUnbxdResponse,
  FacetsListProps,
  FilterDTO,
  ProductFacetsResponse,
  VariantDTO,
} from "@/types/ProductSearch.types";

export const getFacetsExpand = (facetsList: FacetsListProps[]) => {
  const obj: { [key: string]: boolean } = {};
  facetsList.forEach((item) => {
    obj[item.filterField] = false;
  });
  return obj;
};

export const getProductImage = (product: VariantDTO) => {
  if (product === undefined || product === null) {
    return null;
  }
  const { images } = product;
  let parsedImages = [];
  if (images !== undefined && images !== null) {
    parsedImages = JSON.parse(images);
  }
  if (parsedImages.length > 0) {
    return parsedImages[0];
  }
  return null;
};

export const getContactLensImage = (product: ContactLensUnbxdResponse) => {
  if (product === undefined || product === null) {
    return null;
  }
  try {
    const { mimages } = product;
    let parsedImages = [];
    if (mimages !== undefined && mimages !== null) {
      parsedImages = JSON.parse(mimages);
    }
    if (parsedImages.length > 0) {
      return parsedImages[0];
    }
    return null;
  } catch (err) {
    return null;
  }
};

export const getRangeValue = (
  filterField: FilterDTO,
  keyName: string
): number[] => {
  const range = filterField[keyName];
  if (
    range?.length >= 2 &&
    typeof range[0] === "number" &&
    typeof range[1] === "number"
  ) {
    return [range[0], range[1]];
  }
  return [0, 0];
};

type AriaLabelValue = {
  ourPrice: string;
  eye_size: string;
  temple: string;
};

export const getAriaLabelValueByKeyName = (keyName: string): string => {
  const ariaLabelValue = {
    ourPrice: "Price",
    eye_size: "Eye Size",
    temple: "Temple",
    bridge: "Bridge",
  };
  return ariaLabelValue[keyName as keyof AriaLabelValue] || "";
};

export const isCheckedOption = (list: string[] | number[], option: string) => {
  list = list.map((item) => item.toString());
  return list.includes(option);
};

export const isDefaultImage = (productImage: string) => {
  return productImage === "mountain_medium_icon";
};

function deepCopy(obj: FilterDTO) {
  const jsonString = JSON.stringify(obj);
  const copy = JSON.parse(jsonString);

  return copy;
}

function trimAnySpaceFormList(list: string[]) {
  return list.map((item) => item.trim());
}

export const separateQueryParams = (url: string) => {
  const queryParams = url.split("?")[1];
  if (queryParams === undefined) {
    return undefined;
  }
  const queryParamsList = queryParams
    .split("&")
    .map((i) => i.replaceAll("%20", " "));
  return queryParamsList;
};

export const facetsBuilderFromUrl = (
  url: string[] | undefined,
  facets: FacetsListProps[],
  filtersValue: FilterDTO,
  setFiltersValue: React.Dispatch<React.SetStateAction<FilterDTO>>
) => {
  if (url === undefined) {
    return;
  }
  const copyFiltersValue = deepCopy(filtersValue);
  const onlyFacetFields = facets
    .filter((item) => item.type === "facet_fields")
    .map((item) => item.filterField);

  for (let val of url) {
    val = val.replaceAll("filter=", "");
    let [keyName, value] = val.split(":");
    //TODO: for now only handle fields value
    if (onlyFacetFields.includes(keyName)) {
      if (val.includes("OR")) {
        let values = val.split("OR").map((i) => i.split(":")[1]);
        copyFiltersValue[keyName] = trimAnySpaceFormList(values);
      } else {
        copyFiltersValue[keyName] = [value.trim()];
      }
    }
  }
  setFiltersValue(copyFiltersValue);
};

export function isString(value: any): value is string {
  return typeof value === "string";
}

export const buildUrlHelper = (
  filtersValue: FilterDTO,
  facets: ProductFacetsResponse | null
) => {
  let url = "";
  let count = 0;
  for (let key in filtersValue) {
    let tempUrl = "";
    if (filtersValue[key].length > 0) {
      if (
        key !== "ourPrice" &&
        key !== "eye_size" &&
        key !== "temple" &&
        key !== "bridge" &&
        key !== "price"
      ) {
        filtersValue[key].forEach((value: string | number, index: number) => {
          if (index === 0) {
            tempUrl += `filter=${key}:${
              isString(value) && value.includes(" ") ? `"${value}"` : value
            }`;
          } else {
            tempUrl += ` OR ${key}:${
              isString(value) && value.includes(" ") ? `"${value}"` : value
            }`;
          }
        });
      }
    }
    if (count == 0) url += tempUrl;
    else {
      if (tempUrl.length > 0) url += `&${tempUrl}`;
    }
    count++;
  }
  const range = getRangeValue(filtersValue, "ourPrice");
  const minOurPrice = facets?.ourPrice?.values
    ? Array.isArray(facets?.ourPrice?.values)
      ? 0
      : facets?.ourPrice?.values?.start
    : 0;

  if (
    range.length >= 2 &&
    range[0] != 0 &&
    range[1] != 0 &&
    !(range[0] == range[1] && range[0] == minOurPrice)
  ) {
    if (url.length > 0) url += "&";
    url += `filter=ourPrice:[${range[0]} TO ${range[1]}]`;
  }

  const rangeForPrice = getRangeValue(filtersValue, "price");
  const minPrice = facets?.price?.values
    ? Array.isArray(facets?.price?.values)
      ? 0
      : facets?.price?.values?.start
    : 0;
  if (
    rangeForPrice.length >= 2 &&
    rangeForPrice[0] != 0 &&
    rangeForPrice[1] != 0 &&
    !(rangeForPrice[0] == rangeForPrice[1] && rangeForPrice[0] == minPrice)
  ) {
    if (url.length > 0) url += "&";
    url += `filter=price:[${rangeForPrice[0]} TO ${rangeForPrice[1]}]`;
  }

  const rangeForEyeSize = getRangeValue(filtersValue, "eye_size");
  const minEyeSize = facets?.eye_size?.values
    ? Array.isArray(facets?.eye_size?.values)
      ? 0
      : facets?.eye_size?.values?.start
    : 0;
  if (
    rangeForEyeSize.length >= 2 &&
    rangeForEyeSize[0] != 0 &&
    rangeForEyeSize[1] != 0 &&
    !(
      rangeForEyeSize[0] == rangeForEyeSize[1] &&
      rangeForEyeSize[0] == minEyeSize
    )
  ) {
    if (url.length > 0) url += "&";
    url += `filter=eye_size:[${rangeForEyeSize[0]} TO ${rangeForEyeSize[1]}]`;
  }
  const rangeForTemple = getRangeValue(filtersValue, "temple");
  const minTemple = facets?.temple?.values
    ? Array.isArray(facets?.temple?.values)
      ? 0
      : facets?.temple?.values?.start
    : 0;

  if (
    rangeForTemple.length >= 2 &&
    rangeForTemple[0] != 0 &&
    rangeForTemple[1] != 0 &&
    !(rangeForTemple[0] == rangeForTemple[1] && rangeForTemple[0] == minTemple)
  ) {
    if (url.length > 0) url += "&";
    url += `filter=temple:[${rangeForTemple[0]} TO ${rangeForTemple[1]}]`;
  }
  const rangeForBridge = getRangeValue(filtersValue, "bridge");
  const minBridge = facets?.bridge?.values
    ? Array.isArray(facets?.bridge?.values)
      ? 0
      : facets?.bridge?.values?.start
    : 0;

  if (
    rangeForBridge.length >= 2 &&
    rangeForBridge[0] != 0 &&
    rangeForBridge[1] != 0 &&
    !(rangeForBridge[0] == rangeForBridge[1] && rangeForBridge[0] == minBridge)
  ) {
    if (url.length > 0) url += "&";
    url += `filter=bridge:[${rangeForBridge[0]} TO ${rangeForBridge[1]}]`;
  }
  return url;
};

export const handleSpecialCharacter = (value: string) => {
  const specialCharactersList = ["(", ")", "{", "}", "/"];
  specialCharactersList.forEach((item) => {
    value = value.replaceAll(item, `\\${item}`);
  });
  return value;
};

export const isSunglassRoute = (routeName: string) => {
  routeName = routeName.toLowerCase();
  return routeName.includes("sunglasses") || routeName.includes("sunglass");
};

export const isEyeglassRoute = (routeName: string) => {
  routeName = routeName.toLowerCase();
  return routeName.includes("eyeglasses") || routeName.includes("eyeglass");
};

export const traverseFilterQuery = (queryFilters: string | string[]) => {
  let traversedFilters: any = [];

  if (!Array.isArray(queryFilters)) {
    traversedFilters.push(getNewFilterProp(queryFilters))
  } else {
    queryFilters.forEach(filter => {
      traversedFilters.push(getNewFilterProp(filter))

    })
  }
  return traversedFilters;
}

const getNewFilterProp = (filter: string) => {
  let newFilterProp: any = {};
  filter.replace(/"/g, '').split(" OR ").forEach(x => {
    const newobj = x.split(":");
    if (newFilterProp[newobj[0]]) {
      newFilterProp[newobj[0]].push(newobj[1])
    } else {
      newFilterProp[newobj[0]] = [newobj[1]]
    }
  })
  return newFilterProp;
}

export const generateCatalogPathName = (pathName: string, slug?: string) => {
  if (pathName.includes("[slug]")) {
    const mappedPathName = pathName.replace("[slug]", slug as string);
    return mappedPathName;
  } else {
    return pathName;
  }
}

const MILLISECONDS_TO_DAYS = 1000 * 60 * 60 * 24;
const NEW_FRAME_TIMESPAN_IN_DAYS = 90;
const DAY_FINAL_TIME = "23:59:59";

export const isFrameNew = (sellStartDate: string): boolean => {
    const [dateOnly] = sellStartDate.split("T");
    // sellStartDate is manipulated so that the new tag is still visible at the end of the day
    // as in "DAY_FINAL_TIME" value
    sellStartDate = `${dateOnly}T${DAY_FINAL_TIME}`;

    const daysSinceProductWasAdded: number =
        (Date.now() - new Date(sellStartDate).getTime()) / MILLISECONDS_TO_DAYS;

    const isFrameNew: boolean =
        daysSinceProductWasAdded <= NEW_FRAME_TIMESPAN_IN_DAYS;

    return isFrameNew;
};
