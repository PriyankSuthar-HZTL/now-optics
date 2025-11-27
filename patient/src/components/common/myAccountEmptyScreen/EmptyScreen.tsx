import * as React from "react";
import { Box, Button, Typography } from "@mui/material";
import { MyAccountEmptyScreenDTO } from "@root/patient/src/types/MyAccount.types";
import style from "./EmptyScreen.module.scss";
export const EmptyScreen = (props: MyAccountEmptyScreenDTO) => {
  return (
    <Box className={style.emptyScreenWrapper} data-testid="empty-screen">
      <Typography className={style.message}>{props.message}</Typography>
      {props.actions && (
        <Box className={style.actions}>
          <Button
            className={style.actionBtn}
            onClick={() => props.buttonAction1 && props.buttonAction1()}
          >
            {props.actions && props.button1Text}
          </Button>
          <Button
            className={style.actionBtn}
            onClick={() => props.buttonAction2 && props.buttonAction2()}
          >
            {props.actions && props.button2Text}
          </Button>
        </Box>
      )}
    </Box>
  );
};
