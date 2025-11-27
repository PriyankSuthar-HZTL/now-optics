import axios from "axios";
import { CommonUrlConstants } from "@/constants/common.url.constants";
import { ITenantDetails } from "@/types/tenant.types";
import { HeaderConfig } from "@/config/headerConfig";
import { tenantDetailsFormatFromAPI } from "@/utils/tenant.utils";

export async function getTenantDetailsService(
  tenantOrigin: string,
  count = 0
): Promise<ITenantDetails | null> {
  try {
    if (!tenantOrigin?.trim()) {
      return null;
    }
    const { data: res } = await axios.get(
      CommonUrlConstants.TENANT_DETAILS_API,
      { headers: { ...HeaderConfig(false).headers, Origin: tenantOrigin } }
    );

    return tenantDetailsFormatFromAPI(res.Result);
  } catch (e: any) {
    if (count < 2) {
      return await getTenantDetailsService(tenantOrigin, count + 1);
    } else {
      console.error("Error fetching tenant details:", e.message || e);
      return null;
    }
  }
}
