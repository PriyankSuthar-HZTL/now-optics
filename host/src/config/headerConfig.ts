import { getTenantDetails } from "../utils/tenant.utils";
import { getSessionDetails } from "../utils/session.utils";
import { AxiosRequestConfig } from "axios";

export function HeaderConfig(isTenantIdRequired = true, tenantId?: number) {
  let token;

  if (typeof window !== "undefined") {
    const session = getSessionDetails()
      ? JSON.parse(getSessionDetails() as string)
      : "";
    token = session?.user?.accessToken;
  }
  const config: AxiosRequestConfig | any = {
    headers: {
      "Content-Type": "application/json",
      "api-key": process.env.NEXT_PUBLIC_SUBSCRIPTION_KEY,
      ...(token && { Authorization: `Bearer ${token}` }),
      ...(isTenantIdRequired
        ? {
            "X-TenantId":
              tenantId !== undefined ? tenantId : getTenantDetails().tenantId,
          }
        : {}),
    },
  };
  return config;
}
