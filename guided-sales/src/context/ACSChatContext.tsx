import { getPatientTokenDetails } from "@/services/guided-sales.service";
import { PatientDetailsForm } from "@/types/patient-details.types";
import { encryptMeetingData } from "@/utils/encryptMeetingData";
import {
  ChatClient,
  ChatMessageReceivedEvent,
  ChatThreadClient,
} from "@azure/communication-chat";
import { AzureCommunicationTokenCredential } from "@azure/communication-common";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { createContext, useContext, useState } from "react";
import { useSnackBar } from "./SnackbarContext";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";

interface ACSChatContextType {
  chatClient: ChatClient | undefined;
  chatMessages: ChatMessageReceivedEvent[] | [];
  setChatMessages: any;
  token: string;
  setToken: (data: string) => void;
  chatThreadClient: ChatThreadClient | undefined;
  setChatThreadClient: (data: ChatThreadClient) => void;
  messageThreadId: string;
  setMessageThreadId: (data: string) => void;
  initializeChat: (agentView: boolean, communicationUserId: string) => void;
  getChatThread: (currentACSUserId: string) => void;
  initializeCommunicationThread: (
    patientDetails: PatientDetailsForm,
    currentACSUserId: string
  ) => Promise<any>;
}

const ACSChatContext = createContext<ACSChatContextType>({
  chatClient: undefined,
  chatMessages: [],
  setChatMessages: (data: ChatMessageReceivedEvent[]) => { },
  token: "",
  setToken: (data: string) => { },
  chatThreadClient: undefined,
  setChatThreadClient: (data: ChatThreadClient) => { },
  messageThreadId: "",
  setMessageThreadId: (data: string) => { },
  initializeChat: (agentView: boolean, communicationUserId: string) => { },
  getChatThread: (currentACSUserId: string) => { },
  initializeCommunicationThread: (
    patientDetails: PatientDetailsForm,
    currentACSUserId: string
  ) => Promise.resolve(),
});

interface Props {
  children: React.ReactNode;
  messageThreadId: string;
  env: any
}

export const useACSChat = () => useContext(ACSChatContext);

export const ACSChatProvider = (prop: Props) => {
  const { showSnackBar } = useSnackBar();
  const [chatClient, setChatClient] = useState<ChatClient>();
  const [chatMessages, setChatMessages] = useState<ChatMessageReceivedEvent[]>(
    []
  );
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [token, setToken] = useState("");
  const [chatThreadClient, setChatThreadClient] = useState<ChatThreadClient>();
  const [messageThreadId, setMessageThreadId] = useState<string>(
    prop.messageThreadId || ""
  );

  const updateChatClientForAgent = async (patientToken: string) => {
    const tokenCredential = new AzureCommunicationTokenCredential(patientToken);
    const chatClient = new ChatClient(
      process.env.NEXT_PUBLIC_ACS_ENDPOINT as string,
      tokenCredential
    );
    await chatClient.startRealtimeNotifications();
    setChatClient(chatClient);
  };

  const initializeCommunicationThread = async (
    patientDetails: PatientDetailsForm,
    currentACSUserId: string
  ) => {
    const createChatThreadRequest = {
      topic: `IRIS-AGENT-chat-${Date.now()}`,
    };
    const createChatThreadResult = await chatClient!.createChatThread(
      createChatThreadRequest,
      {
        participants: [
          {
            id: { communicationUserId: currentACSUserId },
            displayName: `${patientDetails.FirstName}`,
          },
        ],
      }
    );
    if (createChatThreadResult?.chatThread?.id) {
      setChatThreadClient(
        chatClient!.getChatThreadClient(createChatThreadResult?.chatThread?.id)
      );
      setMessageThreadId(createChatThreadResult?.chatThread?.id);
      const encryptedId = encryptMeetingData({
        communicationUserId: currentACSUserId,
        threadId: createChatThreadResult?.chatThread?.id || '',
        patientId: patientDetails.PatientId || '',
        patientName: patientDetails.FirstName,
        email: patientDetails.email,
        phone: patientDetails.MobileNumber

      })
      return {
        communicationUserId: currentACSUserId,
        threadId: createChatThreadResult?.chatThread?.id,
        meetingURL: `${prop.env['NEXT_PUBLIC_STORE_DOMAIN']
          }/?guidedSaleId=${encodeURIComponent(encryptedId)}`,
      };
    }
  };

  const getChatThread = async (currentACSUserId: string) => {
    const threadClient = chatClient!.getChatThreadClient(messageThreadId);
    const addParticipantsRequest = {
      participants: [
        {
          id: { communicationUserId: currentACSUserId! },
          displayName: "Eye Care Specialist",
        },
      ],
    };
    await threadClient.addParticipants(addParticipantsRequest);
    setChatThreadClient(threadClient);
  };

  const getChatClientForPatient = async (communicationUserId: string) => {
    const captchaToken = await fetchRecaptchaToken(
      "Guided_Sales_GET_PATIENT_TOKEN_DETAILS"
    );
    getPatientTokenDetails(communicationUserId, captchaToken)
      .then((resp) => {
        const tokenResult = resp.data.Result;
        if (tokenResult && tokenResult.Token) {
          updateChatClientForAgent(tokenResult.Token);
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

  const initializeChat = async (
    agentView: boolean,
    communicationUserId: string
  ) => {
    const tokenCredential = new AzureCommunicationTokenCredential(token);
    if (!agentView) {
      const chatClient = new ChatClient(
        process.env.NEXT_PUBLIC_ACS_ENDPOINT as string,
        tokenCredential
      );
      await chatClient.startRealtimeNotifications();
      setChatClient(chatClient);
    } else {
      getChatClientForPatient(communicationUserId);
    }
  };

  return (
    <ACSChatContext.Provider
      value={{
        chatClient,
        chatMessages,
        setChatMessages,
        token,
        setToken,
        chatThreadClient,
        setChatThreadClient,
        messageThreadId,
        setMessageThreadId,
        initializeChat,
        initializeCommunicationThread,
        getChatThread,
      }}
    >
      {prop.children}
    </ACSChatContext.Provider>
  );
};
