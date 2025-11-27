import { selectPatientDataTypes } from "@root/host/src/types/selectPatientAssociateModal.types";
import { FacetsListProps, FilterDTO } from "./ProductSearch.types";
import { Dispatch, SetStateAction } from "react";

export interface TopHeaderProps {
  setFilterOpen: (open: boolean) => void;
  filterOpen: boolean;
  total: number;
  page: number;
  rows: number;
  handleClickSortBy: (field: string) => void;
  links: UrlField[];
  title: string;
  sortField: string;
  setFiltersValue: React.Dispatch<React.SetStateAction<FilterDTO>>;
  filtersValue: FilterDTO;
  actionOnClearFilters: () => void;
  facetsList: FacetsListProps[];
  loading: boolean;
  selectedFilters: SelectedFilters[];
  setSelectedFilters: React.Dispatch<React.SetStateAction<SelectedFilters[]>>;
}

export interface SideBarProps {
  facetsList: FacetsListProps[];
  setFiltersValue: React.Dispatch<React.SetStateAction<FilterDTO>>;
  filtersValue: FilterDTO;
  buildUrl: () => void;
  setFilterOpen: (open: boolean) => void;
  filterOpen: boolean;
  actionOnClearFilters: () => void;
  reloadOptionForClearOption: () => void;
  setPage: (data: number) => void;
  setProductLoading: () => void;
  lastUrl: string;
  buildCurrentUrl: () => string;
  selectedFilters: SelectedFilters[];
  setSelectedFilters: React.Dispatch<React.SetStateAction<SelectedFilters[]>>;
}

export interface SelectedFilters {
  keyName: string;
  value: any;
}
export interface UrlField {
  label: string;
  href: string;
}

export interface SortProps {
  anchorEl: null | HTMLElement;
  open: boolean;
  handleClose: () => void;
  handleClickSortBy: (field: string) => void;
  sortField: string;
  isContactLense?: boolean;
}

export type FilterTitle =
  | "bridge_uFilter"
  | "color_uFilter"
  | "eye_size_uFilter"
  | "frame_type_uFilter"
  | "gender_uFilter"
  | "material_uFilter"
  | "ourPrice"
  | "promotion_type_uFilter"
  | "shape_uFilter"
  | "temple_uFilter"
  | "frame_category_uFilter"
  | "cl_wear_uFilter"
  | "vColor_uFilter"
  | "mIsEligibleForSameDayService_uFilter"
  | "price";

export type AccordionProps = {
  expanded: boolean;
  handleChange: () => void;
  elevation: number;
  data: FacetsListProps;
  onChangeCheckbox: (keyName: FilterTitle, value: string) => void;
  filtersValue: FilterDTO;
  tempFiltersValue?: FilterDTO;
  handleChangePriceRange: (
    newValue: number | number[],
    keyName: string
  ) => void;
};

import { VariantDTO } from "@/types/ProductSearch.types";

type VariantBase = Pick<
  VariantDTO,
  | "bridge"
  | "eye_size"
  | "gender"
  | "id"
  | "material"
  | "modelnumber"
  | "ourPrice"
  | "price"
  | "shape"
  | "sku"
  | "vTitle"
  | "variantId"
  | "variantNumber"
  | "title"
  | "categoryPath"
  | "brand"
>;

export interface VariantItem extends VariantBase {
  SellStartDate: string;
  color: string;
  images: string[];
}

export interface VariantItemWithIndex extends VariantItem {
  index: number;
}

export interface ProductItem {
  uniqueId: string;
  variants: VariantItem[];
}

export interface ContactProps {
  data: any;
  key?: number;
  showDetails?: boolean;
  isContactLens?: boolean;
  isOtc?: boolean;
  handleRedirect?: (url: string) => void;
}

export interface CatalogPOFProps {
  getAddPofModalOpen: boolean;
  setAddPofModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedPatient: selectPatientDataTypes | null;
  setSelectedPatient: Dispatch<SetStateAction<selectPatientDataTypes | null>>;
  showPatientAssociateModal: boolean;
  setShowPatientAssociateModal: (open: boolean) => void;
}

export interface ProductItem {
  uniqueId: string;
  variants: VariantItem[];
}

export interface VariantItem extends VariantBase {
  SellStartDate: string;
  color: string;
  images: string[];
}

export interface VariantItemWithIndex extends VariantItem {
  index: number;
}