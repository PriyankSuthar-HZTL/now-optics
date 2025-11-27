export interface ProductType {
  id: number;
  productName: string;
  code: string;
  price: number;
  isNew: boolean;
  isLimitedStock: boolean;
  color: Array<string>;
  isLiked: boolean;
}
export interface UrlField {
  label: string;
  href: string;
}
export interface ProductTitleProps {
  setOpenDrawer: (open: boolean) => void;
  openDrawer: boolean;
  total: number;
  page: number;
  rows: number;
  handleClickSortBy: (field: string) => void;
  links: UrlField[];
  title: string;
  sortField: string;
}

export interface DrawerComponentProps {
  facetsList: FacetsListProps[];
  setFiltersValue: React.Dispatch<React.SetStateAction<FilterDTO>>;
  filtersValue: FilterDTO;
  buildUrl: () => void;
  setOpenDrawer: (open: boolean) => void;
  openDrawer: boolean;
  actionOnClearFilters: () => void;
  reloadOptionForClearOption: () => void;
  setPage: (data: number) => void;
  setProductLoading: () => void;
  lastUrl: string;
  buildCurrentUrl: () => string;
}
