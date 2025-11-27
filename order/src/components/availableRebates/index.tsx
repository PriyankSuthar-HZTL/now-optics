import React, { FunctionComponent } from "react";

import AvailableRebates from "./AvailableRebates";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import dynamic from "next/dynamic";
import { linksTransfer } from "@/constants/availableRebates.constants";
import style from "./AvailableRebates.module.scss";

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const AvailableRebatesM = () => {
  const loading = useAxiosLoader();
  return (
    <div>
      <SnackBarProvider>
        <BackdropLoader openLoader={loading} />
        <Breadcrumb links={linksTransfer} />
        <div className={style.AvailableRebateWrapper}>
          <h2 className={`iris_table_heading`}>
            Available Contact Lens Rebates
          </h2>
          <AvailableRebates />
        </div>
      </SnackBarProvider>
    </div>
  );
};

export default AvailableRebatesM;
