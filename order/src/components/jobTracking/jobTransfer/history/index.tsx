import React, { FunctionComponent, useEffect } from 'react'

import History from './History'
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import useAxiosLoader from '@/hooks/useAxiosLoader';
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import dynamic from "next/dynamic";
import { linksTransferHistory } from "@/constants/jobTracking.constants";
import { useRouter } from "next/router";
const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
    ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
    ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;
const HistoryM = () => {
  const router = useRouter();

  useEffect(() => {
    const checkCDCView = Boolean(Number(localStorage?.getItem("isCDCUser")));
    if (!checkCDCView) {
      router.push("/");
    }
  }, [typeof window !== "undefined" && localStorage?.getItem("isCDCUser")]);
  const loading = useAxiosLoader();

  const getBreadCrumbLinks = () => {
    let links;
    if (router.query?.batchId) {
      links = [
        ...linksTransferHistory,
        {
          label: `${router.query.batchId}`.toLowerCase(),
          href: `/job-tracking/job-transfer/history?batchId=${router.query.batchId}`,
        },
      ];
    } else {
      links = linksTransferHistory;
    }
    return links;
  };
  return (
    <div>
      <SnackBarProvider>
        <BackdropLoader openLoader={loading} />
        <Breadcrumb links={getBreadCrumbLinks() as any} />
        <History />
      </SnackBarProvider>
    </div>
  );
};

export default HistoryM;
