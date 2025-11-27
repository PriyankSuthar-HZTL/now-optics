import style from "./Closing.module.scss";
import { BreadcrumbProps } from "../../../../host/src/types/Breadcrumb.types";


import { CLOSING_BREADCRUMB_LINK } from "@/constants/Closing.constants";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect } from "react";
import { ClosingTable } from "./ClosingTable";
import { SnackBarProvider } from "@/context/SnackbarContext";
import useAxiosLoader from "@/hooks/useAxiosLoader";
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

const Closing = () => {
  usePermission({PAGE: Permission.CLOSING.PAGE, TABS: []})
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
          links={CLOSING_BREADCRUMB_LINK}
          data-testid="import-breadCrumb"
        />{" "}
        <div className={style.closingTableWrapper}>
          <h2 className={`iris_table_heading ${style.closingHeading}`}>
            Closing
          </h2>
          <ClosingTable viewMode={false} />
        </div>
      </div>
    </SnackBarProvider>
  );
};
export default Closing;
