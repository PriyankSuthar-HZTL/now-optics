import { FunctionComponent, memo } from "react";
import styles from "./Checkbox.module.scss";
import { CheckboxProps } from "@/types/BaseInput.types";
import CheckMarkIcon from "@root/assets/Images/icons/checkmark.svg";
import Image from "next/image";

const Checkbox: FunctionComponent<CheckboxProps> = ({
  id,
  label,
  checked,
  handleChange,
  name,
  className
}) => {
  return (
    <div className={`${styles.checkboxContainer} ${className}`}>
      <label htmlFor={id}>
        {checked && (
          <Image src={CheckMarkIcon} height={10} width={10} alt="check icon" />
        )}
      </label>
      <p className={styles.checkBoxLabel}>{label}</p>
      <input
        type={"checkbox"}
        checked={checked}
        id={id}
        onChange={(e) => handleChange()}
        name={name}
      />
    </div>
  );
};

export default memo(Checkbox);
