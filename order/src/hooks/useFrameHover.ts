import React from "react";
import {useIntersectionObserver,IntersectionObserverParams} from "@root/host/src/hooks/use-intersection-observer";
import { useFramesItemContext } from "@/contexts/Frames/frameContext";

const INITIAL_VISIBILITY_DELAY = 1000;

export const useFrameHover = (
  observerParams: IntersectionObserverParams,
): boolean | null => {
  const { doUseHoverBasedOnResize, doUseFrontImage } = useFramesItemContext();
  const [doDelay, setDoDelay] = React.useState<boolean>(true);

  React.useEffect(() => {
    if (!doDelay || !doUseHoverBasedOnResize) return;

    let timeout: NodeJS.Timeout;
    timeout = setTimeout(() => setDoDelay(false), INITIAL_VISIBILITY_DELAY);
    return () => clearTimeout(timeout);
  }, [doDelay, doUseHoverBasedOnResize]);

  const { elementRef, entry, observer } =
    useIntersectionObserver(observerParams);

  React.useEffect(() => {
    if (!observer || !elementRef.current) return;

    if (doUseHoverBasedOnResize) observer.observe(elementRef.current);
    else observer.unobserve(elementRef.current);
  }, [doUseHoverBasedOnResize, observer, elementRef.current]);

  if (!doUseHoverBasedOnResize || doDelay) return null;
  if (doUseFrontImage) return false;

  return entry?.isIntersecting || false;
};
