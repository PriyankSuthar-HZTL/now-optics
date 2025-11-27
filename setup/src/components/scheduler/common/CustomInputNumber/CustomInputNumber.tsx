import { Box, IconButton } from "@mui/material";
import Image from "next/image";
import React from "react";

import arrowUpIcon from "../../../../../../assets/Images/icons/arrowUpIconFilled.svg";
import arrowDownIcon from "../../../../../../assets/Images/icons/arrowDownIconFilled.svg";
import styles from "./CustomInputNumber.module.scss";
import { CustomInputNumberPropsDTO } from "../../../../types/scheduler.types";

const CustomInputNumber = (props: CustomInputNumberPropsDTO) => {
  const { maxValue, minValue, onChange, value, setValueHandler, disabled } =
    props;

  const handleIncrease = () => {
    if (!!maxValue && maxValue > value && setValueHandler) {
      setValueHandler(value + 1);
    }
  };

  //TODO: Incase we don't want user to able to type the value less and greater values with min and max.

  //   const onChangeHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
  //     let newValue = Number(event.target.value);
  //     if (
  //       !!maxValue &&
  //       maxValue >= newValue &&
  //       !!minValue &&
  //       minValue <= newValue &&
  //       onChange
  //     ) {
  //       onChange(newValue);
  //     }
  //   };

  const handleDecrease = () => {
    if (!!minValue && minValue < value && setValueHandler) {
      setValueHandler(value - 1);
    }
  };

  return (
    <Box className={styles.inputNumberWrapper}>
      <Box className={styles.valueText}>
        <input
          value={value}
          type="number"
          max={maxValue}
          min={minValue}
          onChange={onChange}
          disabled={disabled}
        />
      </Box>
      <Box className={styles.buttonsWrapper}>
        <IconButton onClick={handleIncrease} disabled={disabled}>
          <Image src={arrowUpIcon} width={8} height={8} alt="arrow-up" />
        </IconButton>
        <IconButton onClick={handleDecrease} disabled={disabled}>
          <Image src={arrowDownIcon} width={8} height={8} alt="arrow-down" />
        </IconButton>
      </Box>
    </Box>
  );
};

export default CustomInputNumber;
