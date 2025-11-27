import React from "react";
import { Avatar } from "@mui/material";
import style from "../ChatBotMessageContainer/ChatBotMessageContainer.module.scss";
import MessageRenderer from "./MessageRenderer";
import { ImageUrlConstants } from "@/constants/image.url.constants";

interface MessageContainerProps {
  message: any;
  handleSend: (message?: string | undefined) => void;
  handleGuidedSalesClick: () => void;
  env: {
    [key: string]: string | undefined;
  } | null;
}

const MessageContainer = ({
  message,
  handleSend,
  handleGuidedSalesClick,
  env,
}: MessageContainerProps) => {
  const isUser = message.from === "user";

  return (
    <div
      className={
        isUser ? style.senderTextContainer : style.receiverTextContainer
      }
    >
      <Avatar
        src={`${
          isUser
            ? ImageUrlConstants.AI_CHATBOT.USER_ICON
            : ImageUrlConstants.AI_CHATBOT.STANTON_ICON
        }`}
        className={style.avatar}
      />
      <div
        className={
          isUser ? style.messageBubbleForSender : style.messageBubbleForReceiver
        }
      >
        {isUser && message.text && (
          <div className={style.senderMessageText}>{message.text}</div>
        )}
        {!isUser && message.json && (
          <MessageRenderer
            content={message.json.content}
            handleSend={handleSend}
            handleGuidedSalesClick={handleGuidedSalesClick}
            env={env}
          />
        )}
      </div>
    </div>
  );
};

export default MessageContainer;
