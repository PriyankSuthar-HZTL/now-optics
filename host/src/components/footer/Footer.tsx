import { useMediaQuery } from "@mui/material";
import FooterDesktop from "./desktop/FooterDesktop";
import FooterMobile from "./mobile/FooterMobile";
import { Constants } from "@/constants/Constants";
import { ITenantMenu } from "@/types/tenant.types";

export default function NewFooter({ menuItems }: { menuItems: ITenantMenu }) {
  const isDesktop = useMediaQuery(Constants.WINDOW_SIZE.TABLET);

  return <>{isDesktop ? <FooterDesktop menuItems={menuItems} /> : <FooterMobile menuItems={menuItems} />}</>;
}
