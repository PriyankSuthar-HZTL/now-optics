import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import dynamic from "next/dynamic";
import { FunctionComponent } from "react";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import PendingWebOrder from "./PendingWebOrder";
import { PENDING_WEB_ORDER_BREADCRUMB_LINKS } from "@/constants/pendingWebOrder.constants";
import style from "./PendingWebOrder.module.scss";
const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const PendingCart = () => {
  return (
    <SnackBarProvider>
      <div>
        <Breadcrumb
          links={PENDING_WEB_ORDER_BREADCRUMB_LINKS}
          data-testid="import-breadCrumb"
        />
        <div className={style.pendingWebOrderWrap}>
          <PendingWebOrder />
        </div>
      </div>
    </SnackBarProvider>
  );
};
export default PendingCart;
