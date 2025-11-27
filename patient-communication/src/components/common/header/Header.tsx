import React from "react";
import { HeaderProps } from "@/types/patientCommunication.types";
import styles from "./Header.module.scss";

function Header(props: HeaderProps) {
  return (
    <div className={`${styles.root} ${props.showBorder && styles.border}`}>
      <span>{props.title}</span>
    </div>
  );
}

export default Header;
