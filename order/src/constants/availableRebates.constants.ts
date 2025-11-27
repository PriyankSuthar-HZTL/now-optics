import { BreadcrumbLink } from "@root/host/src/types/Breadcrumb.types";

export const linksTransfer: BreadcrumbLink[] = [
  { label: "Home", href: "/" },
  { label: "Available Rebates", href: "/available-rebates" },
];

export type TableHeaderOptions = {
  id: string;
  name: string;
};

export const RebateInfoTableHeader: TableHeaderOptions[] = [
  {
    id: "brand",
    name: "Brand",
  },
  { id: "product", name: "Product" },
  {
    id: "annualNewWearer",
    name: "Annual New Wearer",
  },
  { id: "sixMonthNewWearer", name: "6 Month New Wearer" },
  { id: "threeMonthNewWearer", name: "3 Month New Wearer" },
  { id: "annualRepurchase", name: "Annual Repurchase" },
];
