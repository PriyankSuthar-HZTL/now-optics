import React from "react";
import { Typography, Button } from "@mui/material";

import { RingCentralCallNotiItemDTO } from "../../../../host/src/types/ringCentral.types";
import { RING_CENTRAL_NOTIFICATION_TEXT } from "@/constants/ringCentral.constants";
import { removeISDCode } from "@/utils/commonUtils";
import { formatPhoneNumber } from "@root/host/src/utils/common.utils";
import style from "./RingCentralCallNotification.module.scss";

const RCCallNotificationStackItem = (props: RingCentralCallNotiItemDTO) => {
  const { ringCentralDataItem, handleAcceptClick } = props;

  const getNumber = (phoneNumber: string) => {
    let formatedPhoneNo = removeISDCode(phoneNumber);
    return formatPhoneNumber(formatedPhoneNo, false);
  };

  const notificationMessage = RING_CENTRAL_NOTIFICATION_TEXT.replace(
    "{0}",
    getNumber(ringCentralDataItem.PhoneNumber)
  );

  return (
    <div className={style.callNotiStackItem}>
      <Typography className={`${style.callNotiMessage} modal-message-drag`}>
        {notificationMessage}
      </Typography>
      <Button
        size="small"
        onClick={() => handleAcceptClick(ringCentralDataItem.Id as number)}
        className={style.snackAcceptButton}
      >
        Accept
      </Button>
    </div>
  );
};

export default RCCallNotificationStackItem;
