import React, { FunctionComponent, useEffect } from 'react'

import JobTransfer from './JobTransfer'
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import useAxiosLoader from '@/hooks/useAxiosLoader';
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import dynamic from "next/dynamic";
import { linksTransfer } from "@/constants/jobTracking.constants";
import { useRouter } from 'next/router';
const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
    ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
    ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;
const JobTransferM = () => {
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
        <div>
            <SnackBarProvider>
                <BackdropLoader openLoader={loading} />
                <Breadcrumb links={linksTransfer} />
                <JobTransfer />
            </SnackBarProvider>
        </div>
    )
}

export default JobTransferM;