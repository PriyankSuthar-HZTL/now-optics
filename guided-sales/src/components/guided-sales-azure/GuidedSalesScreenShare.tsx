import React from "react";
import style from "./GuidedAgent.module.scss";

interface Props {
  screenSharing: boolean;
  minimizeVideoPannel: boolean;
}

function GuidedSalesScreenShare({ screenSharing, minimizeVideoPannel }: Props) {
  return (
    <div
      id="screen-share-container"
      className={
        minimizeVideoPannel
          ? `${style.screenShare} ${style.screenMaximize}`
          : `${style.screenShare} ${style.screenMinimize}`
      }
      style={{ visibility: screenSharing ? "visible" : "hidden" }}
    >
      <div id="screen-subscriber-content"></div>
    </div>
  );
}

export default GuidedSalesScreenShare;
