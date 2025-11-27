import { useEffect } from "react";
import style from "./ChatBotMessageContainer.module.scss";
import MessageContainer from "./MessageContainer";
import React from "react";

interface ChatBotMessageContainerProps {
  handleSend: (message?: string | undefined) => void;
  messageHistory: any[];
  handleGuidedSalesClick: () => void;
  env: {
    [key: string]: string | undefined;
  } | null;
}

const ChatBotMessageContainer = ({
  messageHistory,
  handleSend,
  handleGuidedSalesClick,
  env,
}: ChatBotMessageContainerProps) => {
  const chatEndRef = React.useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Scroll to bottom when messages change
    chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messageHistory]);

  return (
    <div className={style.chatBotMessageContainer}>
      {messageHistory.map((msg: any, idx: number) => (
        <MessageContainer
          key={idx}
          message={msg}
          handleSend={handleSend}
          handleGuidedSalesClick={handleGuidedSalesClick}
          env={env}
        />
      ))}
      {/* Dummy div to scroll into view */}
      <div ref={chatEndRef} />
    </div>
  );
};

export default ChatBotMessageContainer;
