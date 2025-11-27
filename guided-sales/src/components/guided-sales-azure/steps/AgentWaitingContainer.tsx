import { Box, Button, Typography } from "@mui/material";
import React, { FunctionComponent } from "react";
import style from "../GuidedAgent.module.scss";
import { useACSCall } from "@/context/ACSCallContext";
import {updateEventJourney} from "@root/host/src/utils/common.utils";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { ImageUrlConstants } from "@root/host/src/constants/image.url.constants";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

interface Props {
  currentStep: number;
  setCurrentStep: (data: number) => void;
  setIsGuidedSalesAgentEnabled: React.Dispatch<React.SetStateAction<boolean>>;
}

function AgentWaitingContainer(props: Props) {
  const { incomingCall, acceptIncomingCall, setIsCallAccepted } = useACSCall();
  const { fetchRecaptchaToken } = useRecaptchaToken();

  const acceptCall = async (withCamera: boolean) => {
    setIsCallAccepted(true);
    const acceptClenUp = await acceptIncomingCall(withCamera);
    const eventId = localStorage.getItem("GuidedSalesEventId");
    if (eventId) {
      const captchaToken = await fetchRecaptchaToken(
        "Update_Guided_Sales_Event"
      );
      updateEventJourney({ EventId: +eventId, IsCallStarted: true }, captchaToken);
    }

    return acceptClenUp;
  };

  return (
    <Box className={style.WaitingRoomContainer}>
      <Box className={style.WaitingRoomHeader}>
        <img
          className={style.personImage}
          src={ImageUrlConstants.AI_CHATBOT.LIVE_CAMERA_ICON}
          width={97}
          height={97}
          alt="camera"
        />
        <Button
          className={style.closeButton}
          sx={{ minWidth: "0px" }}
          onClick={() => {
            props.currentStep > -1
              ? props.setCurrentStep(-1)
              : props.setCurrentStep(0);
            props.setIsGuidedSalesAgentEnabled(false);
          }}
        >
          <IconSVG
            width="12"
            height="12"
            viewBox="0 0 16 16"
            fill="#ff6200"
            name="arrow_thin_left"
          />
          <span className={style.backText}>BACK</span>
        </Button>
        <Typography className={style.title}>
          The Eye Care Specialist will be live on camera
        </Typography>
      </Box>
      <Box className={style.WaitingRoomContent}>
        <Typography className={style.subTitle}>
          Do you want to be on Camera?
        </Typography>
        <div className={style.WaitingRoomAction}>
          <Button
            className={style.ignoreButton}
            disabled={!incomingCall}
            onClick={() => acceptCall(false)}
          >
            No
          </Button>
          <Button
            className={style.acceptButton}
            disabled={!incomingCall}
            onClick={() => acceptCall(true)}
          >
            Yes
          </Button>
        </div>
      </Box>
    </Box>
  );
}

export default AgentWaitingContainer;
