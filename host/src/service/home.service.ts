import { HeaderConfig } from "@/config/headerConfig";
import { IrisUrlConstants } from "@/constants/iris.url.constants";
import axios from "axios";

export const getFavoritesCartItems = async (
    patientId: string,
    storeId: string
) =>
    await axios.get(
        IrisUrlConstants.GET_FAVORITES_CART_ITEMS.replace(
            "{0}",
            patientId
        ).replace("{1}", storeId),
        HeaderConfig()
    );

export const addProductToFavourite = (
    patientId: string,
    productId: string,
    storeId: string,
    variantNumber: string,
    captchaToken?: string,
    isOtcOrContactLens?: boolean
) => {
    return axios.post(
        IrisUrlConstants.ADD_FAVOURITE_PRODUCT.replace("{0}", patientId)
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
        IrisUrlConstants.DELETE_FAVOURITE_PRODUCT.replace("{0}", variantNumber),
        {
            params: {
                isMasterProductId: isOtcOrContactLens ? "true" : "false",
            },
            headers: { ...HeaderConfig().headers, recaptchaToken: captchaToken },
        }
    );
};