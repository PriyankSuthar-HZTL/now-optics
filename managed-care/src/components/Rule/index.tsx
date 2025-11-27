import dynamic from "next/dynamic";
import React, { FunctionComponent } from "react";
import { SnackBarProvider } from "../../contexts/Snackbar/SnackbarContext";
import useAxiosLoader from "../../hooks/useAxiosLoader";

import Rule from "./Rule";

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
    ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

function RuleIndex() {
    const loading = useAxiosLoader();
    return (
            <SnackBarProvider>
                <BackdropLoader openLoader={loading} />
                <Rule />
            </SnackBarProvider>
    );
}

export default RuleIndex;
