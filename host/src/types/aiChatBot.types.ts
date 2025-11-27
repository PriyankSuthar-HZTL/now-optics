import { SendMessage } from "react-use-websocket";

export interface ChatbotContainerProps {
  sendMessage: SendMessage;
  lastMessage: MessageEvent<any> | null;
  sessionId: string | null;
  messageHistory: any;
  setMessageHistory: (messageHistory: any) => void;
  setShowChat: React.Dispatch<React.SetStateAction<boolean>>;
  showChat: boolean;
  env: {
    [key: string]: string | undefined;
  } | null;
  userType: string;
  isGuidedSalesAgentEnabled: boolean;
  setIsGuidedSalesAgentEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  isConnected: boolean;
  setPendingMessage: React.Dispatch<React.SetStateAction<string | null>>;
  setShouldConnect: React.Dispatch<React.SetStateAction<boolean>>;
  setShowLoader: React.Dispatch<React.SetStateAction<boolean>>;
  dataLoading: boolean;
  setDataLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface Message {
  from: "user" | "bot";
  text?: string;
  json?: any;
}

export interface Props {
  message: Message;
}
