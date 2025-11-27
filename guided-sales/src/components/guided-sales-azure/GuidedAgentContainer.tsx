import React, { FunctionComponent, useEffect, useRef, useState } from "react";
import style from "./GuidedAgent.module.scss";
import PatientDetailForm from "./steps/PatientDetailForm";
import { Badge, Fab, styled, AlertColor } from "@mui/material";
import {
  CreateMeetingEvent,
  getCommunicationDetails,
  getEventNotification,
  getPatientOverview,
  SaveACSIdentifierAgent,
} from "@/services/guided-sales.service";
import { PatientDetailsForm } from "@/types/patient-details.types";
import VideoConferenceContainer from "./steps/VideoConferenceContainer";
import { ChatMessageReceivedEvent } from "@azure/communication-chat";
import ChatContainer from "./steps/ChatContainer";
import { useACSCall } from "@/context/ACSCallContext";
import { useACSChat } from "@/context/ACSChatContext";
import dynamic from "next/dynamic";
import { useAppDispatch, useAppSelector } from "@root/host/src/store/useStore";
import {
  GetAdvancedSearchData,
} from "@root/host/src/service/search.service";
import { selectPatientDataTypes } from "@root/host/src/types/selectPatientAssociateModal.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  AppEvents,
  GUIDED_SALES_MESSAGES,
  GUIDED_SALES_PATIENT_WAITING_TIME,
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/context/SnackbarContext";
import { isActionAllowed } from "@root/host/src/utils/rxRenewal";
import { ScheduleEntry } from "@root/host/src/types/rxRenewal.types";
import { UPDATE_AGENT_DATA } from "@root/host/src/store/reducer/GuidedSaleReducer";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import useWebSocket, { ReadyState } from "react-use-websocket";
import useAxiosLoader from "@root/host/src/hooks/useAxiosLoader";
import { updateEventJourney } from "@root/host/src/utils/common.utils";
import { getAllConfigurations } from "@root/host/src/service/common.service";
import { ImageUrlConstants } from "@root/host/src/constants/image.url.constants";

const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;
interface Props {
  currentStep: number;
  setCurrentStep: (data: number) => void;
  userType: string;
  env: { [key: string]: string | undefined } | null;
  screenSharing: boolean;
  minimizeVideoPannel: boolean;
  setMinimiseVideoScreen: (data: boolean) => void;
  setIsGuidedSalesAgentEnabled: React.Dispatch<React.SetStateAction<boolean>>;
}

const CustomBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    backgroundColor: "var(--primary-color)",
    color: "var(--tertiary-font-color)",
  },
}));

function GuidedAgentContainer({
  currentStep,
  setCurrentStep,
  userType,
  env,
  screenSharing,
  minimizeVideoPannel,
  setMinimiseVideoScreen,
  setIsGuidedSalesAgentEnabled,
}: Props) {
  const loading = useAxiosLoader();

  const { fetchRecaptchaToken } = useRecaptchaToken();
  const timerRef = useRef<any>();
  const { communicationUserId, patientId, patientName, email, phone, initialName } =
    useAppSelector((state) => state.guidedSales.data);
  const [patientDetails, setPatientDetails] = useState<PatientDetailsForm>();
  const [currentACSUserId, setCurrentACSUserId] = useState<string>();
  const [showChatContainer, setShowChatContainer] = useState(false);
  const [agentName, setAgentName] = useState("Eye Care Specialist");
  const [unReadMessageCount, setUnReadMessageCount] = useState(0);
  const [loader, setLoader] = useState(false);
  const { showSnackBar } = useSnackBar();
  const [isBusinessHours, setIsBusinessHours] = useState<boolean>(false);
  const [timingConfig, setTimingConfig] = useState<ScheduleEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useAppDispatch();
  const [multipleSearch, setMultipleSearch] = useState(false);

  const [socketUrl, setSocketUrl] = useState("");
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [reconnectAttempt, setReconnectAttempt] = useState(0);

  const [agentUnAvailable, setAgentUnAvailable] = useState(false);
  const [permissionAllowed, setPermissionAllowed] = useState(false)
  //Dynamic message state
  const [buisnessHourMessage, setBuisnessHourMessage] = useState('')
  const [ecUnavailableMessage, setecUnavailableMessage] = useState('')

  const [patientProfilePicture, setPatientProfilePicture] = useState<string | null>()

  const maxReconnectAttempts =
    env?.NEXT_PUBLIC_WEBSOCKET_RECONNECT_ATTEMPTS;
  const reconnectDelay = env?.NEXT_PUBLIC_WEBSOCKET_RECONNECT_DELAY;
  const shouldReconnectHandler = (closeEvent: WebSocketEventMap["close"]) => {
    if (reconnectAttempt < Number(maxReconnectAttempts)) {
      setReconnectAttempt((prev) => prev + 1);
      return true; // Reconnect will be attempted
    }
    return false; // Stop trying to reconnect after max attempts
  };
  const { lastMessage, readyState, sendMessage } = useWebSocket(
    socketUrl,
    {
      onOpen: () => { },
      shouldReconnect: shouldReconnectHandler,
      reconnectInterval: Number(reconnectDelay),
    },
    isConnected
  );

  const {
    initializeCommunicationgAgent,
    callAgent,
    callClientRef,
    token: callToken,
    setToken: setTokenForCall,
    agentView,
    setAgentView,
    incomingCall,
    askDevicePermission,
    callPatient,
    listenIncomingCall,
    screenSharingOn,
  } = useACSCall();

  const {
    setToken: setTokenForChat,
    initializeChat,
    messageThreadId,
    setMessageThreadId,
    initializeCommunicationThread,
    getChatThread,
    chatThreadClient,
    token: chatToken,
    chatClient,
    setChatMessages,
  } = useACSChat();

  // Chat setup part
  const getInComingMessage = (newMessage: ChatMessageReceivedEvent) => {
    if (!showChatContainer) {
      setUnReadMessageCount((count) => count + 1);
    }
    setChatMessages((prev: ChatMessageReceivedEvent[]) => [
      ...prev,
      newMessage,
    ]);
  };

  useEffect(() => {
    if (
      chatThreadClient &&
      chatClient &&
      messageThreadId &&
      (agentName || patientDetails)
    ) {
      chatClient.on("chatMessageReceived", getInComingMessage);
    }

    return () => {
      chatClient?.off("chatMessageReceived", getInComingMessage);
    };
  }, [
    chatThreadClient,
    chatClient,
    messageThreadId,
    agentName,
    patientDetails,
    showChatContainer,
  ]);

  const connectionStatus = {
    [ReadyState.CONNECTING]: "Connecting",
    [ReadyState.OPEN]: "Open",
    [ReadyState.CLOSING]: "Closing",
    [ReadyState.CLOSED]: "Closed",
    [ReadyState.UNINSTANTIATED]: "Uninstantiated",
  }[readyState];

  // TODO : added for debugging, will remove in future
  // useEffect(() => {
  //   console.log(connectionStatus, lastMessage);
  // }, [connectionStatus, lastMessage]);

  useEffect(() => {
    if (socketUrl) {
      setIsConnected(true);
    }
  }, [socketUrl]);

  const getNotificationURL = async (communicationUserId: string) => {
    const captchaToken = await fetchRecaptchaToken(
      "Guided_Sales_Event_Notification"
    );
    getEventNotification(communicationUserId, captchaToken)
      .then((resp) => {
        const data = resp.data;
        if (data && data?.url) {
          setSocketUrl(data.url);
        }
      })
      .catch((err) => {
        const message = err.response
          ? err.response.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const createEvent = async (
    communicationUserId: string,
    meetingURL: string,
    threadId: string
  ) => {
    const captchaToken = await fetchRecaptchaToken("Create_Guided_Sales_Event");
    const storeInfo = localStorage.getItem("selectedStore");
    const storeData = storeInfo ? JSON.parse(storeInfo) : null;
    const defaultStoreId = localStorage.getItem("defaultStoreId");
    CreateMeetingEvent(
      {
        eventType: "GuidedSale",
        patientId: patientDetails?.PatientId || null,
        userId: null,
        storeId: storeData ? storeData?.Id : defaultStoreId,
        patientAcsUniqueIdentifier: communicationUserId,
        patientFirstName: patientDetails?.FirstName!,
        patientEmail: patientDetails?.email!,
        patientPhoneIsd: process.env.NEXT_PUBLIC_DEFAULT_COUNTRY_CODE as string,
        patientPhone: patientDetails?.MobileNumber!,
        guidedSaleMeetingUrl: meetingURL,
        guidedSaleThreadId: threadId,
      },
      captchaToken
    )
      .then((resp) => {
        const result = resp.data?.Result;
        if (result && result?.EventId) {
          localStorage.setItem("MessageThreadId", threadId);
          localStorage.setItem("GuidedSalesEventId", result.EventId);
          getNotificationURL(communicationUserId);
        }
      })
      .catch((err) => {
        const message = err.response
          ? err.response.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  useEffect(() => {
    if (permissionAllowed) {
      if (
        chatClient &&
        !agentView &&
        currentACSUserId &&
        !messageThreadId &&
        patientDetails?.FirstName
      ) {
        initializeCommunicationThread(patientDetails, currentACSUserId)
          .then((resp) => {
            createEvent(resp.communicationUserId, resp.meetingURL, resp.threadId);
          })
          .catch((err) => {
            showSnackBar(
              ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          });
      } else if (chatClient && agentView && currentACSUserId && messageThreadId) {
        getChatThread(currentACSUserId);
      }
    }
  }, [
    chatClient,
    agentView,
    currentACSUserId,
    messageThreadId,
    patientDetails,
    permissionAllowed
  ]);

  useEffect(() => {
    if (callAgent && callClientRef.current) {
      if (agentView) {
        setCurrentStep(1);
      } else if (incomingCall) {
        timerRef.current.postMessage({ command: "stop" });
        setCurrentStep(1);
      }
    }
  }, [callAgent, callClientRef, incomingCall, agentView, timerRef]);

  useEffect(() => {
    if (callAgent && callClientRef) {
      askDevicePermission()?.then((resp) => {
        setPermissionAllowed(true)
          if (resp.video && resp.audio) {
            if (agentView && communicationUserId) {
            callPatient(communicationUserId as string)
            } else {
              listenIncomingCall();
            }
          } else {
          setPermissionAllowed(false)
          window.dispatchEvent(new Event(AppEvents.CALL_DISCONNECTED));
          if (userType === USER_TYPE.ASSOCIATE) {
            showSnackBar(GUIDED_SALES_MESSAGES.DEVICE_PERMISSION_ERROR_AGENT, SNACKBAR_COLOR_TYPE.ERROR as AlertColor)
          } else {
            showSnackBar(GUIDED_SALES_MESSAGES.DEVICE_PERMISSION_ERROR_PATIENT, SNACKBAR_COLOR_TYPE.ERROR as AlertColor)
          }
        }
      }).catch(err => {
        setPermissionAllowed(false)
        window.dispatchEvent(new Event(AppEvents.CALL_DISCONNECTED));
        if (userType === USER_TYPE.ASSOCIATE) {
          showSnackBar(GUIDED_SALES_MESSAGES.DEVICE_PERMISSION_ERROR_AGENT, SNACKBAR_COLOR_TYPE.ERROR as AlertColor)
        } else {
          showSnackBar(GUIDED_SALES_MESSAGES.DEVICE_PERMISSION_ERROR_PATIENT, SNACKBAR_COLOR_TYPE.ERROR as AlertColor)
          }
      })
    }
  }, [callAgent, callClientRef]);

  //Initialize calling agent
  useEffect(() => {
    if (callToken && currentACSUserId) {
      initializeCommunicationgAgent();
    }
  }, [callToken, currentACSUserId]);

  //Initialize chat for Agent?Patient
  useEffect(() => {
    if (chatToken) {
      initializeChat(agentView, communicationUserId as string);
    }
  }, [chatToken, communicationUserId]);

  const generateTokenForPatient = async () => {
    const captchaToken = await fetchRecaptchaToken(
      "Guided_Sales_GET_COMMUNICATION_DETAILS"
    );
    getCommunicationDetails(captchaToken)
      .then((resp) => {
        const data = resp.data?.Result;
        if(data && data?.AcsIdentifier && data?.Token) {
          setTokenForCall(data?.Token);
          setTokenForChat(data?.Token);
          setCurrentACSUserId(data?.AcsIdentifier);
          setLoader(false);
        }
      })
      .catch((error) => {
        const message =
          error && error.response?.data?.Error?.Message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const saveACSIdentifierForAgent = async (acsId: string) => {
    const captchaToken = await fetchRecaptchaToken("Save_ACS_Identifier_Agent");
    SaveACSIdentifierAgent(acsId, captchaToken)
      .then((resp) => { })
      .catch((err) => { });
  };


  const updateAgentAcceptedEventJourny = async (messageThreadId: string, eventId: string) => {
    const captchaToken = await fetchRecaptchaToken(
      "Update_Guided_Sales_Event"
    );
    updateEventJourney(
      {
        EventId: +eventId,
        IsAccepted: true,
        ThreadId: messageThreadId
      },
      captchaToken
    );
  }

  const generateTokenForAgent = async () => {
    const captchaToken = await fetchRecaptchaToken(
      "Guided_Sales_GET_COMMUNICATION_DETAILS"
    );
    getCommunicationDetails(captchaToken)
      .then((resp) => {
        const data = resp.data?.Result;
        if(data && data?.AcsIdentifier && data?.Token) { 
          setTokenForCall(data?.Token);
          setTokenForChat(data?.Token);
          setCurrentACSUserId(data?.AcsIdentifier);
          saveACSIdentifierForAgent(data?.AcsIdentifier);
          setLoader(false);
        }
      })
      .catch((error) => {
        const message =
          error && error.response?.data?.Error?.Message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  /**
   * Agent didn't join in required time so cancelling
   * call
   */
  const meetingCancelByPatient = async () => {
    const eventId = localStorage.getItem("GuidedSalesEventId");
    const threadId = localStorage.getItem("MessageThreadId");
    if (eventId) {
      const captchaToken = await fetchRecaptchaToken(
        "Update_Guided_Sales_Event"
      );
      updateEventJourney(
        {
          EventId: +eventId,
          IsCallEnded: true,
          ThreadId: threadId || "",
          IsCallEndedByAgent: false,
          IsCancelByPatient: true,
        },
        captchaToken
      );
    }
  };

  useEffect(() => {
    if (patientDetails) {
      setAgentView(false);
      generateTokenForPatient();
      timerRef.current = new Worker("/worker/ideleTimerWorker.js");
      timerRef.current.postMessage({
        command: "start",
        interval: GUIDED_SALES_PATIENT_WAITING_TIME,
      });
      timerRef.current.onmessage = function (e: any) {
        if (e.data === "tick") {
          meetingCancelByPatient();
          setAgentUnAvailable(true)
        }
      };
    }

    return () => {
      timerRef.current?.terminate();
    };
  }, [patientDetails]);

  const getPatientDetails = () => {
    setLoader(true);
    GetAdvancedSearchData({
      Email: email,
      FirstName: patientName,
      PhoneNumber: {
        isdcode: process.env.NEXT_PUBLIC_DEFAULT_COUNTRY_CODE as string,
        phonenumber: phone,
      },
      Dob: null,
      Id: null,
      LastName: null,
    })
      .then((resp) => {
        setLoader(false);
        const patients = resp.data?.Result;
        if (patients.length == 1) {
          const patientDetails = patients[0] as selectPatientDataTypes;
          dispatch(UPDATE_AGENT_DATA(patientDetails));
          setMultipleSearch(false);
        } else if (patients.length > 1) {
          setMultipleSearch(true);
        } else {
          setMultipleSearch(false);
        }
        generateTokenForAgent();
      })
      .catch((err) => {
        setLoader(false);
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };


  const getPatientProfilePicture = (patientId: string) => {
    getPatientOverview(patientId)
      .then((res: any) => {
        const data = res.data?.Result;
        if (data?.ProfilePicture) {
          const octetStream = data?.ProfilePicture?.FileContents;
          const src = "data:image/jpeg;base64," + octetStream;
          setPatientProfilePicture(src);
        } else {
          setPatientProfilePicture(null)
        }
      })
      .catch((err: any) => {
        setPatientProfilePicture(null);
      });
  }

  useEffect(() => {
    if (communicationUserId && messageThreadId) {
      setAgentView(true);
      if (!patientId) {
        getPatientDetails();
      } else {
        localStorage.setItem("isContinueShopping", "true");
        localStorage.setItem(
          "CurrentSelectedPatient",
          JSON.stringify({ Id: patientId })
        );
        getPatientProfilePicture(patientId)
        generateTokenForAgent();
      }
      const eventId = localStorage.getItem("GuidedSalesEventId");
      if(eventId) {
        updateAgentAcceptedEventJourny(messageThreadId, eventId)
      }
    }
  }, [messageThreadId, communicationUserId]);

  const getTimeConfigFromMasterSetup = () => {
    getAllConfigurations('GuidedSaleWeeklyWOrkingHours')
      .then((response) => {
        const result = response.data.Result;
        const timingConfig = JSON.parse(result);
        setTimingConfig(timingConfig.WeekDayName);
        setIsBusinessHours(
          isActionAllowed(timingConfig.WeekDayName, false) ? true : false
        );
        setIsLoading(false);
        setecUnavailableMessage(timingConfig.messages?.eye_care_specialist_unavailable)
        setBuisnessHourMessage(timingConfig.messages?.buisness_hour)
      })
      .catch((error) => {
        //TODO: will add better error handling message in future
        const message =
          error && error.response?.data?.Error?.Message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);

      });
  };

  useEffect(() => {
    getTimeConfigFromMasterSetup();
  }, []);


  return (
    <>
      <div className={style.GuidedAgentContainer}>
        <div className={style.GuidedAgentSubContainerLeft}>
          {showChatContainer && (
            <ChatContainer
              userName={agentView ? agentName : patientDetails!.FirstName}
              hideChat={() => {
                setShowChatContainer(false);
              }}
            />
          )}
        </div>
        <div className={style.GuidedAgentSubContainerRight}>
          {!isLoading && currentStep === 0 && (
            <PatientDetailForm
              setPatientDetails={setPatientDetails}
              userType={userType}
              currentStep={currentStep}
              setCurrentStep={setCurrentStep}
              isBusinessHours={isBusinessHours}
              agentUnAvailable={agentUnAvailable}
              setAgentUnAvailable={setAgentUnAvailable}
              buisnessHourMessage={buisnessHourMessage}
              ecUnavailableMessage={ecUnavailableMessage}
              timingConfig={timingConfig}
              setIsGuidedSalesAgentEnabled={setIsGuidedSalesAgentEnabled}
            />
          )}
          {currentStep === 1 && (
            <div style={{ display: showChatContainer ? "none" : "block" }}>
              <VideoConferenceContainer
                patientName={
                  patientDetails?.FirstName || (initialName as string)
                }
                patientId={agentView ? patientId : patientDetails?.PatientId}
                communicationUserId={communicationUserId as string}
                currentStep={currentStep}
                setCurrentStep={setCurrentStep}
                multipleSearch={multipleSearch}
                screenSharing={screenSharing}
                minimizeVideoPannel={minimizeVideoPannel}
                setMinimiseVideoScreen={setMinimiseVideoScreen}
                patientProfilePicture={patientProfilePicture}
                setPatientProfilePicture={setPatientProfilePicture}
                setIsGuidedSalesAgentEnabled={setIsGuidedSalesAgentEnabled}
              />
            </div>
          )}
        </div>
      </div>
      {currentStep === 1 && (
        <div className={style.chatButtonContainer}>
          <CustomBadge
            badgeContent={unReadMessageCount}
            anchorOrigin={{
              vertical: "top",
              horizontal: "left",
            }}
            color="primary"
            aria-label="chatIcon"
            className={style.messageBadge}
            onClick={() => {
              if (!showChatContainer) {
                setMinimiseVideoScreen(true);
              }
              setShowChatContainer(!showChatContainer);
              setUnReadMessageCount(0);
            }}
          >
            {showChatContainer ? (
              <img
                src={ImageUrlConstants.AI_CHATBOT.EXPAND_ICON}
                alt="expand Icon"
                className={style.chatSectionMinimize}
              ></img>
            ) : (
              <img
                src={ImageUrlConstants.AI_CHATBOT.CHAT_ICON}
                alt="Chat Icon"
                className={style.chatButton}
              ></img>
            )}
          </CustomBadge>
        </div>
      )}
      <BackdropLoader openLoader={loader || loading} />
    </>
  );
}

export default GuidedAgentContainer;
