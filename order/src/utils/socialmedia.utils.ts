import { VariantItem } from "@/types/catalog.type"
import { generateProductLink } from "@root/host/src/utils/common.utils"

const FACEBOOK_SHARE_LINK = "https://www.facebook.com/sharer/sharer.php"


function getOriginRoute() {
    return location.origin.includes('localhost') ? "https://iris.web.dev1.nowoptics.net" : location.origin
}
export function getFacebookLink(shareUrl: string) {
    return `${FACEBOOK_SHARE_LINK}?u=${getOriginRoute()}${encodeURIComponent(shareUrl)}`
}

export function generateProductURL(selectedVariant: VariantItem) {
    return `/product/${generateProductLink(selectedVariant.vTitle,
        selectedVariant.modelnumber,
        selectedVariant.sku)}`
}

export function getFacebookLinkForProduct(selectedVariant: VariantItem) {
    return getFacebookLink(generateProductURL(selectedVariant))
}



