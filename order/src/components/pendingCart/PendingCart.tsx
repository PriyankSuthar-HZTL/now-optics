import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import style from "./PendingCart.module.scss";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect } from "react";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import { PENDING_CART_BREADCRUMB_LINKS } from "@/constants/pendingCart.constants";
import PendingCartTable from "./PendingCartTable";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { useAppSelector } from "@root/host/src/store/useStore";
import { useRouter } from "next/router";

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;
const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const PendingCart = () => {
  const loading = useAxiosLoader();
  const router = useRouter();
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  useEffect(() => {
    if (isCDC) {
      router.push("/");
    }
  }, [isCDC]);
  return (
    <SnackBarProvider>
      <BackdropLoader openLoader={loading} />
      <div>
        <Breadcrumb
          links={PENDING_CART_BREADCRUMB_LINKS}
          data-testid="import-breadCrumb"
        />{" "}
        <div className={style.pendingCartWrapper}>
          <PendingCartTable />
        </div>
      </div>
    </SnackBarProvider>
  );
};
export default PendingCart;
