export type ImageDTO = {
  ImageUrl: string;
  IsMobileOnly?: boolean;
  AltText?: string;
};

export type FeatureDTO = {
  Id?: number;
  Heading: string;
  Description: string;
  Image: ImageDTO;
};

export type AboutEyeSectionDTO = {
  Id?: number;
  banner: string;
  Heading: string;
  Description: string;
};

export type PromotionDataDTO = {
  Id?: number
  PromotionalText: string;
  Disclaimer: string;
};

export type FaqQnADataDTO = {
  Id?: number;
  Question: string;
  Answer: string;
};

export type StoreDataDTO = {
  BrandName: string;
  AddressLine1: string;
  City: string;
  State: string;
  PhoneNumber: string;
  Latitude: string;
  Longitude: string;
  openTime: string;
};

export type ReviewDataDTO = {
  Id?: number;
  AuthorName: string;
  AuthorImage: string;
  Rating: number | null;
  Text: string;
  City: string;
  State: string;
};

type SectionTypeDTO = string;

type SectionDTO = {
  Type: SectionTypeDTO;
  Heading: string;
  Description?: string;
  AnchorUrl?: string;
  AnchorText?: string;

  Features?: FeatureDTO[];
  Image?: ImageDTO;
  Promotions?: PromotionDataDTO[];
  FAQs?: FaqQnADataDTO[];
  NearBySection?: StoreDataDTO[];
  Reviews?: ReviewDataDTO[];
};

export type AboutEyeCareSectionDTO = {
  Type: string,
  Heading: string,
  Description: string,
  AnchorUrl: string,
  AnchorText: string,
  Features: FeatureDTO[],
  Image: ImageDTO
}

export type PromotionSectionDTO = {
  Type: string,
  Heading: string,
  Promotions: PromotionDataDTO[],
  AnchorUrl: string,
  AnchorText: string,
}

export type FaqSectionDTO = {
  Type: string,
  Heading: string,
  Image: ImageDTO,
  AnchorUrl: string,
  AnchorText: string,
  FAQs: FaqQnADataDTO[],
}

export type ReviewSectionDTO = {
  Type: string,
  Heading: string,
  Reviews: ReviewDataDTO[],
}

export type NearBySectionDTO = {
  Type: string,
  Heading: string
}

export type StoreSetupDetailDTO = {
  AboutEyeCare: AboutEyeCareSectionDTO,
  Promotion: PromotionSectionDTO,
  Faq: FaqSectionDTO,
  NearBy: NearBySectionDTO,
  Review: ReviewSectionDTO
}

export type StoreDetailsSetupDTO = {
  Id: number;
  Sections: SectionDTO[];
  SEOTitle?: string;
  MetaDescription?: string;
}

export type StoreSetupDTO = {
  MetaDescription: string;
  SEOTitle: string;
  Sections: {
    AboutEyeCareSection: {
      AnchorText: string;
      AnchorUrl: string;
      Description: string;
      FAQs: null,
      Features: FeatureDTO[],
      Heading: string;
      Image: ImageDTO;
      Promotions: null,
      Reviews: null,
      Type: string;
    },
    FAQSection: {
      AnchorText: string;
      AnchorUrl: string;
      Description: string;
      FAQs: FaqQnADataDTO[],
      Features: null,
      Heading: string;
      Image: ImageDTO;
      Promotions: null,
      Reviews: null,
      Type: string;
    },
    NearBySection: {
      AnchorText: string | null;
      AnchorUrl: string;
      Description: string | null;
      FAQs: null,
      Features: null,
      Heading: string;
      Image: null,
      Promotions: null,
      Reviews: null,
      Type: string;
    },
    PromotionSection: {
      AnchorText: string;
      AnchorUrl: string;
      Description: string | null;
      FAQs: null,
      Features: null,
      Heading: string;
      Image: null,
      Promotions: PromotionDataDTO[],
      Reviews: null,
      Type: string;
    },
    ReviewSection: {
      AnchorText: string | null;
      AnchorUrl: string | null;
      Description: string | null;
      FAQs: null,
      Features: null,
      Heading: string;
      Image: null,
      Promotions: null,
      Reviews: ReviewDataDTO[],
      Type: string;
    }
  }
}