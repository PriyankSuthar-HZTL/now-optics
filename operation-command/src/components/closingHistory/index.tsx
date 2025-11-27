import { SnackBarProvider } from "@/context/SnackbarContext";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import style from "./ClosingHistory.module.scss";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect } from "react";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import { CLOSING_HISTORY_BREADCRUMB_LINK } from "@/constants/ClosingHistory.constants";
import ClosingHistoryTable from "./ClosingHistoryTable";
import { useAppSelector } from "@root/host/src/store/useStore";
import { useRouter } from "next/router";
import usePermission from "@root/host/src/hooks/usePermission";
import { Permission } from "@/constants/operationCommand-permission.constant";

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;
const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const ClosingHistory = () => {
  usePermission({
    PAGE: Permission.CLOSING_HISTORY.PAGE,
    TABS: []
  })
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
      <div className={style.closingWrapper}>
        <Breadcrumb
          links={CLOSING_HISTORY_BREADCRUMB_LINK}
          data-testid="import-breadCrumb"
        />{" "}
        <div className={style.closingHistoryWrapper}>
          <ClosingHistoryTable />
        </div>
      </div>
    </SnackBarProvider>
  );
};

export default ClosingHistory;
