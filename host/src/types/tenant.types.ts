import { NavItem } from "./Header.types";

export interface ITenantDetailsInCookies {
  tenantId: number;
  tenantCode: string;
  name: string;
  logoURL: string;
  faviconURL: string;
  defaultWebStoreNumber?: string | null;
  Color: {
    Primary: string;
    Secondary: string;
    Tertiary: string;
  };
}

export interface ITenantDetails extends ITenantDetailsInCookies {}

interface TenantHomePageImage {
  ImageUrl: string;
  IsMobileOnly: boolean;
  AltText: string;
}

export interface TenantHomePageSection {
  Type: string;
  Heading: string;
  SubHeading: string;
  Description: string | null;
  Images: TenantHomePageImage[];
  AnchorUrl: string | null;
  AnchorText: string | null;
  Disclaimer: string | null;
}

export interface TenantHomePageDTO {
  [key: string]: TenantHomePageSection[];
}

export interface ITenantMenu {
  commonMenu: NavItem[];
  mobileMenuOrder: number[];
  desktopMenuOrder: number[];
  patientMenu: NavItem[];
  footer: NavItem[];
  mobileFooterOrder: number[];
}
