import { Backdrop } from "@mui/material";
import React, { useEffect, useState } from "react";
import style from "./GuidedAgent.module.scss";
import GuidedAgentContainer from "./GuidedAgentContainer";
import { useRouter } from "next/router";
import {
  AppEvents,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { ACSCallProvider } from "@/context/ACSCallContext";
import { ACSChatProvider } from "@/context/ACSChatContext";

import GuidedSalesScreenShare from "./GuidedSalesScreenShare";
import { decryptMeetingData } from "@/utils/encryptMeetingData";
import { EncryptDataType } from "@/types/guided-sales.types";
import { useAppDispatch } from "@root/host/src/store/useStore";
import { ADD_AGENT_DATA } from "@root/host/src/store/reducer/GuidedSaleReducer";
import { SnackBarProvider } from "@/context/SnackbarContext";
import { AzureCommunicationTokenCredential } from "@azure/communication-common";
import { CallClient } from "@azure/communication-calling";
import { updateEventJourney } from "@root/host/src/utils/common.utils";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import { updateAgent } from "@root/host/src/store/reducer/cdcViewReducer";

// Memoize the component
const GuidedAgent = React.memo(function GuidedAgent(props: {
  userType: string;
  currentStep: number;
  setCurrentStep: (data: number) => void;
  env: { [key: string]: string | undefined } | null;
  setIsGuidedSalesAgentEnabled: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const router = useRouter();
  const { guidedSaleId, eventId } = router.query;
  const [threadId, setThreadId] = useState("");
  const dispatch = useAppDispatch();
  const [minimizeVideoPannel, setMinimiseVideoScreen] = useState(false);
  const [screenSharing, setScreenSharing] = useState(false);

  const startScreenShareHandler = () => {
    setScreenSharing(true);
    setMinimiseVideoScreen(true);
  };
  const stopScreenShareHandler = () => {
    setScreenSharing(false);
    setMinimiseVideoScreen(false);
  };

  useEffect(() => {
    const reset = async () => {
      localStorage.removeItem("isContinueShopping");
      localStorage.removeItem("CurrentSelectedPatient");
      props.setCurrentStep(-1);
      setScreenSharing(false);
      const eventId = localStorage.getItem("GuidedSalesEventId");
      if (eventId) {
        const captchaToken = await fetchRecaptchaToken(
          "Update_Guided_Sales_Event"
        );
        const threadId = localStorage.getItem("MessageThreadId");
        updateEventJourney(
          {
            EventId: +eventId,
            IsCallEnded: true,
            ThreadId: threadId || "",
            IsCallEndedByAgent: props.userType !== USER_TYPE.ASSOCIATE,
          },
          captchaToken
        );
      }
      if (props.userType === USER_TYPE.ASSOCIATE) {
        dispatch(updateAgent(false));
      }
      localStorage.removeItem("GuidedSalesEventId");
      if (router.pathname !== "/") {
        router.replace("/");
      }
    };
    window.addEventListener(AppEvents.CALL_DISCONNECTED, reset);
    window.addEventListener(AppEvents.CALL_CANCEL_BY_AGENT, reset);

    return () => {
      window.removeEventListener(AppEvents.CALL_DISCONNECTED, reset);
      window.removeEventListener(AppEvents.CALL_CANCEL_BY_AGENT, reset);
    };
  }, [router, screenSharing]);

  useEffect(() => {
    if (threadId) {
      localStorage.setItem("MessageThreadId", threadId);
      props.setCurrentStep(2);
    }
  }, [threadId]);

  useEffect(() => {
    if (eventId) {
      localStorage.setItem("GuidedSalesEventId", eventId as string);
    }
    if (guidedSaleId && props.userType === USER_TYPE.ASSOCIATE) {
      const data = decryptMeetingData(guidedSaleId as string);
      const meetingData = JSON.parse(data) as EncryptDataType;
      dispatch(ADD_AGENT_DATA(meetingData));
      setThreadId(meetingData.threadId);
      router.replace("/");
    }
  }, [guidedSaleId, eventId]);

  const getCallStatus = async (token: string, callId: string) => {
    try {
      const client = new CallClient();
      const tokenCredential = new AzureCommunicationTokenCredential(token);
      const callAgent = await client.createCallAgent(tokenCredential);
    } catch (err) {}
  };

  useEffect(() => {
    const acsToken = localStorage.getItem("acs-token");
    const callId = localStorage.getItem("acs-call-id");
    if (acsToken && callId) {
      getCallStatus(acsToken, callId);
    }
  }, []);

  useEffect(() => {
    window.addEventListener(
      AppEvents.GUIDED_SALES_START_SCREEN_SHARE,
      startScreenShareHandler
    );
    window.addEventListener(
      AppEvents.GUIDED_SALES_STOP_SCREEN_SHARE,
      stopScreenShareHandler
    );

    return () => {
      window.removeEventListener(
        AppEvents.GUIDED_SALES_START_SCREEN_SHARE,
        startScreenShareHandler
      );
      window.removeEventListener(
        AppEvents.GUIDED_SALES_STOP_SCREEN_SHARE,
        stopScreenShareHandler
      );
    };
  }, [screenSharing]);

  return (
    <>
      <Backdrop
        open={screenSharing as boolean}
        className={style.screenSharingBackdrop}
      ></Backdrop>
      <SnackBarProvider>
        <div
          className={`${style.GuidedAgent} ${
            screenSharing && style.ScreenShareForTablet
          }`}
        >
          {props.currentStep !== -1 && (
            <ACSCallProvider>
              <ACSChatProvider messageThreadId={threadId as string} env={props.env}>
                <GuidedAgentContainer
                  currentStep={props.currentStep}
                  setCurrentStep={props.setCurrentStep}
                  userType={props.userType}
                  env={props.env}
                  screenSharing={screenSharing}
                  minimizeVideoPannel={minimizeVideoPannel}
                  setMinimiseVideoScreen={setMinimiseVideoScreen}
                  setIsGuidedSalesAgentEnabled={
                    props.setIsGuidedSalesAgentEnabled
                  }
                />
              </ACSChatProvider>
            </ACSCallProvider>
          )}
        </div>
        {props.currentStep !== -1 && (
          <GuidedSalesScreenShare
            screenSharing={screenSharing}
            minimizeVideoPannel={minimizeVideoPannel}
          />
        )}
      </SnackBarProvider>
    </>
  );
});

export default GuidedAgent;
