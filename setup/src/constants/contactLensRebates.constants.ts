export const CONTACT_LENS_REBATES_BREADCRUMB_LINKS = [
  { label: "Home", href: "/" },
  { label: "Contact Lens Rebates", href: "/setup/contact-lens-rebates" },
];

export const CONTACT_LENS_REBATES_TABS = [
  { tabIndex: 0, label: "Manufacturer", permissionKey: "manufacturerTab" },
  {
    tabIndex: 1,
    label: "Available Rebates",
    permissionKey: "availabeRebateTab",
  },
];

export const ManufacturerHeader = [
  {
    id: "Manufacturer",
    name: "Manufacturer",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "ManufacturerRebateUrl",
    name: "Rebate URL",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "actions",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

export const AvailableRebatesHeader = [
  {
    id: "Manufacturer",
    name: "Manufacturer",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Brand",
    name: "Brand",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "SubBrand",
    name: "Product",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "AnnualNewWearer",
    name: "Annual New Wearer",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "SixMonthNewWearer",
    name: "6 Month New Wearer",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "ThreeMonthNewWearer",
    name: "3 Month New Wearer",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "AnnualRepurchase",
    name: "Annual Repurchase",
    isSort: true,
    isFilter: false,
    type: "string",
  },
  {
    id: "IsExclusive",
    name: "Exclusive",
    isSort: true,
    isFilter: true,
    type: "boolean",
  },
  {
    id: "Actions",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];
