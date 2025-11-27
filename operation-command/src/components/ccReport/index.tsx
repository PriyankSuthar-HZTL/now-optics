import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect } from "react";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import style from "./CCReport.module.scss";
import { CC_REPORT_BREADCRUMB_LINKS } from "@/constants/CCReport.constants";
import CCReport from "./CCReportParentTable";
import { useRouter } from "next/router";
import { useAppSelector } from "@root/host/src/store/useStore";
import { Permission } from "@/constants/operationCommand-permission.constant";
import usePermission from "@root/host/src/hooks/usePermission";

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const CCReportIndex = () => {
  usePermission({ PAGE: Permission.CC_REPORT.PAGE, TABS: [] });
  const router = useRouter();
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  useEffect(() => {
    if (isCDC) {
      router.push("/");
    }
  }, [isCDC]);

  return (
    <SnackBarProvider>
      <div>
        <Breadcrumb
          links={CC_REPORT_BREADCRUMB_LINKS}
          data-testid="import-breadCrumb"
        />
        <div className={style.ccReportWrapper}>
          <CCReport />
        </div>
      </div>
    </SnackBarProvider>
  );
};
export default CCReportIndex;
