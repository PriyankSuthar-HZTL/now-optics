/**
 * Al these function are specfic to GTM events data
 */

import { ProductDetailType } from "@/types/ProductDetail.types";
import { ProductDTO } from "@/types/ProductSearch.types";

const getMaxQtyVariant = (data: any) => {
    let maxElement = data.variants[0];
    for (let variant of data.variants) {
        if (parseInt(variant.sale_quantity) > parseInt(maxElement.sale_quantity)) {
            maxElement = variant;
        }
    }
    return maxElement;
};

const isFrames = (productgroup: string) => {
    if (productgroup == 'FR') {
        return true;
    } else {
        return false;
    }
}

const isContacts = (productgroup: string) => {
    if (productgroup == 'CL') {
        return true;
    } else {
        return false;
    }
}

const isEyeCareProduct = (productgroup: string) => {
    if (productgroup == 'VisionSupp' || productgroup == 'ECProd' || productgroup == 'OC' || productgroup == 'OTC') {
        return true;
    } else {
        return false;
    }
}

const getFramesCategory = (gender: string, frameCategory: string, type?: string) => {
    if (type && type.toLowerCase() == "sunglasses") {
        return `${gender} Sunglasses`;
    } else if (type && type.toLowerCase() != "sunglasses") {
        return `${gender} Eyeglasses`;
    } else {
        return `${gender} ${frameCategory}`;
    }
}

const getContactsCategory = (wear_frequency: string) => {
    if (wear_frequency) {
        return `${wear_frequency} Contacts`;
    } else {
        return `Contacts`;
    }
}

const getOtherCategory = (type: string, productTypeCode?: string) => {
    switch (type) {
        case 'VisionSupp':
            return "Vision Supplements";
        case 'ECProd':
            return "Eye Care Products";
        case "EC Prod":
            return "Eye Care Products";
        default:
            return productTypeCode ? geCartAadonsCategory(productTypeCode) : "Vision Supplements";
    }
}
const geCartAadonsCategory = (ProductTypeCode: string) => {
    if (ProductTypeCode == "OTC" || ProductTypeCode == "LP") {
        return "Loyalty Program"
    } else if (ProductTypeCode == "Lens Type" || ProductTypeCode == "SC") {
        return "Lens Type"
    } else if (ProductTypeCode == "SM") {
        return "Lens Material"
    } else if (ProductTypeCode == "Lens Addons") {
        return "Lens Add-on"
    } else {
        return "Vision Supplements";
    }
}


const getOrderSummaryContactsName = (productDetail: any) => {
    return productDetail.ProductName.split(` ${productDetail.ContactLensDetails.BoxQty} `)[0];
}

const getPayload = (isFrame: boolean, item_id: string, item_name: string, item_brand: string, item_category: string, item_color: string, model: string, shape: string, type: string, material: string, frame_type: string, price: number, gender: string, discount: number, quantity?: number) => {
    return {
        item_id,
        item_name,
        item_brand,
        item_category,
        ...(isFrame && { item_color }),
        model,
        ...(isFrame && { shape }),
        ...(isFrame && { type }),
        ...(isFrame && { material }),
        ...(isFrame && { frame_type }),
        price,
        ...(isFrame && { gender }),
        ...(isFrame && { discount }),
        ...(quantity && { quantity })
    }
}

const getCategory = (isFrame: boolean, isContact: boolean, gender: string, frameCategory: string, frameType: string, wearFrequency: string, productgroup: string, productTypeCode?: string) => {
    if (isFrame) {
        return getFramesCategory(gender, frameCategory, frameType)
    } else if (isContact) {
        return getContactsCategory(wearFrequency)
    } else {
        return getOtherCategory(productgroup, productTypeCode);
    }
}

const getFrameType = (frameType: string, type: string) => {
    if (frameType && type) {
        return type.toLocaleLowerCase() === "sunglasses" ? frameType + " Sunglasses" : frameType + " Eyeglasses";
    } else {
        return "";
    }
}

const getOrderSummaryProductColor = (productDetail: any) => {
    switch (productDetail?.ProductTypeCode) {
        case 'CL':
            return (productDetail?.ContactLensDetails?.Color || '');
        case 'FR':
            return (productDetail?.ProductName?.split(" - ")[1] || '');

        default:
            return "";
    }
}

export const getProductPagePayloadForGTM = (product: ProductDTO) => {
    const variant = isContacts(product?.productgroup) ? getMaxQtyVariant(product) : product?.variants[0];

    return getPayload(
        isFrames(product?.productgroup),
        ((isEyeCareProduct(product?.productgroup) ? variant?.modelnumber : variant?.sku) || "").toString(),
        variant?.title || "",
        variant?.brand?.[0] || "",
        getCategory(
            isFrames(product?.productgroup),
            isContacts(product?.productgroup),
            variant?.gender?.[0],
            variant?.frame_category as string,
            "",
            variant?.wear_frequency,
            product?.productgroup) as string,
        variant?.vColor?.[0] || "",
        variant?.modelnumber || "",
        variant?.shape || "",
        variant?.frame_type || "",
        variant?.material || "",
        variant?.frame_type || "",
        Number((isEyeCareProduct(product?.productgroup) ? variant?.mPrice : variant?.price) || 0),
        variant?.gender?.[0] || "",
        parseFloat((Number(variant?.price || 0) - Number(variant?.ourPrice || 0)).toFixed(2))
    );
}

export const getProductDetailPagePayloadForGTM = (product: ProductDetailType) => {
    let variant: any = isContacts(product?.ProductType) ? product?.ContactLensDetail :
        isFrames(product?.ProductType) ? product?.FrameDetail :
            product?.OtcDetail;

    return getPayload(
        isFrames(product?.ProductType),
        ((isFrames(product?.ProductType) ? variant?.VariantNumber : variant?.Model) || "").toString(),
        (isContacts(product?.ProductType) ? variant?.SubBrand : variant?.ProductName) || "",
        variant?.Brand || "",
        getCategory(
            isFrames(product?.ProductType),
            isContacts(product?.ProductType),
            variant?.Gender,
            variant?.frame_category as string,
            (isFrames(product?.ProductType) ?
                variant?.Type :
                variant?.FrameType) || "",
            variant?.ContactType,
            variant?.ProductGroupName as string) as string,
        variant?.Color || "",
        (isContacts(product?.ProductType) ? variant?.SubBrand : variant?.Model) || "",
        variant?.Shape || "",
        (isFrames(product?.ProductType) ?
            getFrameType(variant?.FrameType, variant?.Type) :
            variant?.FrameType) || "",
        variant?.Material || "",
        (isFrames(product?.ProductType) ?
            getFrameType(variant?.FrameType, variant?.Type) :
            variant?.FrameType) || "",
        Number(variant?.ListPrice || 0),
        variant?.Gender || "",
        parseFloat((Number(variant?.ListPrice || 0) - Number(variant?.Price || 0)).toFixed(2))
    );
}

export const getCartPagePayloadForGTM = (product: any) => {
    let itemId = (isContacts(product?.ProductTypeCode) || isEyeCareProduct(product?.ProductTypeCode) ? product?.Model : product?.VariantNumber);
    let itemName = (isContacts(product?.ProductTypeCode) ? product?.SubBrand : product?.ProductName);
    if (!itemId || (itemId && itemName == "Stanton Case")) {
        return null;
    } else {
        return getPayload(
            isFrames(product?.ProductTypeCode),
            (itemId || "").toString(),
            itemName || "",
            product?.Brand || "",
            getCategory(
                isFrames(product?.ProductTypeCode),
                isContacts(product?.ProductTypeCode),
                product?.Gender,
                product?.frame_category as string,
                (isFrames(product?.ProductTypeCode) ?
                    product?.Type :
                    product?.FrameType) || "",
                product?.ContactType || product?.ClWearFrequency,
                product?.ProductGroupCode as string) as string,
            product?.Color || "",
            (isContacts(product?.ProductTypeCode) ? product?.SubBrand : product?.Model) || "",
            product?.Shape || "",
            (isFrames(product?.ProductTypeCode) ?
                getFrameType(product?.FrameType, product?.Type) :
                product?.FrameType) || "",
            product?.Material || "",
            (isFrames(product?.ProductTypeCode) ?
                getFrameType(product?.FrameType, product?.Type) :
                product?.FrameType) || "",
            Number(product?.ListPrice || 0),
            product?.Gender || "",
            parseFloat((Number(product?.ListPrice || 0) - Number(product?.TotalAfterSaving || 0)).toFixed(2))
        );
    }
}

export const getOrderSummaryPagePayloadForGTM = (product: any) => {
    let itemId = (isContacts(product?.ProductTypeCode) || isEyeCareProduct(product?.ProductTypeCode) ? product?.ItemNumber : product?.ProductVariantNumber);
    let itemName = isContacts(product?.ProductTypeCode) ? getOrderSummaryContactsName(product) : isFrames(product?.ProductTypeCode) ? product?.FrameDetails?.FrameName : product?.ProductName;
    return getPayload(
        isFrames(product?.ProductTypeCode),
        (itemId ? itemId : product?.MasterProductId || "").toString(),
        itemName || "",
        product?.ProductBrand || "",
        getCategory(
            isFrames(product?.ProductTypeCode),
            isContacts(product?.ProductTypeCode),
            product?.FrameDetails?.FrameGender,
            product?.FrameDetails?.FrameType as string,
            (isFrames(product?.ProductTypeCode) ?
                product?.FrameDetails?.FrameCategory :
                "") || "",
            product?.ContactLensDetails?.WearSchedule,
            product?.ProductGroupName as string,
            product?.ProductTypeCode) as string,
        getOrderSummaryProductColor(product) || "",
        (isContacts(product?.ProductTypeCode) ? getOrderSummaryContactsName(product) : product?.ItemNumber) || '',
        product?.FrameDetails?.FrameShape || "",
        (isFrames(product?.ProductTypeCode) ?
            getFrameType(product?.FrameDetails?.FrameType, product?.FrameDetails?.FrameCategory) :
            "") || "",
        product?.FrameDetails?.FrameMaterial || "",
        (isFrames(product?.ProductTypeCode) ?
            getFrameType(product?.FrameDetails?.FrameType, product?.FrameDetails?.FrameCategory) :
            "") || "",
        Number(product?.ListPrice || 0),
        product?.FrameDetails?.FrameGender || "",
        parseFloat((Number(product?.ListPrice || 0) - Number(product?.TotalAfterSavings || 0)).toFixed(2)),
        Number(product?.Quantity || 0)
    );
}