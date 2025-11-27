import React from "react";
import styles from "./CustomButton.module.scss";
import { Button } from "@mui/material";
import {
  Buttontype,
  CustomButtonPropsDTO,
} from "../../../types/appointments.types";

const CustomButton = (props: CustomButtonPropsDTO) => {
  const { clickHandler, buttonLabel, customClass, buttonType } = props;

  if (buttonType === Buttontype.Primary) {
    return (
      <div className={styles.buttonWrapper}>
        <Button
          className={`${styles.primaryButton} ${customClass}`}
          onClick={clickHandler}
        >
          {buttonLabel}
        </Button>
      </div>
    );
  }
  return (
    <div className={styles.buttonWrapper}>
      <Button
        className={`${styles.secondaryButton} ${customClass}`}
        onClick={clickHandler}
      >
        {buttonLabel}
      </Button>
    </div>
  );
};

export default CustomButton;
