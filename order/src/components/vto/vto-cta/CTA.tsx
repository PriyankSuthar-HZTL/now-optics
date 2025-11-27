import { FunctionComponent, ReactNode } from "react";
import styles from "./cta.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

interface IVTOCTA {
  action: () => void;
  children: ReactNode;
  inverse?: boolean;
}
export function VTOCTA({
  action,
  children,
  inverse = false,
}: IVTOCTA): JSX.Element {
  return (
    <button
      className={inverse ? styles["cta_variant"] : styles.cta}
      tabIndex={0}
      onClick={() => action()}
      aria-label={children as string}
    >
      {children}
      <span>
        <IconSVG
          width="8"
          height="11"
          viewBox="0 0 10 15"
          fill="none"
          name="arrow_right"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </span>
    </button>
  );
}
