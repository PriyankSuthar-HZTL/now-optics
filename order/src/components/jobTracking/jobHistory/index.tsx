import React, { FunctionComponent, useEffect } from 'react'

import JobHistory from './JobHistory'
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import useAxiosLoader from '@/hooks/useAxiosLoader';
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import dynamic from "next/dynamic";
import { linksHistory } from "@/constants/jobTracking.constants";
import { useRouter } from 'next/router';
const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
    ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
    ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;
const JobHistoryM = () => {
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
                <Breadcrumb links={linksHistory} />
                <JobHistory />
            </SnackBarProvider>
        </div>
    )
}

export default JobHistoryM;