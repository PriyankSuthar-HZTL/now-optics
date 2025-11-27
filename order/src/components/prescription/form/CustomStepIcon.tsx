import { Box, StepIcon } from "@mui/material";
import { customStepIconProps } from "@/types/Prescription.types";
import style from "./Form.module.scss";

const CustomStepIcon = (props: customStepIconProps) => {
  const { active, completed } = props;

  return (
    <StepIcon
      icon={
        active || completed ? (
          <Box className={style.activeIcon}>
            <Box className={style.activeIconInner}></Box>
          </Box>
        ) : (
          <Box className={style.inactiveIcon}></Box>
        )
      }
    />
  );
};

export default CustomStepIcon;
