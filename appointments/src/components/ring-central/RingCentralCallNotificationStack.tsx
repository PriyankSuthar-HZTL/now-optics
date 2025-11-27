import React from "react";
import { Stack } from "@mui/material";
import Draggable from "react-draggable";

import { RingCentralCallNotiItemsDTO } from "../../../../host/src/types/ringCentral.types";
import RCCallNotificationStackItem from "./RCCallNotificationStackItem";
import style from "./RingCentralCallNotification.module.scss";

const RingCentralCallNotificationStack = (
  props: RingCentralCallNotiItemsDTO
) => {
  const { ringCentralData, handleAcceptClick } = props;

  return (
    <Draggable
      handle={".modal-message-drag"}
      bounds="body"
      cancel={style.modalBody}
    >
      <div className={style.ringCentralCallNotiWrapper}>
        <Stack
          direction="column"
          spacing={0.5}
          className={style.callNotificationStack}
        >
          {ringCentralData?.map((item) => (
            <RCCallNotificationStackItem
              handleAcceptClick={handleAcceptClick}
              ringCentralDataItem={item}
              key={item.Id}
            />
          ))}
        </Stack>
      </div>
    </Draggable>
  );
};

export default RingCentralCallNotificationStack;
