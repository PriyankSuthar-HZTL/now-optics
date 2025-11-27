import { memo, useContext, useEffect, useRef, useState } from "react";
import ChatBotFloatingIcon from "./ChatBotFloatingIcon/ChatBotFloatingIcon";
import ChatBotContainer from "./ChatBotContainer/ChatBotContainer";
import { RuntimeVarContext } from "@/contexts/RuntimeVarContext";
import useWebSocket, { ReadyState } from "react-use-websocket";
import style from "./ChatBot.module.scss";
import { getSessionDetails } from "@/utils/session.utils";
import { AppEvents, USER_TYPE } from "@/constants/common.constants";
import { CircularProgress } from "@mui/material";

interface Props {
  setIsGuidedSalesAgentEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  isGuidedSalesAgentEnabled: boolean;
}

const AiChatBot = memo(
  ({ setIsGuidedSalesAgentEnabled, isGuidedSalesAgentEnabled }: Props) => {
    const env = useContext(RuntimeVarContext);
    const [showChat, setShowChat] = useState(false);

    const [sessionId, setSessionId] = useState<string | null>(null);
    const [messageHistory, setMessageHistory] = useState<any[]>([]);
    const [sessionIdReady, setSessionIdReady] = useState(false);
    const [isConnected, setIsConnected] = useState<boolean>(false);
    const [reconnectAttempt, setReconnectAttempt] = useState(0);
    const [userType, setUserType] = useState("");
    const [patientSessionData, setPatientSessionData] = useState<any>(null);

    const [shouldConnect, setShouldConnect] = useState(false);
    const [pendingMessage, setPendingMessage] = useState<string | null>(null);
    const [showLoader, setShowLoader] = useState(false);
    const [isSessionClosed, setIsSessionClosed] = useState(false);
    const sessionIdRef = useRef<string | null>(null);
    const [dataLoading, setDataLoading] = useState(false);

    const socketUrl = env?.NEXT_PUBLIC_WEBSOCKET_CHAT_URL || "";
    const maxReconnectAttempts = 1;
    const reconnectDelay = 1000; // in ms delay between reconnection attempt

    const shouldReconnectHandler = (closeEvent: WebSocketEventMap["close"]) => {
      const { code, reason } = closeEvent;
      if (code === 4000 && reason === "idle_timeout") {
        setMessageHistory((prev) => [
          ...prev,
          {
            from: "bot",
            json: {
              content: [
                {
                  type: "sessionClosedResponse",
                  value: "closed",
                },
              ],
            },
          },
        ]);
        setShouldConnect(false);
        return false; // Disconnected due to idle timeout — no reconnect.
      } else {
        setShouldConnect(false);
        setMessageHistory((prev) => [
          ...prev,
          {
            from: "bot",
            json: {
              content: [
                {
                  type: "socketConnectionFailure",
                  value: "closed",
                },
              ],
            },
          },
        ]);
        setDataLoading(false)
      }
      return false;
    };

    const { sendMessage, lastMessage, readyState } = useWebSocket(
      socketUrl,
      {
        onOpen: () => {
          setIsConnected(true);
        },

        onClose: (event) => {
          setIsConnected(false);
          setSessionId(null);
          setMessageHistory([]);
        },
        onError: (event) => {
          console.error("WebSocket error observed:", event);
        },
        shouldReconnect: shouldReconnectHandler,
      },
      shouldConnect
    );

    const isEllipsisMessage = (message: any) => {
      return (
        message?.from === "bot" &&
        message?.json?.content?.[0]?.type === "paragraph" &&
        message?.json?.content?.[0]?.value?.[0]?.value === "..."
      );
    };

    const onLoginOrLogout = (socketSessionId?: string) => {
      let sessionData = getSessionDetails() as any;
      sessionData = JSON.parse(sessionData ? sessionData : "{}");
      setUserType(sessionData?.user?.authData?.userType);

      const currentSessionId = sessionIdRef.current
        ? sessionIdRef.current
        : socketSessionId;
      const userType = sessionData?.user?.authData?.userType;

      if (
        currentSessionId &&
        userType === USER_TYPE.PATIENT &&
        sessionData?.user?.authData?.PatientId &&
        sessionData?.user?.accessToken
      ) {
        const initPayload = {
          type: "init",
          sessionId: currentSessionId,
          patientId: sessionData.user.authData.PatientId,
          authToken: `Bearer ${sessionData.user.accessToken}`,
        };
        sendMessage(JSON.stringify(initPayload));
      } else if (currentSessionId && !userType) {
        sendMessage(
          JSON.stringify({ sessionId: currentSessionId, type: "patientLogout" })
        );
      }
    };

    useEffect(() => {
      const handleLoginOrLogout = () => onLoginOrLogout();
      window.addEventListener(AppEvents.LOGIN_SUCCESS, handleLoginOrLogout);
      window.addEventListener(AppEvents.CHATBOT_LOGOUT, handleLoginOrLogout);

      return () => {
        window.removeEventListener(
          AppEvents.LOGIN_SUCCESS,
          handleLoginOrLogout
        );
        window.removeEventListener(
          AppEvents.CHATBOT_LOGOUT,
          handleLoginOrLogout
        );
      };
    }, []);

    useEffect(() => {
      if (pendingMessage && sessionId) {
        sendMessage(
          JSON.stringify({ sessionId: sessionId, text: pendingMessage })
        );
        setPendingMessage(null);
        setShowLoader(false);
      }
    }, [sessionId, pendingMessage]);

    useEffect(() => {
      if (!lastMessage) return;

      try {
        const raw = JSON.parse(lastMessage.data);

        // Initial connection → sessionId received
        if (raw.sessionId && !sessionId) {
          setSessionId(raw.sessionId);
          onLoginOrLogout(raw.sessionId); // Send init if user is logged in
          return; // Don't double-add below
        }

        // Normal bot response
        if (raw.data.json_response) {
          const botResponse = JSON.parse(raw.data.json_response);

          setMessageHistory((prev) => {
            const newHistory = isEllipsisMessage(prev[prev.length - 1])
              ? prev.slice(0, -1)
              : prev;

            return [...newHistory, { from: "bot", json: botResponse }];
          });
          setDataLoading(false);
        }
      } catch (error) {
        console.error("Invalid message format:", error);
      }
    }, [lastMessage]);

    useEffect(() => {
      let sessionData = getSessionDetails() as any;
      sessionData = JSON.parse(sessionData ? sessionData : "{}");
      if (!userType) setUserType(sessionData?.user?.authData?.userType);
    }, [typeof window !== "undefined" && getSessionDetails()]);

    useEffect(() => {
      window.addEventListener(AppEvents.CALL_DISCONNECTED, () => {
        setShowChat(false);
      });

      window.addEventListener(AppEvents.CALL_CANCEL_BY_AGENT, async () => {
        setShowChat(false);
      });

      return () => {
        window.removeEventListener(AppEvents.CALL_DISCONNECTED, () => {});
        window.removeEventListener(AppEvents.CALL_CANCEL_BY_AGENT, () => {});
      };
    }, []);

    useEffect(() => {
      sessionIdRef.current = sessionId;
    }, [sessionId]);

    return (
      <div
        className={style.aiChatBotWrapper}
        style={{
          pointerEvents: readyState === ReadyState.CONNECTING ? "none" : "auto",
        }}
      >
        {showChat ? (
          <>
            <ChatBotContainer
              sendMessage={sendMessage}
              lastMessage={lastMessage}
              sessionId={sessionId}
              messageHistory={messageHistory}
              setMessageHistory={setMessageHistory}
              setShowChat={setShowChat}
              showChat={showChat}
              env={env}
              userType={userType}
              isGuidedSalesAgentEnabled={isGuidedSalesAgentEnabled}
              setIsGuidedSalesAgentEnabled={setIsGuidedSalesAgentEnabled}
              isConnected={isConnected}
              setPendingMessage={setPendingMessage}
              setShouldConnect={setShouldConnect}
              setShowLoader={setShowLoader}
              dataLoading={dataLoading}
              setDataLoading={setDataLoading}
            />
            {showLoader && readyState === ReadyState.CONNECTING && (
              <div
                className={`${style.loaderOverlay} ${
                  readyState === ReadyState.CONNECTING ? "" : style.hidden
                }`}
              >
                <CircularProgress sx={{ color: "darkgray" }} size={40} />
              </div>
            )}
          </>
        ) : (
          <ChatBotFloatingIcon setShowChat={setShowChat} />
        )}
      </div>
    );
  }
);

export default AiChatBot;
