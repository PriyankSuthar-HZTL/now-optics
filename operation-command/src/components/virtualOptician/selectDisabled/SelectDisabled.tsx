import React from "react";
import styles from "./SelectDisabled.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import Image from "next/image";
import arrowDown1 from "@root/assets/Images/icons/arrow-down.svg";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

export interface SelectDisabledDTO {
  value: null | string | number;
}

function SelectDisabled(props: SelectDisabledDTO) {
  const { value } = props;
  return (
    <div className={styles.customSelectDisabled}>
      <input type="text" value={value ? value : "Select"} disabled />
      <span className={styles.dropdownIcon}>
        <Image
          src={arrowDown1}
          width={12}
          height={7}
          alt={"arrow-down"}
          className={styles.selectIconStyle}
          {...props}
        />
      </span>
    </div>
  );
}

export default SelectDisabled;
