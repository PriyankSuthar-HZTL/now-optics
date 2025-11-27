import {
  Call,
  CallAgent,
  CallClient,
  IncomingCall,
  LocalAudioStream,
  LocalVideoStream,
  RemoteAudioStream,
  RemoteParticipant,
  RemoteVideoStream,
  VideoStreamRenderer,
  VideoStreamRendererView,
} from "@azure/communication-calling";
import * as AzureCommunicationCallingSDK from "@azure/communication-calling";
import { AzureCommunicationTokenCredential } from "@azure/communication-common";
import { getAllConfigurations } from "@root/host/src/service/common.service";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import {
  AppEvents,
  GUIDED_SALES_MESSAGES,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  startCallRecording,
  stopCallRecording,
} from "@/services/guided-sales.service";
import {
  BackgroundReplacementEffect,
} from "@azure/communication-calling-effects";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { AlertColor } from "@mui/material";
import { useSnackBar } from "./SnackbarContext";
import axios from "axios";

interface ACSCallContextType {
  callClientRef: any;
  callAgent: CallAgent | undefined;
  screenSharingOn: boolean | undefined;
  call: Call | undefined;
  token: string | undefined;
  setCallAgent: (callAgent: CallAgent) => void;
  setToken: ((token: String) => void) | any;
  setCall: ((call: Call) => void) | undefined;
  setScreenSharingOn: ((data: boolean) => void) | undefined;
  askDevicePermission: () => Promise<{ video: boolean, audio: boolean }>;
  callPatient: (communicationUserId: string) => Promise<any>;
  listenIncomingCall: () => any;
  initializeCommunicationgAgent: () => Promise<void>;
  toggleVideo: () => Promise<any>;
  toggleAudio: () => Promise<any>;
  audioOff: boolean;
  videoOff: boolean;
  waitingForAgent: boolean;
  recordingActive: boolean;
  startRecording: () => Promise<void>;
  stopRecording: () => Promise<void>;
  agentView: boolean;
  setAgentView: ((data: boolean) => void) | any;
  toggleScreen: ((data: boolean) => void) | any;
  screenPresenting: boolean;
  acceptIncomingCall: (withCamera: boolean) => Promise<void>;
  incomingCall: { incomingCall: IncomingCall } | any;
  setIsCallAccepted: any;
  isCallAccepted: boolean;
  paricipantVideoMuted: boolean;
}

const ACSCallContext = createContext<ACSCallContextType>({
  callClientRef: undefined,
  callAgent: undefined,
  screenSharingOn: undefined,
  call: undefined,
  token: undefined,
  setCallAgent: (callAgent: CallAgent) => { },
  setToken: () => { },
  setCall: undefined,
  setScreenSharingOn: undefined,
  askDevicePermission: () => Promise.resolve({ video: false, audio: false }),
  callPatient: (communicationUserId: string) => Promise.resolve(),
  listenIncomingCall: () => Promise.resolve(),
  initializeCommunicationgAgent: () => Promise.resolve(),
  toggleVideo: () => Promise.resolve(),
  toggleAudio: () => Promise.resolve(),
  audioOff: false,
  videoOff: false,
  waitingForAgent: true,
  recordingActive: false,
  startRecording: () => Promise.resolve(),
  stopRecording: () => Promise.resolve(),
  agentView: false,
  setAgentView: (data: boolean) => { },
  toggleScreen: (data: boolean) => { },
  screenPresenting: false,
  acceptIncomingCall: (withCamera: boolean) => Promise.resolve(),
  incomingCall: {},
  setIsCallAccepted: () => { },
  isCallAccepted: false,
  paricipantVideoMuted: false,
});

interface Props {
  children: React.ReactNode;
}

export const useACSCall = () => useContext(ACSCallContext);

export const ACSCallProvider = (prop: Props) => {
  const { showSnackBar } = useSnackBar();
  const [callAgent, setCallAgent] = useState<CallAgent>();
  // Todo: Set log level to 'verbose' for debugging
  // let logger = createClientLogger('ACS');
  const callClientRef = useRef<CallClient>(new CallClient());
  const [token, setToken] = useState<string>("");
  const [call, setCall] = useState<Call>();
  const [screenSharingOn, setScreenSharingOn] = useState(false);
  const publisherElementId = "publisher";
  const subscriberElementId = "subscriber";
  const screenShareElementId = "screen-subscriber-content";
  const [localVideoStream, setLocalVideoStream] = useState<LocalVideoStream>();
  const [videoOff, setVideoOff] = useState(false);
  const [audioOff, setAudioOff] = useState(false);
  const [screenPresenting, setScreenPresenting] = useState(false);
  const audioElementRef = useRef(new Audio());
  const [waitingForAgent, setWaitingForAgent] = useState(true);
  const [recordingActive, setRecordingActive] = useState(false);
  const [recordingId, setRecordingId] = useState("");
  const [agentView, setAgentView] = useState(false);
  const [isCallAccepted, setIsCallAccepted] = useState(false);
  const [incomingCall, setInComingCall] = useState<{
    incomingCall: IncomingCall;
  }>();
  const [paricipantVideoMuted, setParticipantVideoMuted] = useState(false);
  const [localVideoStreamView, setLocalVideoStreamView] =
    useState<VideoStreamRendererView>();
  const [backgroundImageURL, setBackgroundImageURL] = useState<string>();
  const [offlineTimeout, setOfflineTimeout] = useState<any>();
  const [remoteParticipant, setRemoteParticipant] = useState<RemoteParticipant>();

  /**
   * Create local video stream
   */
  const initializeCommunicationgAgent = async () => {
    const tokenCredential = new AzureCommunicationTokenCredential(token);
    const callAgent = await callClientRef.current.createCallAgent(
      tokenCredential
    );
    localStorage.setItem("acs-token", token);
    setCallAgent(callAgent);
  };


  const displayLocalVideoStream = async (
    localVideoStream: LocalVideoStream
  ) => {
    try {
      let localVideoStreamRenderer = new VideoStreamRenderer(localVideoStream);
      let localVideoContainer = document.getElementById(publisherElementId);
      const view = await localVideoStreamRenderer.createView();
      if (localVideoContainer) {
        localVideoContainer.appendChild(view.target);
      }
      setLocalVideoStreamView(view);
    } catch (error) {
      console.error(error);
    }
  };

  const localVideoStreamUpdated = (e: any) => {
    e.added.forEach(async (lvs: LocalVideoStream) => {
      let localVideoStream = lvs;
      if (localVideoStream.mediaStreamType !== "ScreenSharing") {
        await displayLocalVideoStream(localVideoStream);
      }
    });
  };




  
  const subscribeToRemoteVideoStream = async (
    remoteVideoStream: RemoteVideoStream
  ) => {
    let videoView: VideoStreamRendererView;
    let screenView: VideoStreamRendererView;
    let remoteVideoContainer = document.createElement("div");
    let remoteScreenContainer = document.createElement("div");
    let subscriber = document.getElementById(subscriberElementId);
    let screenSubscriber = document.getElementById(screenShareElementId);

    const createVideoView = async () => {
      // Create a renderer view for the remote video stream.
      let renderer = new VideoStreamRenderer(remoteVideoStream);
      videoView = await renderer.createView();
      // Attach the renderer view to the UI.
      remoteVideoContainer.appendChild(videoView.target);
      subscriber?.appendChild(remoteVideoContainer);
    };

    const createScreenView = async () => {
      // Create a renderer view for the remote video stream.
      screenSubscriber!.style.visibility = "visible";
      let renderer = new VideoStreamRenderer(remoteVideoStream);
      screenView = await renderer.createView();
      // Attach the renderer view to the UI.
      remoteScreenContainer.appendChild(screenView.target);
      screenSubscriber?.appendChild(remoteScreenContainer);
      setScreenSharingOn(true);
    };

    const handleIsAvailableChanged = async () => {
      try {
        if (remoteVideoStream.mediaStreamType === "ScreenSharing") {
          if (remoteVideoStream.isAvailable) {
            setScreenSharingOn(true);
            screenSubscriber!.style.visibility = "visible";
            await createScreenView();
          } else {
            screenView.dispose();
            screenSubscriber?.removeChild(remoteScreenContainer);
            setScreenSharingOn(false);
          }
        } else {
          if (remoteVideoStream.isAvailable) {
            setParticipantVideoMuted(false);
            await createVideoView();
          } else {
            setParticipantVideoMuted(true);
            videoView.dispose();
            subscriber?.removeChild(remoteVideoContainer);
          }
        }
      } catch (e) {
        console.error(e);
      }
    };

    // Attach the event listener for "isAvailableChanged"
    remoteVideoStream.on("isAvailableChanged", handleIsAvailableChanged);
    // Remote participant has video on initially.
    if (remoteVideoStream.isAvailable) {
      try {
        remoteVideoStream.mediaStreamType === "ScreenSharing"
          ? await createScreenView()
          : await createVideoView();
      } catch (e) {
        console.error(e);
      }
    }

    // Clean up function to remove the event listener
    return () => {
      remoteVideoStream.off("isAvailableChanged", handleIsAvailableChanged);
    };
  };



  /**
   * Remote participant event listener both for patient and agent
   */
  useEffect(() => {
    if (remoteParticipant) {
      try {
        remoteParticipant.videoStreams.forEach((remoteVideoStream) => {
          setParticipantVideoMuted(!remoteVideoStream.isReceiving);
          subscribeToRemoteVideoStream(remoteVideoStream).then((unsubscribe) => {
            // Store the unsubscribe function to call when necessary
            return () => {
              unsubscribe();
            };
          });
        });

        // Subscribe to the remoteParticipant's 'videoStreamsUpdated' event to be
        // notified when the remoteParticiapant adds new videoStreams and removes video streams.
        remoteParticipant.on("videoStreamsUpdated", videoStreamUpdated);
      } catch (error) {
        console.error(error, "====");
      }
    }

    return () => {
      if (remoteParticipant) {
        remoteParticipant.off("videoStreamsUpdated", videoStreamUpdated);
      }
    };
  }, [remoteParticipant]);





  const videoStreamUpdated = (e: any) => {
    // Subscribe to new remote participant's video streams that were added.
    e.added.forEach((remoteVideoStream: RemoteVideoStream) => {
      subscribeToRemoteVideoStream(remoteVideoStream);
    });
  };


  const remoteParticipantUpdated = (e: any) => {
    e.added.forEach((remoteParticipant: RemoteParticipant) => {

      setRemoteParticipant(remoteParticipant);
    });
  };

  //======================== Remote Audio Stream event handling  =========================
  const subscribeToRemoteAudioStream = async (
    remoteAudioStream: RemoteAudioStream
  ) => {
    if (remoteAudioStream) {
      audioElementRef.current.srcObject = remoteAudioStream as any;
      audioElementRef.current.play();
    }
  };


  const remoteAudioStreamUpdated = (e: any) => {
    e.added.forEach((stream: RemoteAudioStream) => {
      subscribeToRemoteAudioStream(stream);
    });
  };


  //========================= Handle User Offline/Online and Diagnostic events  =========================

  /**
   * Handle timer when user goes offline or online
   */
  const handleOffline = () => {
    // Set a timeout to disconnect the call after 2 minutes
    const offlineTimeout = setTimeout(() => {
      showSnackBar(GUIDED_SALES_MESSAGES.PATIENT_DISCONNECTED, SNACKBAR_COLOR_TYPE.ERROR as AlertColor)
      window.dispatchEvent(new Event(AppEvents.END_MEETING));
    }, 120000); // 2 minutes in milliseconds
    setOfflineTimeout(offlineTimeout)
  }


  /**
  * stop timer when user back online
  */
  const handleOnline = () => {
    if (offlineTimeout) {
      clearTimeout(offlineTimeout); // Cancel the disconnect timer
    }
  }
  /**
   *  Network diagnostic for internet speed
   * @param diagnosticInfo 
   */
  const diagnosticChangedListener = (diagnosticInfo: AzureCommunicationCallingSDK.NetworkDiagnosticChangedEventArgs | AzureCommunicationCallingSDK.MediaDiagnosticChangedEventArgs) => {
    // Todo: Handle diagnostic changes here
    // console.log(`Diagnostic changed: `)
    // console.log(`Diagnostic changed: ` +
    //   `Diagnostic: ${diagnosticInfo.diagnostic}` +
    //   `Value: ${diagnosticInfo.value}` +
    //   `Value type: ${diagnosticInfo.valueType}`);

    if (diagnosticInfo.valueType === 'DiagnosticQuality') {
      if (diagnosticInfo.value === AzureCommunicationCallingSDK.DiagnosticQuality.Bad || diagnosticInfo.value === AzureCommunicationCallingSDK.DiagnosticQuality.Poor) {
        handleOffline()

      } else if (diagnosticInfo.value === AzureCommunicationCallingSDK.DiagnosticQuality.Good) {
        handleOnline()
      }

    }
  };



  const callStateChange = async () => {
    if (call?.state === "Connected") {
      if (agentView) {
        window.dispatchEvent(new Event(AppEvents.PATIENT_JOIN_THE_CALL));
      }
    } else if (call?.state === "Disconnected") {
      window.dispatchEvent(new Event(AppEvents.CALL_DISCONNECTED));
    }
  }


  /**
   *  subscribe call listener for patient and agent
   *  listener added for call state change, remote participant, remote audio stream, remote video stream
   */
  useEffect(() => {
    const userFacingDiagnostics = call?.feature(AzureCommunicationCallingSDK.Features.UserFacingDiagnostics);
    if (call && userFacingDiagnostics) {
      //  Subscribe to the network diagnostic changed event
      userFacingDiagnostics.network.on('diagnosticChanged', diagnosticChangedListener);
      // Subscribe to the call's 'stateChanged' event to be notified when the call's state changes.
      call.on("stateChanged", callStateChange);

      //  Inspect the call's current local participants and subscribe to them.
      call.localVideoStreams.forEach(async (lvs) => {
        let localVideoStream = lvs;
        if (localVideoStream.mediaStreamType !== "ScreenSharing") {
          await displayLocalVideoStream(localVideoStream);
        }
      });

      // Inspect the call's current remote participants and subscribe to them.
      call.remoteParticipants.forEach((remoteParticipant) => {
        setRemoteParticipant(remoteParticipant);
      });
      // Subscribe to the call's 'remoteParticipantsUpdated' event to be
      call.remoteAudioStreams.forEach((remoteAudioStream) => {
        subscribeToRemoteAudioStream(remoteAudioStream);
      });

      // Subscribe to the call's 'remoteParticipantsUpdated' event to be notified when the call adds new remote participants and removes remote participants.
      call.on("localVideoStreamsUpdated", localVideoStreamUpdated);
      // Subscribe to the call's 'remoteParticipantsUpdated' event to be notified when the call adds new remote participants and removes remote participants.
      call.on("remoteParticipantsUpdated", remoteParticipantUpdated);
      // Subscribe to the call's 'remoteParticipantsUpdated' event to be notified when the call adds new remote participants and removes remote participants.
      call.on("remoteAudioStreamsUpdated", remoteAudioStreamUpdated);
    }

    return () => {
      if (call && userFacingDiagnostics) {
        call.off("stateChanged", callStateChange);
        call.off("localVideoStreamsUpdated", localVideoStreamUpdated);
        call.off("remoteParticipantsUpdated", remoteParticipantUpdated);
        call.off("remoteAudioStreamsUpdated", remoteAudioStreamUpdated);
        userFacingDiagnostics.network.off('diagnosticChanged', diagnosticChangedListener)
      }
    }
  }, [call])


  //================ Create Local Video and Audio Stream =========================

  const createLocalVideoStream = async () => {
    let deviceManager = await callClientRef.current.getDeviceManager();
    const camera = (await deviceManager.getCameras())[0];
    if (camera) {
      const localVideoStream = new LocalVideoStream(camera);
      setLocalVideoStream(localVideoStream);
      return localVideoStream;
    } else {
      console.error(`No camera device found on the system`);
    }
  };

  const createLocalAudioStream = async () => {
    let deviceManager = await callClientRef.current.getDeviceManager();
    const audio = (await deviceManager.getMicrophones())[0];
    if (audio) {
      const localStream = new LocalAudioStream(audio);
      return localStream;
    } else {
      console.error(`No camera device found on the system`);
    }
  };



  //===================== Accept incomig call (Patient Specific) =====================================

  /**
 *  Publish and subscribe call event for patient
 * @param incomingCall 
 * @param withCamera 
 */
  const publishAndSubscribeEvemt = async (
    incomingCall: IncomingCall,
    withCamera: boolean
  ) => {
    const localVideoStream = await createLocalVideoStream();
    const localAudioStream = await createLocalAudioStream();
    const videoOptions =
      localVideoStream && withCamera
        ? {
          localVideoStreams: [localVideoStream], constraints: {
            send: {
              bitrate: {
                max: 575000
              },
              frameHeight: {
                max: 720
              },
              frameRate: {
                max: 30
              },
              frameWidth: {
                max: 1200
              }
            }
          }
        }
        : undefined;
    const audioOptions = localAudioStream
      ? { localAudioStreams: [localAudioStream] }
      : undefined;
    let call = await incomingCall.accept({ videoOptions, audioOptions });
    setCall(call);
    if (!withCamera) {
      setVideoOff(true);
    }
  };

  const acceptIncomingCall = async (withCamera: boolean) => {
    try {
      if (incomingCall) {
        setWaitingForAgent(false);
        await publishAndSubscribeEvemt(incomingCall?.incomingCall, withCamera);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const listenIncomingCall = () => {
    callAgent?.on("incomingCall", setInComingCall);

    return () => {
      callAgent?.off("incomingCall", setInComingCall)
    };
  };


  //========================= Call Patient (Agent Specific) =========================
  /**
   *  cll Patient 
   * @param communicationUserId 
   * @returns 
   */
  const callPatient = async (communicationUserId: string) => {
    try {
      const localVideoStream = await createLocalVideoStream();
      const localAudioStream = await createLocalAudioStream();
      const videoOptions = localVideoStream
        ? {
          localVideoStreams: [localVideoStream], constraints: {
            send: {
              bitrate: {
                max: 575000
              },
              frameHeight: {
                max: 720
              },
              frameRate: {
                max: 30
              },
              frameWidth: {
                max: 1200
              }
            }
          }
        }
        : undefined;

      const audioOptions = localAudioStream
        ? { localAudioStreams: [localAudioStream] }
        : undefined;

      let call = callAgent?.startCall(
        [{ communicationUserId: communicationUserId! }],
        { videoOptions, audioOptions }
      );

      setCall(call);
      localStorage.setItem("acs-call-id", call?.id || "0");
    } catch (error) {
      console.error(error);
    }
  };



  //========================= Ask Device Permission Util =========================

  const askDevicePermission = async () => {
    // Set up a camera device to use.
    let deviceManager = await callClientRef.current.getDeviceManager();
    try {
      const data = await deviceManager.askDevicePermission({
        video: true,
        audio: true,
      });
      return data;
    } catch (err) {
      return { video: false, audio: false };
    }
  };


  //========================= Toggle Camera =========================
  /**
   * Mute and unmute camera
   */
  const toggleVideo = async () => {
    try {
      if (videoOff) {
        if (agentView && backgroundImageURL) {
          let newLocalVideoStream = await createLocalVideoStream();
          await applyBackground(newLocalVideoStream!);
          await call?.startVideo(newLocalVideoStream!);
        } else {
          await call?.startVideo(localVideoStream!);
        }
        setVideoOff(false);
      } else {
        // Stop effects before stopping the video
        if (agentView && backgroundImageURL) {
          await stopVideoEffects(localVideoStream!);
        }
        await call?.stopVideo(localVideoStream!); // Stop video
        if (localVideoStreamView) {
          localVideoStreamView.dispose(); // Dispose stream view if necessary
        }
        setVideoOff(true);
      }
    } catch (error) {
      console.error(error);
    }
  };
  //========================= Toggle Mic =========================
  /**
   * Mute and unmute Mic
   */
  const toggleAudio = async () => {
    try {
      if (audioOff) {
        await call?.unmute();
        setAudioOff(false);
      } else {
        await call?.mute();
        setAudioOff(true);
      }
    } catch (error) {
      console.error(error);
    }
  };



  //========================= Call End =========================

  /**
   * Listen for call end event
   */
  useEffect(() => {
    const endCall = () => {
      call?.hangUp();
      localStorage.removeItem("GuidedSalesEventId");
    };

    window.addEventListener(AppEvents.END_MEETING, endCall);
    const externalScreenShareStopHandler = () => {
      if (!call?.isScreenSharingOn) {
        setScreenPresenting(false);
      }
    };
    call?.on("isScreenSharingOnChanged", externalScreenShareStopHandler);

    return () => {
      call?.off("isScreenSharingOnChanged", externalScreenShareStopHandler);
      window.removeEventListener(AppEvents.END_MEETING, endCall);
    };
  }, [call, callAgent]);


  /**
   * Listen for call cancel by agent
   */
  useEffect(() => {
    const callCancelByAgent = () => {
      setInComingCall(undefined);
      window.dispatchEvent(new Event(AppEvents.CALL_CANCEL_BY_AGENT));
    };
    incomingCall?.incomingCall.on("callEnded", callCancelByAgent);

    return () => {
      incomingCall?.incomingCall.on("callEnded", callCancelByAgent);
    };
  }, [incomingCall]);



  //========================= Recording =========================
  /**
   * Recoeding Toggling
   * Start and Stop
   */
  const startRecording = async () => {
    const id = (await call?.info.getServerCallId()) as string;
    startCallRecording(id)
      .then((resp) => {
        if (resp.data.recording_id) {
          setRecordingId(resp.data.recording_id);
          setRecordingActive(true);
        }
      })
      .catch((err) => { });
  };

  const stopRecording = async () => {
    stopCallRecording(recordingId)
      .then((resp) => {
        setRecordingActive(false);
      })
      .catch((err) => {
        setRecordingActive(false);
      });
  };



  //========================= Video Background Effect =========================

  /**
   * Get image data as base64
   * @param imageUrl 
   */
  async function getImageAsBase64(imageUrl: string) {
    try {
      // Fetch image data as arraybuffer (binary data)
      const response = await axios.get(imageUrl, {
        responseType: "arraybuffer",
      });

      // Convert the arraybuffer to a base64 string
      const base64String = Buffer.from(response.data, "binary").toString(
        "base64"
      );

      // Create a base64 image URL
      const base64Image = `data:${response.headers["content-type"]};base64,${base64String}`;

      setBackgroundImageURL(base64Image);
    } catch (error) {
      setBackgroundImageURL("");
    }
  }

  /**
  * Apply background effect
  */
  const applyBackground = async (videoStream: LocalVideoStream) => {
    // Create a new VideoEffects feature instance each time
    const videoEffectsFeatureApi = videoStream.feature(
      AzureCommunicationCallingSDK.Features.VideoEffects
    );

    const backgroundReplacementEffect = new BackgroundReplacementEffect({
      backgroundImageUrl: backgroundImageURL as string,
    });
    const backgroundReplacementSupported =
      await videoEffectsFeatureApi.isSupported(backgroundReplacementEffect);

    if (backgroundReplacementSupported) {
      await videoEffectsFeatureApi.startEffects(backgroundReplacementEffect); // Start effects
    }
  };

  /**
   * Get background image from configuration
   */
  const updateBackgroundImage = () => {
    getAllConfigurations("GuidedSaleBackgroundImages")
      .then((resp) => {
        const data = resp.data;
        if (data?.Result) {
          getImageAsBase64(data.Result);
        }
      })
      .catch((err) => {
        const message = err.response
          ? err.response.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };


  /**
   * Use effect for applying video background
   */
  useEffect(() => {
    if (agentView) {
      updateBackgroundImage();
    }
    if (localVideoStream && agentView && backgroundImageURL) {
      applyBackground(localVideoStream);
    }
  }, [localVideoStream, agentView, backgroundImageURL]);

  /**
   * stop video effects
   * @param videoStream 
   */
  const stopVideoEffects = async (videoStream: LocalVideoStream) => {
    const videoEffectsFeatureApi = videoStream.feature(
      AzureCommunicationCallingSDK.Features.VideoEffects
    );
    if (videoEffectsFeatureApi) {
      await videoEffectsFeatureApi.stopEffects(); // Stop effects if they're running
    }
  };



  //========================= Screen Sharing =========================
  /**
   * Toggle screen sharing on/off
   */
  const toggleScreen = async () => {
    if (screenPresenting) {
      await call?.stopScreenSharing();
      setScreenPresenting(false);
    } else {
      await call?.startScreenSharing();
      setScreenPresenting(true);
    }
  };
  /**
   * User effect for screen sharing on/off
   */
  useEffect(() => {
    if (screenSharingOn) {
      window.dispatchEvent(
        new Event(AppEvents.GUIDED_SALES_START_SCREEN_SHARE)
      );
    } else {
      window.dispatchEvent(new Event(AppEvents.GUIDED_SALES_STOP_SCREEN_SHARE));
    }
  }, [screenSharingOn]);



  return (
    <ACSCallContext.Provider
      value={{
        paricipantVideoMuted,
        waitingForAgent,
        callClientRef,
        callAgent,
        screenSharingOn,
        call,
        token,
        setCallAgent,
        setToken,
        setCall,
        setScreenSharingOn,
        askDevicePermission,
        callPatient,
        listenIncomingCall,
        initializeCommunicationgAgent,
        toggleVideo,
        toggleAudio,
        audioOff,
        videoOff,
        recordingActive,
        startRecording,
        stopRecording,
        agentView,
        setAgentView,
        toggleScreen,
        screenPresenting,
        acceptIncomingCall,
        incomingCall,
        setIsCallAccepted,
        isCallAccepted,
      }}
    >
      {prop.children}
    </ACSCallContext.Provider>
  );
};


