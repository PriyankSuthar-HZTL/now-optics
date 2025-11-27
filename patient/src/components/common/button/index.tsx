import { ButtonProps } from "@/types/Patient.types";
import styles from "./Button.module.scss";
import { FunctionComponent } from "react";

const Button: FunctionComponent<ButtonProps> = ({ value, onClick }) => {
  return <a className={styles.button} onClick={onClick}>{value}</a>;
};

export default Button;
