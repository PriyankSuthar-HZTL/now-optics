import React from "react";

const DISPLAY_TIME = 5000;

interface Return {
    isVisible: boolean;
    displayControls: () => void;
}

export const useControlsVisibility = (): Return => {
    const [isVisible, setIsVisible] = React.useState<boolean>(true);

    const displayControls = (): void => setIsVisible(true);
    const hideControls = (): void => setIsVisible(false);

    React.useEffect(() => {
        let timeout: NodeJS.Timeout;
        if (isVisible) timeout = setTimeout(hideControls, DISPLAY_TIME);

        return () => clearTimeout(timeout);
    }, [isVisible]);

    return { isVisible, displayControls };
};
