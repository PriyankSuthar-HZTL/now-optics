import useAxiosLoader from "@/hooks/useAxiosLoader";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import { FunctionComponent, useEffect } from "react";
import dynamic from "next/dynamic";
import StagingBinView from "./StagingBinView";
import { useRouter } from "next/router";

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
    ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

export default function StaginBinViewIndex() {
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
                <StagingBinView />
            </SnackBarProvider>
    );
}