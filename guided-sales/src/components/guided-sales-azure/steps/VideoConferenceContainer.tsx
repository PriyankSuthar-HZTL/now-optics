import React, { FunctionComponent, useEffect, useState } from "react";
import style from "../GuidedAgent.module.scss";
import {
  getFittingHeight,
  getMyAccountProfilePicture,
  getPupilDistance,
} from "@/services/guided-sales.service";
import {
  AlertColor,
  Button,
  CircularProgress,
  IconButton,
  Tooltip,
  Typography,
} from "@mui/material";
import { initializeMediaPipeModel } from "@/utils/faceLandMark";
import dynamic from "next/dynamic";
import PDResult from "../models/PDResult";
import { FHResult, PDResultData } from "@/types/guided-sales.types";
import FHResultModel from "../models/FHResultModel";
import { useACSCall } from "@/context/ACSCallContext";
import AgentWaitingContainer from "./AgentWaitingContainer";
import {
  CameraAltOutlined,
  NoPhotographyOutlined,
  MicNoneOutlined,
  MicOffOutlined,
  ScreenShareOutlined,
  StopScreenShareOutlined,
} from "@mui/icons-material";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { useAppDispatch, useAppSelector } from "@root/host/src/store/useStore";
import PatientDetailsPreview from "./PatientDetailsPreview";
import { updateAgent } from "@root/host/src/store/reducer/cdcViewReducer";
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";
import { updateEventJourney } from "@root/host/src/utils/common.utils";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import {
  AppEvents,
  GUIDED_SALES_MESSAGES,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/context/SnackbarContext";
import { ImageUrlConstants } from "@root/host/src/constants/image.url.constants";

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<any>;

const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;
import Image from "next/image";

interface Props {
  communicationUserId?: string;
  patientName: string;
  currentStep: number;
  setCurrentStep: (data: number) => void;
  multipleSearch: boolean;
  screenSharing: boolean;
  minimizeVideoPannel: boolean;
  setMinimiseVideoScreen: (data: boolean) => void;
  patientId?: string | undefined;
  patientProfilePicture?: string | null;
  setPatientProfilePicture: (data: string | null) => void;
  setIsGuidedSalesAgentEnabled: React.Dispatch<React.SetStateAction<boolean>>;
}

function VideoConferenceContainer(props: Props) {
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [loader, setLoader] = useState(false);
  const [pdModalOpen, setPDModalOpen] = useState(false);
  const [fhModalOpen, setFHModalOpen] = useState(false);
  const [pdData, setPDdata] = useState<PDResultData | null>(null);
  const [fhData, setFHdata] = useState<FHResult | null>(null);
  const patientData = useAppSelector((state) => state.guidedSales.data);
  const isAgent = useAppSelector((state) => state.cdcView.data.isAgent);
  const [askAgentViewPermission, setAskAgentViewPermission] = useState(false);
  const dispatch = useAppDispatch();
  const [screenSharingSupported, setIsScreenSharingSupported] = useState(true);
  const [isPatientJoin, setIsPatientJoin] = useState(false);
  const { showSnackBar } = useSnackBar();

  const {
    call,
    toggleVideo,
    toggleAudio,
    audioOff,
    videoOff,
    waitingForAgent,
    startRecording,
    stopRecording,
    recordingActive,
    agentView,
    screenPresenting,
    toggleScreen,
    incomingCall,
    isCallAccepted,
    paricipantVideoMuted,
    screenSharingOn,
  } = useACSCall();

  const createPD = async (dataURL: string) => {
    const faceLandmarks = await initializeMediaPipeModel();
    const canvas = document.getElementById("imageCanvas") as HTMLCanvasElement;
    const faceLandmarksResult = faceLandmarks.detect(canvas);
    const obj = {
      keyPoints: faceLandmarksResult.faceLandmarks[0],
      width: canvas.width,
      height: canvas.height,
      imageData: canvas.toDataURL(),
    };

    getPupilDistance(obj)
      .then((resp) => {
        const pdData = resp.data.result as PDResultData;
        setPDdata(pdData);
        setPDModalOpen(true);
        setLoader(false);
      })
      .catch((err) => {
        setLoader(false);
      });
  };

  const createFH = async (dataURL: string) => {
    const faceLandmarks = await initializeMediaPipeModel();
    const canvas = document.getElementById("imageCanvas") as HTMLCanvasElement;
    const faceLandmarksResult = faceLandmarks.detect(canvas);
    const obj = {
      keyPoints: faceLandmarksResult.faceLandmarks[0],
      width: canvas.width,
      height: canvas.height,
      imageData: canvas.toDataURL(),
    };

    getFittingHeight(obj)
      .then((resp) => {
        const fhData = resp.data.result as FHResult;
        setFHdata(fhData);
        setFHModalOpen(true);
        setLoader(false);
      })
      .catch((err) => {
        setLoader(false);
      });
  };

  const calculateEyeData = (type: string) => {
    setLoader(true);
    const videoElement = (
      document.getElementById("subscriber") as HTMLElement
    ).querySelector("video") as HTMLVideoElement;
    const canvas = document.getElementById("imageCanvas") as HTMLCanvasElement;
    const context = canvas.getContext("2d");
    // Set canvas size to match the video dimensions
    canvas.width = 800;
    canvas.height = 500;

    // Draw the current video frame onto the canvas
    context?.drawImage(videoElement!, 0, 0, canvas.width, canvas.height);

    // Get the data URL of the canvas (base64 encoded image)
    const dataURL = canvas.toDataURL("image/png");
    if (type === "pd") {
      createPD(dataURL);
    } else if (type === "fh") {
      createFH(dataURL);
    }
  };

  useEffect(() => {
    if (!agentView) {
      if (waitingForAgent) {
      } else {
      }
    }
  }, [waitingForAgent, agentView]);

  const turnOnAgentViewandShareScreen = () => {
    dispatch(updateAgent(true));
    toggleScreen();
    setAskAgentViewPermission(false);
  };

  useEffect(() => {
    if (isAgent) {
      window.open(window.location.href, "_blank");
    }
  }, [isAgent]);

  useNonInitialEffect(() => {
    const eventId = localStorage.getItem("GuidedSalesEventId");
    const updateEvent = async () => {
      const captchaToken = await fetchRecaptchaToken(
        "Update_Guided_Sales_Event"
      );
      if (screenPresenting) {
        if (eventId) {
          updateEventJourney(
            { EventId: +eventId, IsScreenSharingStarted: true },
            captchaToken
          );
        }
      } else {
        if (eventId) {
          updateEventJourney(
            { EventId: +eventId, IsScreenSharingStarted: false },
            captchaToken
          );
        }
      }
    };
    if (eventId) {
      updateEvent();
    }
  }, [screenPresenting]);

  /**
   * check whether browser support screen sharing or not
   */
  useEffect(() => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
      setIsScreenSharingSupported(false);
    }
    const handlePatientJoin = () => {
      setIsPatientJoin(true);
    };
    window.addEventListener(AppEvents.PATIENT_JOIN_THE_CALL, handlePatientJoin);

    return () => {
      window.removeEventListener(
        AppEvents.PATIENT_JOIN_THE_CALL,
        handlePatientJoin
      );
    };
  }, []);

  useEffect(() => {
    if (!agentView && props.patientId) {
      getMyAccountProfilePicture(props.patientId as string)
        .then((responses: any) => {
          if (!responses.data.Result) {
            props.setPatientProfilePicture(null);
          } else {
            const octetStream = responses.data.Result.FileContents;
            const src = "data:image/jpeg;base64," + octetStream;
            props.setPatientProfilePicture(src);
          }
        })
        .catch((err) => {
          props.setPatientProfilePicture(null);
        });
    }
  }, [agentView, props.patientId]);

  return (
    <>
      <div
        className={`${style.videConferenceContainer} ${
          props.screenSharing && style.videoConferenceForTablet
        } ${props.minimizeVideoPannel ? null : style.videoContentWrapper}`}
        id="videoConference"
        style={{
          visibility: agentView
            ? "visible"
            : incomingCall && !isCallAccepted
            ? "hidden"
            : "visible",
        }}
      >
        <div
          style={{ display: props.minimizeVideoPannel ? "none" : "flex" }}
          className={`${
            props.minimizeVideoPannel ? style.hidden : style.visible
          }`}
        >
          {agentView && isPatientJoin && (
            <PatientDetailsPreview
              multipleSearch={props.multipleSearch}
              patientData={{
                patientId: `${patientData.patientId || ""}`,
                patientName: patientData.patientName,
                email: patientData.email,
                phone: patientData.phone,
              }}
              setMinimize={() => {
                props.setMinimiseVideoScreen(true);
              }}
            />
          )}

          <div className={style.videoScreenWrapper}>
            {!agentView && (
              <Button aria-label="close-icon-button" onClick={() => props.setMinimiseVideoScreen(true)} className={style.miniMizeIconButton}>
                <img
                  src={ImageUrlConstants.AI_CHATBOT.MINIMIZE_ICON}
                  alt="Minimize"
                  className={style.minimizeIcon}
                />
              </Button>
            )}
            <div className={style.videoAction}></div>
            <div className={`${style.subscriber} GuidedSales_VideoStreamSection`} id="subscriber">
              {((paricipantVideoMuted && isPatientJoin && agentView) ||
                (paricipantVideoMuted && !agentView)) && (
                <>
                  {agentView ? (
                    <>
                      {props.patientProfilePicture ? (
                        <div className={style.profileImageDisplayView}>
                          <Image
                            src={props.patientProfilePicture}
                            height={70}
                            width={70}
                            className={style.profileImage}
                            alt={""}
                          />
                        </div>
                      ) : (
                        <div className={style.nameDisplayView}>
                          <div className={style.nameBorder}>
                            <p className={style.name}>{props.patientName[0]}</p>
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className={style.nameDisplayView}>
                      <div className={style.nameBorder}>
                        <p className={style.name}>E</p>
                      </div>
                    </div>
                  )}
                </>
              )}
              {!isPatientJoin && agentView && (
                <div className={style.patientWaitingContainer}>
                  <CircularProgress color="inherit" />
                </div>
              )}
            </div>
            <div
              className={style.userDetails}
              title={
                agentView && props.patientName.length > 20
                  ? props.patientName
                  : undefined
              }
            >
              <Typography>
                {agentView
                  ? props.patientName.length > 20
                    ? props.patientName.substring(0, 20) + "..."
                    : props.patientName
                  : "Eye Care Specialist"}
              </Typography>
            </div>
          </div>
          <div className={style.videoScreenWrapper}>
            <div className={style.videoAction}>
              {call && (
                <>
                  <IconButton
                    onClick={() => {
                      if (agentView && isPatientJoin) {
                        toggleVideo();
                      } else if (!agentView) {
                        toggleVideo();
                      }
                    }}
                    className={style.iconButton}
                  >
                    {videoOff ? (
                      <NoPhotographyOutlined
                        fontSize="small"
                        className={style.icon}
                      />
                    ) : (
                      <CameraAltOutlined
                        fontSize="small"
                        className={style.icon}
                      />
                    )}
                  </IconButton>
                  <Tooltip
                    title={
                      !screenSharingSupported
                        ? GUIDED_SALES_MESSAGES.SCREEN_SHARING_NOT_SUPPORTED
                        : ""
                    }
                  >
                    <IconButton
                      onClick={() => {
                        if (screenSharingSupported) {
                          if (agentView) {
                            if (screenPresenting) {
                              toggleScreen();
                            } else if (isAgent) {
                              window.open(window.location.href, "_blank");
                              toggleScreen();
                            } else {
                              setAskAgentViewPermission(true);
                            }
                          } else {
                            toggleScreen();
                          }
                        } else {
                          showSnackBar(
                            GUIDED_SALES_MESSAGES.SCREEN_SHARING_NOT_SUPPORTED,
                            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
                          );
                        }
                      }}
                      disabled={
                        screenSharingOn || (agentView && !patientData.patientId)
                      }
                      className={style.iconButton}
                    >
                      {screenPresenting ? (
                        <StopScreenShareOutlined
                          fontSize="small"
                          className={style.icon}
                        />
                      ) : (
                        <ScreenShareOutlined
                          fontSize="small"
                          className={style.icon}
                        />
                      )}
                    </IconButton>
                  </Tooltip>
                  <IconButton
                    onClick={() => {
                      if (agentView && isPatientJoin) {
                        toggleAudio();
                      } else if (!agentView) {
                        toggleAudio();
                      }
                    }}
                    className={style.iconButton}
                  >
                    {audioOff ? (
                      <MicOffOutlined fontSize="small" className={style.icon} />
                    ) : (
                      <MicNoneOutlined
                        fontSize="small"
                        className={style.icon}
                      />
                    )}
                  </IconButton>
                </>
              )}
            </div>
            <div className={`${style.publisher} GuidedSales_VideoStreamSection`} id="publisher">
              {videoOff && (
                <>
                  {agentView ? (
                    <div className={style.nameDisplayView}>
                      <div className={style.nameBorder}>
                        <p className={style.name}>E</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      {props.patientProfilePicture ? (
                        <div className={style.profileImageDisplayView}>
                          <Image
                            src={props.patientProfilePicture}
                            height={70}
                            width={70}
                            className={style.profileImage}
                            alt={""}
                          />
                        </div>
                      ) : (
                        <div className={style.nameDisplayView}>
                          <div className={style.nameBorder}>
                            <p className={style.name}>{props.patientName[0]}</p>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </>
              )}
            </div>
            <div
              className={style.userDetails}
              title={
                !agentView && props.patientName.length > 20
                  ? props.patientName
                  : undefined
              }
            >
              <Typography>
                {agentView
                  ? "Eye Care Specialist"
                  : props.patientName.length > 20
                  ? props.patientName.substring(0, 20) + "..."
                  : props.patientName}
              </Typography>
            </div>
          </div>
        </div>
        {props.minimizeVideoPannel && (
          <div className={style.rightMinimiseSideContainer}>
            <div
              className={style.box}
              onClick={() => {
                props.setMinimiseVideoScreen(false);
              }}
              title={
                agentView && props.patientName.length > 20
                  ? props.patientName
                  : undefined
              }
            >
              {agentView
                ? props.patientName.length > 20
                  ? props.patientName.substring(0, 20) + "..."
                  : props.patientName
                : "Eye Care Specialist"}
            </div>
            <div
              className={`${style.box} ${style.truncatePatientNameMobileLandscape}`}
              onClick={() => {
                props.setMinimiseVideoScreen(false);
              }}
              title={
                !agentView && props.patientName.length > 20
                  ? props.patientName
                  : undefined
              }
            >
              {agentView
                ? "Eye Care Specialist"
                : props.patientName.length > 20
                ? props.patientName.substring(0, 20) + "..."
                : props.patientName}
            </div>
          </div>
        )}
        {/* TODO: [IR24-889] After discussing with steckholder we dont need recoeding now,
        //  commenting this will add in future when recording is required*/}
        {/* {agentView && (
          <div className={style.voToolAction}>
            <Button
              onClick={() => {
                calculateEyeData("pd");
              }}
              className={style.pdButton}
            >
              PD
            </Button>
            <Button
              onClick={() => {
                calculateEyeData("fh");
              }}
              className={style.pdButton}
            >
              FH
            </Button>
            <Button
              onClick={() => {
                if (recordingActive) {
                  stopRecording();
                } else {
                  startRecording();
                }
              }}
              className={style.pdButton}
            >
              {recordingActive ? "stop" : "start"}
            </Button>
          </div>
        )} */}
        <canvas
          id="imageCanvas"
          width="200"
          height="150"
          className={style.canvasElement}
          style={{ display: "none", visibility: "hidden" }}
        ></canvas>
        <BackdropLoader openLoader={loader} />
        <PrimaryModal
          modalOpen={pdModalOpen}
          setModalOpen={() => {
            setPDModalOpen(false);
          }}
          modalInner={
            <PDResult
              pdData={pdData!}
              handleClose={() => {
                setPDModalOpen(false);
              }}
            />
          }
          cstmStyle={"pdModal"}
        />
        <PrimaryModal
          modalOpen={fhModalOpen}
          setModalOpen={() => {
            setPDModalOpen(false);
          }}
          modalInner={
            <FHResultModel
              fhData={fhData!}
              handleClose={() => {
                setFHModalOpen(false);
              }}
            />
          }
          cstmStyle={"pdModal"}
        />
      </div>
      {!agentView && incomingCall && !isCallAccepted && (
        <div
          className={`${style.videConferenceContainer} ${
            props.screenSharing && style.videoConferenceForTablet
          }`}
        >
          <AgentWaitingContainer
            currentStep={props.currentStep}
            setCurrentStep={props.setCurrentStep}
            setIsGuidedSalesAgentEnabled={props.setIsGuidedSalesAgentEnabled}
          />
        </div>
      )}
      {askAgentViewPermission && (
        <ConfirmationModal
          content={GUIDED_SALES_MESSAGES.AGENT_VIEW_PERMISSION}
          open={askAgentViewPermission}
          handleClose={() => {
            setAskAgentViewPermission(false);
          }}
          performAction={turnOnAgentViewandShareScreen}
          Id={0}
          btnOneText="No"
          btnTwoText="Yes"
        />
      )}
    </>
  );
}

export default VideoConferenceContainer;
