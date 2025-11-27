import Five9 from "./Five9";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import { five9DTO } from "@/types/five9.type";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import dynamic from "next/dynamic";
import {FunctionComponent} from "react";
const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
    ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;
export default function Support(props: five9DTO) {
    const loading = useAxiosLoader();
    return (
        <SnackBarProvider>
            <BackdropLoader openLoader={loading} />
            <Five9 {...props} />
        </SnackBarProvider>
    );
}