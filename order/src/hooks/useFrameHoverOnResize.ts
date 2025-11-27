import { throttle } from "@root/host/src/utils/performance.utils";
import React from "react";

/** Corresponds to medium breakpoint value in IRIS breakpoints */
const BREAKPOINT_TO_STOP_INTERSECTING = 900;
const RESIZE_THROTTLE_IN_MS = 350;

export const useFrameHoverOnResize = (): boolean => {
    const [doHover, setDoHover] = React.useState<boolean>(false);

    React.useEffect(() => {
        const activateHoverBasedOnResize = throttle(
            () => setDoHover(window.innerWidth < BREAKPOINT_TO_STOP_INTERSECTING),
            RESIZE_THROTTLE_IN_MS,
        );

        activateHoverBasedOnResize();
        window.addEventListener("resize", activateHoverBasedOnResize);
        return () =>
            window.removeEventListener("resize", activateHoverBasedOnResize);
    }, []);

    return doHover;
};
