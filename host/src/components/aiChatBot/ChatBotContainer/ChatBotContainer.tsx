import { ChatbotContainerProps } from "@/types/aiChatBot.types";
import style from "./ChatBotConatiner.module.scss";
import Link from "next/link";
import i18n from "i18next";
import ChatBotMessageContainer from "./ChatBotMessageContainer/ChatBotMessageContainer";
import { useEffect, useState } from "react";
import IconSVG from "@/components/iconsvg/IconSVG";
import { isEnableForTenant } from "@/utils/tenant.utils";
import {
  checkGuidedSalesEnableForState,
  getLocationFromLocalStorage,
  getStateFromGoogleAPI,
  guidedSalesPilotOnlyCheck,
} from "@/utils/common.utils";
import GuidedSales from "@/components/guided-sales/GuidedSales";
import { getSessionDetails } from "@/utils/session.utils";
import { AppEvents, USER_TYPE } from "@/constants/common.constants";
import { useAppDispatch } from "@/store/useStore";
import { UPDATE_GUIDED_SALE_STEP } from "@/store/reducer/GuidedSaleReducer";
import { ImageUrlConstants } from "@/constants/image.url.constants";

const ChatBotContainer = (props: ChatbotContainerProps) => {
  const {
    sendMessage,
    lastMessage,
    sessionId,
    messageHistory,
    setMessageHistory,
    setShowChat,
    showChat,
    env,
    userType,
    isGuidedSalesAgentEnabled,
    setIsGuidedSalesAgentEnabled,
    isConnected,
    setPendingMessage,
    setShouldConnect,
    setShowLoader,
    dataLoading,
    setDataLoading,
  } = props;

  const [text, setText] = useState("");
  const [backgroundImage, setBackgroundImage] = useState(true);
  const [showGuidedSales, setShowGuidedSales] = useState(false);
  const [showFirstScreen, setShowFirstScreen] = useState(true);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!showFirstScreen) {
      setBackgroundImage(false);
    } else {
      setBackgroundImage(true);
    }
  }, [showFirstScreen]);

  const handleSend = (message?: string) => {
    setShowFirstScreen(false);
    const textToSend = message || text;
    if (!textToSend.trim()) return;
    setMessageHistory((prev: any[]) => [
      ...prev,
      { from: "user", text: textToSend },
    ]);

    setMessageHistory((prev: any[]) => [
      ...prev,
      {
        from: "bot",
        json: {
          content: [
            {
              type: "paragraph",
              value: [{ type: "text", value: "..." }],
            },
          ],
        },
      },
    ]);
    setBackgroundImage(false);
    setText("");
    setDataLoading(true);
    if (!isConnected) {
      setPendingMessage(textToSend); // Message will be sent after connection is open
      setShouldConnect(true); // Triggers connection
      setShowLoader(true);
    } else {
      // Already connected → send immediately
      sendMessage(JSON.stringify({ sessionId, text: textToSend }));
    }
  };

  const handleGuidedSalesClick = () => {
    setShowGuidedSales(true);
  };

  useEffect(() => {
    window.addEventListener(AppEvents.SIDE_BAR_OPENED, async () => {
      if (showChat) {
        setShowChat(false);
      }
    });

    return () => {
      window.removeEventListener(AppEvents.SIDE_BAR_OPENED, () => {});
    };
  }, []);

  useEffect(() => {
    if (showChat && sessionId && messageHistory.length > 0) {
      setShowFirstScreen(false);
      setBackgroundImage(false);
    }
  }, [showChat]);

  return (
    <>
      {showGuidedSales ? (
        <GuidedSales
          userType={userType}
          env={env}
          guidedSalesBlockSet={showGuidedSales}
          setIsGuidedSalesAgentEnabled={setShowGuidedSales}
        />
      ) : (
        <div
          className={`${style.chatBotConatinerWrapper} ${
            backgroundImage ? `${style.chatBotBackgroundImage}` : ""
          }`}
          style={{
            backgroundImage: backgroundImage
              ? `url(${ImageUrlConstants.AI_CHATBOT.BACKGROUND_ICON})`
              : "none",
          }}
        >
          <div
            className={`${style.chatBotStartContainer} ${
              !backgroundImage ? style.marginTopRemoveClass : ""
            }`}
          >
            <div
              className={`${style.minimizeIconWrapper} ${
                !backgroundImage ? style.addMarginBottom : ""
              }`}
            >
              {!backgroundImage && (
                <div
                  className={style.backContainer}
                  onClick={() => setShowFirstScreen(true)}
                >
                  <IconSVG
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="#ff6200"
                    name="arrow_thin_left"
                  />
                  <span className={style.backText}>BACK</span>
                </div>
              )}
              <img
                src={ImageUrlConstants.AI_CHATBOT.MINIMIZE_ICON}
                alt="Minimize"
                className={style.minimizeIcon}
                onClick={() => setShowChat(false)}
              />
            </div>
            {showFirstScreen ? (
              <>
                <div className={style.chatbotHeader}>
                  <p className={style.greetingText}>
                    Hi, I’m Stan ready to assist you with your eye care needs.
                    How can I help you?
                  </p>
                </div>
                <div className={style.chatbotBody}>
                  <div className={style.buttonsContainer}>
                    <button
                      className={style.optionButton}
                      onClick={() => handleSend("Book Eye Exam")}
                    >
                      Book Eye Exam
                    </button>
                    <button
                      className={style.optionButton}
                      onClick={() => handleSend("Check Order Status")}
                    >
                      Check Order Status
                    </button>
                    {/* Note: Added common hardcoded condition for PEG UI. later we will handle from api. */}
                    {isEnableForTenant() &&
                      env?.NEXT_PUBLIC_GUIDED_SALE_ENABLE === "true" &&
                      guidedSalesPilotOnlyCheck(
                        env?.NEXT_PUBLIC_GUIDED_SALES_PILOT_ONLY_ENABLE
                      ) && (
                        <button
                          className={style.optionButton}
                          onClick={handleGuidedSalesClick}
                        >
                          Shop With Specialist
                        </button>
                      )}
                  </div>
                </div>
                <div className={style.privacyContent}>
                  <p className={style.consentText}>
                    {i18n.t("BOOK_EYE_EXAM.MARKETING_CALLS_USER_CONSENT.P11")}
                    <Link
                      className={style.privacyModalLink}
                      target="_blank"
                      href={"/privacy-policy/"}
                    >
                      {i18n.t("BOOK_EYE_EXAM.MARKETING_CALLS_USER_CONSENT.P12")}
                    </Link>
                    {i18n.t("BOOK_EYE_EXAM.MARKETING_CALLS_USER_CONSENT.P13")}
                    <Link
                      className={style.privacyModalLink}
                      target="_blank"
                      href={"/privacy-policy/"}
                    >
                      {i18n.t("BOOK_EYE_EXAM.MARKETING_CALLS_USER_CONSENT.P14")}
                    </Link>
                  </p>
                </div>
              </>
            ) : (
              <ChatBotMessageContainer
                messageHistory={messageHistory}
                handleSend={handleSend}
                handleGuidedSalesClick={handleGuidedSalesClick}
                env={env}
              />
            )}
          </div>
          <div className={style.inputBoxContainer}>
            <input
              id="chatbotMessageInput"
              type="text"
              className={`${style.inputBox} ${
                !backgroundImage ? style.addMarginToInputBox : ""
              }`}
              placeholder={showFirstScreen ? "Ask Stan" : "Send Message"}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSend();
              }}
              aria-label="Chatbot message input"
              disabled={dataLoading}
            />
            <img
              src={ImageUrlConstants.AI_CHATBOT.SEND_ICON}
              alt="Send"
              className={`${style.sendIcon} ${
                !backgroundImage ? style.sendIconTopPosition : ""
              }`}
              onClick={() => handleSend()}
            />
          </div>
        </div>
      )}
    </>
  );
};
export default ChatBotContainer;
