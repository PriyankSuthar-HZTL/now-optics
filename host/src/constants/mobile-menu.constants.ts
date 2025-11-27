// IR-2328: Added mobile menu
import { NavItem } from "@/types/Header.types";
import { ITenantMenu } from "@/types/tenant.types";

export const MOBILE_NAV_ITEMS = (menuItems: ITenantMenu): NavItem[] => {
  if (!menuItems) return [];

  const mobileMenuItems = menuItems.mobileMenuOrder.map((id: number) =>
    menuItems.commonMenu.find((item: NavItem) => item.id == id)
  );
  return [...(mobileMenuItems as NavItem[])];
};

export const MOBILE_MY_ACCOUNT_ITEMS = (menuItems: ITenantMenu): NavItem[] => {
  if (!menuItems) return [];
  return [...(menuItems.patientMenu || [])];
}

export const MODIFY_APPOINTMENT_COOKIE = "modify-appointment-flow";
