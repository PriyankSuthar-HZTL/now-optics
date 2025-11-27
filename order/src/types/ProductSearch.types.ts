export interface valuesProps {
  counts: (string | number)[];
  start: number;
  end: number;
  gap: number;
}
export interface FacetsListProps {
  type: string;
  values: (string | number)[] | valuesProps;
  displayName: string;
  position: number;
  filterField: string;
}

export interface ProductFacetsResponse {
  [key: string]: FacetsListProps;
}

export interface ExpandedDTO {
  bridge_uFilter: boolean;
  color_uFilter: boolean;
  eye_size_uFilter: boolean;
  frame_type_uFilter: boolean;
  gender_uFilter: boolean;
  material_uFilter: boolean;
  ourPrice: boolean;
  promotion_type_uFilter: boolean;
  shape_uFilter: boolean;
  temple_uFilter: boolean;
  frame_category_uFilter: boolean;
  cl_wear_uFilter: boolean;
  vColor_uFilter: boolean;
  mIsEligibleForSameDayService_uFilter: boolean;
  price: boolean;
}

export interface RangeDTO {
  start: number;
  end: number;
  gap: number;
  counts: any[];
}

export interface FilterDTO {
  [key: string]: string[] | number[];
}

export interface VariantDTO {
  variantId: string;
  variantNumber: string;
  price: number;
  ourPrice: number;
  images: string;
  vColor: string[];
  vTitle: string;
  parent_unbxd: boolean;
  parentId: string;
  timeStamp_unbxd: number;
  unbxdFeedId: string;
  id: string;
  sku: string;
  title: string;
  description: string;
  modelnumber: string;
  vendor: string;
  productgroup: string;
  color: string[];
  brand: string[];
  gender: string[];
  shape: string;
  material: string;
  frame_type: string;
  eye_size: number;
  bridge: number;
  temple: number;
  frame_width: string;
  cl_wear: string;
  manufacturer: string;
  sale_quantity: string;
  package_description: string;
  wear_frequency: string;
  contact_lens_material: string;
  doctype: string;
  autosuggest: string;
  autosuggest_unstemmed: string;
  _root_: string;
  score: 0.5;
  vId: string;
  mPrice?: string;
  vHasHisResImage: boolean | string;
  vDisplaySequence: number;
  categoryPath:string[];
}

export interface ProductDTO {
  uniqueId: string;
  id: string;
  sku: string;
  title: string;
  price: number;
  description: string;
  modelnumber: string;
  vendor: string;
  imageUrl: string[];
  images: string[];
  productgroup: string;
  color: string[];
  brand: string[];
  gender: string[];
  shape: string;
  material: string;
  frame_type: string;
  eye_size: string;
  bridge: string;
  temple: string;
  frame_width: string;
  cl_wear: string;
  manufacturer: string;
  sale_quantity: string;
  package_description: string;
  wear_frequency: string;
  contact_lens_material: string;
  timeStamp_unbxd: number;
  unbxdFeedId: string;
  doctype: string;
  autosuggest: string;
  autosuggest_unstemmed: string;
  unx_popularity_default: number;
  parent_unbxd: boolean;
  frame_category?: string;
  variants: VariantDTO[];
}

export interface VariantProps {
  product: ProductDTO;
  variantColors: string[];
}

export interface SortComponentProps {
  anchorEl: null | HTMLElement;
  open: boolean;
  handleClose: () => void;
  handleClickSortBy: (field: string) => void;
  sortField: string;
  isContactLense?: boolean;
}

export interface PreselectedProps {
  [key: string]: string[];
}

export interface ContactLensUnbxdResponse {
  uniqueId: string;
  id: string;
  title: string;
  description: string;
  modelnumber: string;
  vendor: string;
  mimages: string;
  productgroup: string;
  shape: string;
  material: string;
  frame_type: string;
  frame_width: string;
  cl_wear: string;
  manufacturer: string;
  sale_quantity: string;
  package_description: string;
  wear_frequency: string;
  contact_lens_material: string;
  frame_category: string;
  mmetatitle: string;
  mmetadescription: string;
  mPrice: number;
  mOurPrice: number;
  timeStamp_unbxd: number;
  unbxdFeedId: string;
  doctype: string;
  autosuggest: string;
  autosuggest_unstemmed: string;
  variantCount: number;
  variantTotal: number;
  parent_unbxd: boolean;
  unx_popularity_default: number;
  _root_: string;
  score: number;
  variants: VariantDTO[];
}

export interface ContactLensProps {
  data: any;
  key?: number;
  showDetails?: boolean;
  isContactLens?: boolean;
  isOtc?: boolean;
}
