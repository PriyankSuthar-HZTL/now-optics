import { Box, Typography, Link } from "@mui/material";
import React, { useState } from "react";
import styles from "./AlertMessaages.module.scss";
export interface AlertMessagesPropsDTO {
  messageArray: string[];
  showCompactVersion: boolean;
}

export const AlertMessages = (props: AlertMessagesPropsDTO) => {
  const [seeMore, setSeeMore] = useState<boolean>(false);

  const { messageArray, showCompactVersion } = props;
  let alertsMessageArray = messageArray?.map((alert: string, index: number) => {
    return (
      <>
        <Typography key={index}>
          {alert}
          {showCompactVersion && index == 0 && messageArray?.length > 1 && (
            <Link
              onClick={() => setSeeMore(!seeMore)}
              className={styles.seeMoreLink}
            >
              {!seeMore ? "See more" : "See less"}
            </Link>
          )}
        </Typography>
        <br />
      </>
    );
  });

  if (showCompactVersion && !seeMore && alertsMessageArray?.length > 1) {
    alertsMessageArray = alertsMessageArray?.slice(0, 1);
  }

  return (
    <Box className={styles.alertsContentWrapper}>{alertsMessageArray}</Box>
  );
};
