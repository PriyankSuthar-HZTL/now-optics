import { UrlField } from "@/types/product";
import AddGTMEvent from "@root/host/src/utils/gtmEvent";
import { ProductDTO } from "@/types/ProductSearch.types";
import { getProductPagePayloadForGTM } from "./gtm.utils";
import { GA_TAG_EVENTS, GA_TAG_VARIABLE_PRODUCT } from "@root/host/src/constants/google-analytics.constants";

export const generateCatagory = (categories: UrlField[]) => {
    const filteredCatagory = categories.filter((item) => item.label !== "Home");
    const catagoryString = filteredCatagory
        .map((item) => item.label)
        .join(" > ");

    return catagoryString;
}

export const areArraysEqual = (a: string[], b: string[]) => {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
};

export const triggerGtmEvent = (products: ProductDTO[]) => {
    const items = products.map(
        (product: ProductDTO) => {
            return getProductPagePayloadForGTM(product);
        }
    );
    AddGTMEvent({
        event: GA_TAG_EVENTS.VIEW_ITEM_LIST,
        [GA_TAG_VARIABLE_PRODUCT]: { items: items },
    });
}