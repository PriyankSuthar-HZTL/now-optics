import React from "react";
import styles from "./CustomButton.module.scss";
import { Button } from "@mui/material";
import {
  ButtonType,
  CustomButtonPropsDTO,
} from "../../../../types/scheduler.types";

const CustomButton = (props: CustomButtonPropsDTO) => {
  const { clickHandler, buttonLabel, customClass, buttonType } = props;

  if (buttonType === ButtonType.Primary) {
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
