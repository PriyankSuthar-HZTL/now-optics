import React, { FunctionComponent, useEffect } from 'react'
import UpdateStatus from './UpdateStatus'
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import useAxiosLoader from '@/hooks/useAxiosLoader';
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import dynamic from "next/dynamic";
import { links } from "@/constants/jobTracking.constants";
import { useRouter } from 'next/router';
const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const JobStatus = () => {
  const router = useRouter();

  useEffect(() => {
    const checkCDCView = Boolean(
        Number(localStorage?.getItem("isCDCUser"))
    );
    if (!checkCDCView) {
        router.push("/");
    }
}, [
    typeof window !== "undefined" && localStorage?.getItem("isCDCUser")
]);
  const loading = useAxiosLoader();
  return (
    <SnackBarProvider>
      <BackdropLoader openLoader={loading} />
      <Breadcrumb links={links} />
      <UpdateStatus />
    </SnackBarProvider>
  )
}

export default JobStatus;