import React, { FunctionComponent } from "react";

import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import dynamic from "next/dynamic";
import { linksTransfer } from "@/constants/contactLensCalculator.constants";
import style from "./ContactLensCalculator.module.scss";
import ContactLensCalculator from "./ContactLensCalculator";

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const ContactLensCalc = () => {
  const loading = useAxiosLoader();
  return (
    <div>
      <SnackBarProvider>
        <BackdropLoader openLoader={loading} />
        <Breadcrumb links={linksTransfer} />
        <div className={style.ContactLensCalcWrapper}>
          <h2 className={`iris_table_heading`}>Contact Lens Calculator</h2>
          <ContactLensCalculator />
        </div>
      </SnackBarProvider>
    </div>
  );
};

export default ContactLensCalc;
