export interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

export interface PromotionsTableHeaderDTO {
  label: string;
  sorting: boolean;
  dataKey: string;
  isFilter: boolean;
  type: string;
}

export interface PromotionDataDTO {
  Id: number;
  Code: string;
  Description: string;
  StartDate: string;
  EndDate: string;
  IsAutomaticPromotion: boolean;
  IsCodeRequired: boolean;
  IsInStoreSpecial: string;
  PromotionCategory: string;
}

export interface PromotionCodeDataDTO {
  Id: number;
  Code: string;
  CanBeUsedMultipleTimes: boolean;
}

export interface FormValues {
  id: {
    value: number;
  };
  code: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  description: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  startDate: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  endDate: {
    value: string | null;
    error: boolean;
    errorMessage: string;
  };
  companyIds: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  storeIds: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  districtIds: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  dmaIds: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  brandIds: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  compatiblePromotionIds: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  compatibleLoyaltyClubIds: {
    value: number[];
    error: boolean;
    errorMessage: string;
  };
  disclaimerMessage: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  insuredOrderQuantity: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  paperCaptureCategoryId: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  promotionCategoryId: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  isCodeRequired: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  ageRestriction: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  employeePromotion: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  payRollIdRequired: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  employeePromotionLimit: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  automaticPromotion: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  inStoreSpecial: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  excludePof: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  pofFeeFree: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  generatesCredit: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  examCreditApplicable: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  allowIfAMCM: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  IsAvailbleWhileBuildingCart: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  uniqueCodeUpload: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  managerCredentials: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  patientTelephoneRequired: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  loyaltyClubId: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  lastTransactionLimit: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  lastTransactionMinimumPurchase: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  minAge: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  maxAge: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  polyUpgradeKids: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  polyUpgradeMinAge: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
  promotionEligibility: {
    id: {
      value: number;
    };
    isNew: {
      value: boolean;
    };
    orderTypeId: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    productTypeId: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    frameCategoryId: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    contactLensSupplyTypeId: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    productGroupId: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    masterProductId: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    productVariantId: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    minQuantity: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    maxQuantity: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    minPrice: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    maxPrice: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    isMandatory: {
      value: boolean;
      error: boolean;
      errorMessage: string;
    },
    isApplyTotalOff: {
      value: boolean;
      error: boolean;
      errorMessage: string;
    }
  }[];
  promotionBenefits: {
    id: {
      value: number;
    };
    isNew: {
      value: boolean;
    };
    totalOffPurchase: {
      value: boolean;
      error: boolean;
      errorMessage: string;
    };
    totalOffPurchaseApplyTypeId: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    isProductType: {
      value: boolean;
      error: boolean;
      errorMessage: string;
    };
    frameCategoryId: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    contactLensSupplyTypeId: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    discountTypeId: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    discountValue: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    productTypeId: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    productGroupId: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    masterProductId: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    productVariantId: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    orderTypeId: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    applyTypeId: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    applyQuantity: {
      value: number | null;
      error: boolean;
      errorMessage: string;
    };
    excluded: {
      value: boolean;
      error: boolean;
      errorMessage: string;
    };
    excludedMasterProductId: {
      value: number[];
      error: boolean;
      errorMessage: string;
    };
    excludedProductVariantId: {
      value: number[];
      error: boolean;
      errorMessage: string;
    };
  }[];
  isApplyTypeOrder: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  unifiedAppliedTypeId: {
    value: number | null;
    error: boolean;
    errorMessage: string;
  };
}

export interface SelectOption {
  Id: number;
  Code: string;
  Description: string;
}
