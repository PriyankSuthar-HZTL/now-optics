import { ITenantDetails } from "@/types/tenant.types";
import { HeaderConfig } from "../config/headerConfig";
import axios from "axios";

export interface PPCPageProps {
    ppc: boolean
    social: boolean
    pageNotFound: boolean
    pageType: string
    brand: string
    pageData: PPCResponseDataResult
    dmaCode: string
    pageSubType: string
    dma: string
    tenantDetails: ITenantDetails;
}

export interface SocialPageProps extends PPCPageProps { }

export interface PPCResponse {
    data: PPCResponseData
}

export interface PPCResponseData {
    Error: any
    Result: PPCResponseDataResult
}

export interface PPCResponseDataResult {
    Description: PPCDescription
    Dma: string
    Id: number
    Phone: string
    Route: string
    Status: boolean
    Stores: PPCStore[]
}

export interface PPCDescription {
    Id: string;
    DescriptionName: string;
    PageTitle: string;
    PageMetaDescription: string;
    TopSlider1Desktop: string;
    TopSlider2Desktop: string;
    TopSlider3Desktop: string;
    TopSlider1Mobile: string;
    TopSlider2Mobile: string;
    TopSlider3Mobile: string;
    TopSlider1Content: string;
    TopSlider1ButtonText: string;
    TopSlider1DisclaimerText: string;
    TopSlider2Content: string;
    TopSlider2ButtonText: string;
    TopSlider2DisclaimerText: string;
    TopSlider3Content: string;
    TopSlider3ButtonText: string;
    TopSlider3DisclaimerText: string;
    LocationFinderSubheading: string;
    LocationFinderHeading: string;
    LocationFinderButtonText: string;
    IsMultiLocationDma: string;
    LocationCardHeading: string;
    ButtonText: string;
    FeaturesHeading: string;
    FeaturesSubHeading: string;
    FeatureIconImage1: string;
    FeatureText1: string;
    FeatureIconImage2: string;
    FeatureText2: string;
    FeatureIconImage3: string;
    FeatureText3: string;
    FeatureIconImage4: string;
    FeatureText4: string;
    TableHeading1: string;
    TableIncludedText1: string;
    TableIncludedText2: string;
    TableIncludedText3: string;
    TableIncludedText4: string;
    TableIncludedText5: string;
    TableIncludedText6: string;
    TableHeading2: string;
    TablePriceText1: string;
    TablePriceText2: string;
    TablePriceText3: string;
    TablePriceText4: string;
    TablePriceText5: string;
    TablePriceText6: string;
    TableHeading3: string;
    TableYouPayText1: string;
    TableYouPayText2: string;
    TableYouPayText3: string;
    TableYouPayText4: string;
    TableYouPayText5: string;
    TableYouPayText6: string;
    DisclaimerHeadingFeatureTable: string;
    DisclaimerContentFeatureTable: string;
    ReviewImageUrl1: string;
    ReviewCtaButtonText1: string;
    ReviewText1: string;
    ReviewerNameText1: string;
    ReviewerLocationText1: string;
    IsVerifiedCustomer1: boolean;
    FaqHeading: string;
    FaqQuestion1: string;
    FaqAnswer1: string;
    FaqQuestion2: string;
    FaqAnswer2: string;
    FaqQuestion3: string;
    FaqAnswer3: string;
    FaqQuestion4: string;
    FaqAnswer4: string;
    FaqQuestion5: string;
    FaqAnswer5: string;
    ReviewImageUrl2: string;
    ReviewCtaButtonText2: string;
    ReviewText2: string;
    ReviewerNameText2: string;
    ReviewerLocationText2: string;
    IsVerifiedCustomer2: boolean;
    AboutStantonTitle: string;
    AboutStantonSubTitle: string;
    FooterImage: string;
    FooterFeatureHeading: string;
    FooterFeatureSubHeading: string;
    StanPopupTitle: string;
    StanPopupSubtitle: string;
    StanPopupSecondaryText: string;
    StanPopupCtaText: string;
    StanPopupImageUrl: string;
}

export interface PPCStore {

}

export interface Dma {
    Id: number
    Code: string
    Description: string
}

const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const getBannerSectionData = (data: PPCDescription) => {
    return [
        {
            "Heading": data.TopSlider1Content,
            "Images": [
                {
                    "ImageUrl": data.TopSlider1Desktop,
                    "IsMobileOnly": false
                },
                {
                    "ImageUrl": data.TopSlider1Mobile,
                    "IsMobileOnly": true
                }
            ],
            "Disclaimer": data.TopSlider1DisclaimerText,
            "DisclaimerBtn": data.TopSlider1ButtonText
        },
        {
            "Heading": data.TopSlider2Content,
            "Images": [
                {
                    "ImageUrl": data.TopSlider2Desktop,
                    "IsMobileOnly": false
                },
                {
                    "ImageUrl": data.TopSlider2Mobile,
                    "IsMobileOnly": true
                }
            ],
            "Disclaimer": data.TopSlider2DisclaimerText,
            "DisclaimerBtn": data.TopSlider2ButtonText
        },
        {
            "Heading": data.TopSlider3Content,
            "Images": [
                {
                    "ImageUrl": data.TopSlider3Desktop,
                    "IsMobileOnly": false
                },
                {
                    "ImageUrl": data.TopSlider3Mobile,
                    "IsMobileOnly": true
                }
            ],
            "Disclaimer": data.TopSlider3DisclaimerText,
            "DisclaimerBtn": data.TopSlider3ButtonText
        },
    ]
}

export interface EyeExamSectionData {
    heading: string;
    subHeading: string;
    features: [
        {
            image: string;
            title: string;
            height: number;
            width: number;
        }
    ],
    table: {
        head: string[];
        body: [
            {
                value1: string;
                value2: string;
                value3: string;
            }
        ]
    },
    disclaimerButton: string;
    disclaimerText: string;
}

export const getEyeExamSectionData = (data: PPCDescription) => {
    return {
        heading: data.FeaturesHeading,
        subHeading: data.FeaturesSubHeading,
        features: [
            {
                image: data.FeatureIconImage1,
                title: data.FeatureText1,
                height: 48,
                width: 76
            },
            {
                image: data.FeatureIconImage2,
                title: data.FeatureText2,
                height: 48,
                width: 34
            },
            {
                image: data.FeatureIconImage3,
                title: data.FeatureText3,
                height: 48,
                width: 54
            },
            {
                image: data.FeatureIconImage4,
                title: data.FeatureText4,
                height: 32,
                width: 61
            }
        ],
        table: {
            head: [data.TableHeading1, data.TableHeading2, data.TableHeading3],
            body: [
                {
                    value1: data.TableIncludedText1,
                    value2: "$" + data.TablePriceText1,
                    value3: data.TableYouPayText1
                },
                {
                    value1: data.TableIncludedText2,
                    value2: "$" + data.TablePriceText2,
                    value3: data.TableYouPayText2
                },
                {
                    value1: data.TableIncludedText3,
                    value2: "$" + data.TablePriceText3,
                    value3: data.TableYouPayText3
                },
                {
                    value1: data.TableIncludedText4,
                    value2: "$" + data.TablePriceText4,
                    value3: data.TableYouPayText4
                },
                {
                    value1: data.TableIncludedText5,
                    value2: "$" + data.TablePriceText5,
                    value3: data.TableYouPayText5
                },
                {
                    value1: data.TableIncludedText6,
                    value2: "$" + data.TablePriceText6,
                    value3: "$" + data.TableYouPayText6
                }
            ]
        },
        disclaimerButton: data.DisclaimerHeadingFeatureTable,
        disclaimerText: data.DisclaimerContentFeatureTable
    }
}

export interface FaqSectionData {
    heading: string;
    faqs: [
        {
            question: string;
            answer: string;
        }
    ]
}

export const getFaqSectionData = (data: PPCDescription) => {
    return {
        heading: data.FaqHeading,
        faqs: [
            {
                question: data.FaqQuestion1,
                answer: data.FaqAnswer1
            },
            {
                question: data.FaqQuestion2,
                answer: data.FaqAnswer2
            },
            {
                question: data.FaqQuestion3,
                answer: data.FaqAnswer3
            },
            {
                question: data.FaqQuestion4,
                answer: data.FaqAnswer4
            },
            {
                question: data.FaqQuestion5,
                answer: data.FaqAnswer5
            }
        ]
    }
}

export const getDmaCode = (dma: String, dmaList: Dma[]) => {
    let matchedDma = dmaList.find(x => x.Description.toUpperCase() == dma.toUpperCase());
    if (!matchedDma) {
        matchedDma = dmaList.find(x =>
            dma.toUpperCase() == x.Description.replaceAll(" ", "-").toUpperCase() ||
            dma.toUpperCase() == x.Description.replaceAll(" ", "").toUpperCase()
        );
    }
    return matchedDma?.Code;
}

let PPC_PHONE_NUMBER = "";

export const formatPhoneNumber = (phoneNumber: string | undefined) => {
    if (phoneNumber) {
        const plainPhoneNumber = phoneNumber.replace(/[^\d]/g, "");
        const phoneRegex = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;

        return plainPhoneNumber.replace(phoneRegex, "($1) $2-$3");
    }
    return "";
};

export const getPPC_PHONE_NUMBER = () => {
    return formatPhoneNumber(PPC_PHONE_NUMBER);
}

export const setPPC_PHONE_NUMBER = (phone: string) => {
    PPC_PHONE_NUMBER = phone;
}

export const GetPPCPageDescriptionData = (brand: string, dmaCode: string, url: string) => {
    let baseUrl = BASE_URL_REST_API + `storesetup/PpcDescription/${dmaCode}/${brand}?url=${url}`;
    return axios.get(baseUrl, { headers: { ...HeaderConfig().headers } });
};

export const GetPPCPageStoreData = (brand: string, dmaCode: string, url: string, userLocation: any) => {
    let baseUrl = BASE_URL_REST_API + `storesetup/PpcDescription/store/${dmaCode}/${brand}?url=${url}`;
    if (userLocation) {
        baseUrl = baseUrl + `&latitude=${userLocation.lat}&longitude=${userLocation.lng}`
    }
    return axios.get(baseUrl, { headers: { ...HeaderConfig().headers } });
};

export const GetAllDma = () => {
    let url = BASE_URL_REST_API + `storesetup/marketingdma`;
    return axios.get(url, { headers: { ...HeaderConfig().headers } });
};

export const GetMappedLocationCoordinates = (stores: any) => {
    const mappedData = stores.map((store: any) => {
        return {
            id: store.Id,
            name: store.City,
            coordinates: {
                lat: store.Latitude,
                lng: store.Longitude
            },
            showIcon: true,
            distance: store.Distance
        }
    }).sort((a: any, b: any) => a.distance - b.distance);

    let medianIndex;
    if (mappedData.length % 2 === 0) {
        medianIndex = mappedData.length / 2 - 1;
    } else {
        medianIndex = Math.floor(mappedData.length / 2);
    }
    mappedData.unshift(mappedData.splice(medianIndex, 1)[0]);
    return mappedData;
}