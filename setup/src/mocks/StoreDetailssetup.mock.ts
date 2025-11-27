import { StoreDetailsSetupLimits } from "@/constants/storeDetailsSetup.constants";

export const featuresData = Array.from(
  { length: StoreDetailsSetupLimits.FEATURE_LIMIT },
  () => ({ Heading: "", Description: "", Image: { ImageUrl: "" } })
);

export const promotionData = Array.from(
  { length: StoreDetailsSetupLimits.PROMOTION_LIMIT },
  () => ({ PromotionalText: "", Disclaimer: "" })
);
export const faqQnAData = Array.from(
  { length: StoreDetailsSetupLimits.FAQ_LIMIT },
  () => ({
    Question: "",
    Answer: "",
  })
);
export const storeData = Array.from(
  { length: StoreDetailsSetupLimits.NEARBY_STORE_LIMIT },
  () => ({
    BrandName: "",
    AddressLine1: "",
    City: "",
    State: "",
    PhoneNumber: "",
    Latitude: "",
    Longitude: "",
    openTime: "",
  })
);
export const reviewData = Array.from(
  { length: StoreDetailsSetupLimits.REVIEW_LIMIT },
  () => ({
    AuthorName: "",
    AuthorImage: "",
    Rating: "",
    Text: "",
    City: "",
    State: "",
  })
);

export const aboutEyeSectionData = {
  banner: "",
  Heading: "",
  Description: "",
};

export const faqSectionData = {
  Heading: "",
  ImageUrl: "",
  ImageAltText: "",
};

export const StoreDetailSetup = {
  SEOTitle: "",
  MetaDescription: "",
  Sections: {
    AboutEyeCareSection: {
      AnchorText: '',
      AnchorUrl: '',
      Description: '',
      FAQs: null,
      Features: [],
      Heading: '',
      Image: {
        ImageUrl: '',
        IsMobileOnly: false,
        AltText: '',
      },
      Promotions: null,
      Reviews: null,
      Type: '',
    },
    FAQSection: {
      AnchorText: '',
      AnchorUrl: '',
      Description: '',
      FAQs: [],
      Features: null,
      Heading: '',
      Image: {
        ImageUrl: '',
        IsMobileOnly: false,
        AltText: '',
      },
      Promotions: null,
      Reviews: null,
      Type: '',
    },
    NearBySection: {
      AnchorText: '',
      AnchorUrl: '',
      Description: '',
      FAQs: null,
      Features: null,
      Heading: '',
      Image: null,
      Promotions: null,
      Reviews: null,
      Type: '',
    },
    PromotionSection: {
      AnchorText: '',
      AnchorUrl: '',
      Description: '',
      FAQs: null,
      Features: null,
      Heading: '',
      Image: null,
      Promotions: [],
      Reviews: null,
      Type: '',
    },
    ReviewSection: {
      AnchorText: '',
      AnchorUrl: '',
      Description: '',
      FAQs: null,
      Features: null,
      Heading: '',
      Image: null,
      Promotions: null,
      Reviews: [],
      Type: ''
    }
  }
}