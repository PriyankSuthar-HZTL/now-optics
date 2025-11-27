import {
  ITenantDetails,
  ITenantDetailsInCookies,
  ITenantMenu,
} from "../types/tenant.types";
import { TENANT_DETAILS } from "../constants/tenant.constants";
import { parse } from "cookie";
import { IncomingMessage, ServerResponse } from "http";
import Cookies from "js-cookie";
import { NavItem } from "../types/Header.types";

// Note: Added common hardcoded condition for PEG UI. later we will handle from api.
// If tenant details passed in argument, then it is server-side otherwise client side.
export function isEnableForTenant(tenantDeatils = getTenantDetails()): boolean {
  return tenantDeatils.tenantCode === "SO";
}

// Note: It returns tenant details available in document for client side and returns updated tenant details saved from server side.
export function getTenantDetails(
  response?: ServerResponse<IncomingMessage>
): ITenantDetailsInCookies {
  let retValue: ITenantDetailsInCookies | null = null;

  if (typeof document === "undefined") {
    if (response) {
      let header = response.getHeader("Set-Cookie") ?? [];

      if (typeof header === "number") {
        header = [header + ""];
      } else if (typeof header === "string") {
        header = [header];
      }

      retValue = JSON.parse(
        parse(header[0] ?? "").TENANT_DETAILS ?? "{}"
      ) as ITenantDetailsInCookies;
    } else {
      retValue = TENANT_DETAILS as ITenantDetailsInCookies;
    }
  } else {
    retValue = JSON.parse(
      Cookies.get("TENANT_DETAILS") ?? "{}"
    ) as ITenantDetailsInCookies;
  }

  return retValue;
}

// NOTE: Use this only in server side.
export function getTenantDetailsFromReq(req?: IncomingMessage) {
  const retValue = JSON.parse(
    parse(req?.headers?.cookie ?? "").TENANT_DETAILS ?? "{}"
  ) as ITenantDetailsInCookies;

  return retValue;
}

export function setTenantDetailsInCookieArgs(
  tenantDetails: ITenantDetailsInCookies
): [name: string, value: string, options?: Record<string, any>] {
  const expires = new Date();
  // Set expiry to 30 days from now
  expires.setDate(expires.getDate() + 30);

  return [
    "TENANT_DETAILS",
    JSON.stringify(tenantDetails),
    {
      path: "/",
      sameSite: "none",
      secure: true,
      expires, // 30-day expiry
    } as Cookies.CookieAttributes,
  ];
}

export function setTenantDetailsInCookieClient(
  tenantDetails: ITenantDetailsInCookies | null
) {
  if (tenantDetails) {
    const oldData = getTenantDetails();
    const reload = !deepCompareTenantDetails(oldData, tenantDetails);
    Cookies.set(...setTenantDetailsInCookieArgs(tenantDetails));

    const reloadCount = parseInt(
      sessionStorage.getItem("pageReloadCount") ?? "0"
    );
    if (reload && reloadCount < 2) {
      sessionStorage.setItem("pageReloadCount", `${reloadCount + 1}`);
      window.location.reload();
    } else {
      sessionStorage.removeItem("pageReloadCount");
    }
  }
}

export function getTenantDetailsClientSide(): ITenantDetails {
  try {
    return JSON.parse(
      (document.querySelector("#__NEXT_DATA__") as any).innerText
    ).props.tenantDetails;
  } catch {
    throw "Client side tenant details not found";
  }
}

export function getTenantLogoClientSide(): string {
  try {
    return JSON.parse(
      (document.querySelector("#__NEXT_DATA__") as any).innerText
    ).props.tenantDetails.logoURL;
  } catch {
    return "";
  }
}

export function isStantonOpticalDomain(tenantDeatils: ITenantDetailsInCookies) {
  return tenantDeatils.tenantCode === "SO";
}

export function tenantDetailsFormatFromAPI(res: any): ITenantDetails {
  return {
    tenantId: res.Id,
    tenantCode: res.Code,
    name: res.Name,
    faviconURL: res.FavIconImageUrl,
    logoURL: res.LogoImageUrl,
    defaultWebStoreNumber: res.DefaultWebStoreNumber,
    Color: res.Color,
  };
}

export function mapTenantMenuData(menuData: any): ITenantMenu {
  return {
    commonMenu: (menuData?.CommonMenu || []).map((item: any) => {
      return mapTenantMenuItem(item);
    }),
    mobileMenuOrder: menuData?.MobileMenuOrder || [],
    desktopMenuOrder: menuData?.DesktopMenuOrder || [],
    patientMenu: (menuData?.PatientMenu || []).map((item: any) => {
      return mapTenantMenuItem(item);
    }),
    footer: (menuData?.Footer || []).map((item: any) => {
      return mapTenantMenuItem(item);
    }),
    mobileFooterOrder: menuData?.MobileFooterOrder || [],
  };
}

export function mapTenantMenuItem(item: any): NavItem {
  return {
    id: item.Id,
    name_de: item.Name_De,
    name_en: item.Name_En,
    subMenu: (item.SubMenu || []).map((item: any) => {
      return mapTenantMenuItem(item);
    }),
    url: item.Url || "",
  };
}

export function getMenuName(navItem: NavItem, lang: string): string {
  return (
    (navItem.name as string) ||
    (navItem[("name_" + lang) as keyof NavItem] as string) ||
    ""
  );
}

export function deepCompareTenantDetails(a: any, b: any) {
  // Primitive or reference equality
  if (a === b) return true;

  // Handle special cases
  if (a == null || b == null) return false;
  if (typeof a !== "object" || typeof b !== "object") return false;

  // Handle Date objects
  if (a instanceof Date && b instanceof Date) {
    return a.getTime() === b.getTime();
  }

  // Handle Arrays
  if (Array.isArray(a) !== Array.isArray(b)) return false;

  // Get keys
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);

  if (keysA.length !== keysB.length) return false;

  // Compare keys and values recursively
  for (const key of keysA) {
    if (!keysB.includes(key)) return false;
    if (!deepCompareTenantDetails(a[key], b[key])) return false;
  }

  return true;
}

export function trimTenantnameLastWord(name: string) {
  const v = name.trim().split(" ");
  v.pop();
  return v.join(" ");
}
