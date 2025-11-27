export interface LensOptionColorsLevel2 {
  ColorId: number;
  ColorName: string;
}

export interface LensOptionAddOn {
  MasterProductId: number;
  ProductVariantId: number;
  ProductVariantNumber: null;
  LensOptionAddOnId: number;
  LensOptionAddOnName: string;
  ListPrice: number | null;
  SellingPrice: number | null;
  LensOptionColorsLevel2: LensOptionColorsLevel2[] | null;
}

export interface LensOption {
  MasterProductId: number;
  ProductVariantId: number;
  LensOptionName: string;
  LensOptionId: number;
  ProductVariantNumber: null;
  IsFree: boolean;
  ListPrice: number | null;
  SellingPrice: number | null;
  LensOptionColors: null | LensOptionColorsLevel2[];
}

export interface LensMaterial {
  MasterProductId: number;
  ProductVariantId: number;
  LensMaterialId: number;
  LensMaterialName: string;
  LensMaterialDescription: string;
  ProductVariantNumber: null;
  IsFree: boolean;
  LensOptions: null | LensOption[];
  ListPrice: number | null;
  SellingPrice: number | null;
}

export interface LensTypeOption {
  MasterProductId: number;
  ProductVariantId: number;
  ProductVariantNumber: null;
  LensTypeOptionId: number;
  LensTypeOptionName: string;
  IsFree: boolean;
  IsIncluded: boolean;
  ListPrice: number | null;
  SellingPrice: number | null;
}

export interface LensType {
  LensTypeId: number;
  LensTypeName: string;
  LensTypeCode: string;
  MasterProductId: number;
  ProductVariantId: number;
  ProductVariantNumber: null;
  ListPrice: number;
  SellingPrice: number;
  LensTypeOptions: LensTypeOption[];
  LensMaterials: LensMaterial[];
}

export interface BundleLevelColorsProps {
  ColorLevel: string;
  MasterProductId: number;
  ItemNumber: number;
  ListPrice: number | null;
  Price: number | null;
  IsSelected: boolean | null;
}
export interface BundleItemColorsProps {
  BundleItemColorId: number;
  MasterProductId: number;
  ItemNumber: string;
  Color: string;
  ListPrice: number;
  Price: number;
  Levels?: BundleLevelColorsProps[];
  IsSelected?: boolean | null;
}

export interface BundleItemsProps {
  BundleItemId: number;
  BundleItemSubGroupId: number | null;
  BundleItemName: string;
  Description: string;
  DefaultListPrice: number;
  DefaultPrice: number;
  IsAvailableForPhysicalStore: boolean;
  IsAvailableForWebStore: boolean;
  IsDefault: boolean;
  Tooltip: string;
  BundleItemDetails: any[];
  IsBundleItemSubGroupDefault: boolean;
  BundleItemSubGroupName: string;
  BundleItemColors?: BundleItemColorsProps[];
  AdditionalDescription?: string;
}

export interface PreciptionTypeProps {
  BundleId: number;
  BundleName: string;
  BundleDescription: string;
  Tooltip: string;
  DisplaySequence: number;
  BundleItems: BundleItemsProps[];
  IsDefault: boolean;
  PrescriptionOverrideTypeOptions?: { Id: number; Description: string }[];
}

export interface PreciptionTypeStepProps {
  rootBundleId: number;
  rootData: PreciptionTypeProps;
  stepKey: string;
  setShowRequiredColor: React.Dispatch<React.SetStateAction<boolean>>;
  setShowRequiredLevel: React.Dispatch<React.SetStateAction<boolean>>;
  setMirrorColorRequired?: React.Dispatch<React.SetStateAction<boolean>>;
  isAssociate?: boolean;
}

export interface StockQuantityRespForAssociate {
  Id: number;
  StoreNumber: string;
  StoreLocation: string;
  StoreStockQty: number;
  AllDcStockQty: number;
  IsDirectSupplyFromVendor: boolean;
}

export interface StockQuantityRespForPatientGuest {
  Id: number;
  StoreNumber: string;
  StoreLocation: string;
  StoreStockQty: number;
  EcomDcStockQty: number;
  IsDirectSupplyFromVendor: boolean;
}

export interface StepObject {
  stepNo: number;
  bundleId: number;
  bundleItemId: number;
  stepMasterProductIds: number[];
  stepAddOnsData: any[];
  stepColorData: any;
}

export interface StepObjectDTO {
  [key: string]: StepObject;
}
