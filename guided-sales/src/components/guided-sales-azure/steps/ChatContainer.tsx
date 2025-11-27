import React, { useEffect, useState } from "react";
import style from "./../GuidedAgent.module.scss";
import { Avatar, Box, Button } from "@mui/material";
import { useACSChat } from "@/context/ACSChatContext";
import { ImageUrlConstants } from "@root/host/src/constants/image.url.constants";

interface Props {
  userName: string;
  hideChat: () => void;
}

function ChatContainer({ userName, hideChat }: Props) {
  const [currentMessage, setCurrentMessage] = useState("");
  const { chatThreadClient, chatMessages } = useACSChat();

  const sendMessages = async (e: any) => {
    e.preventDefault();
    let messageText = currentMessage;
    if (messageText) {
      setCurrentMessage("");
      const sendMessageRequest = {
        content: messageText,
      };

      let sendMessageOptions: any = {
        senderDisplayName: userName || "Jack",
        type: "text",
      };
      await chatThreadClient?.sendMessage(
        sendMessageRequest,
        sendMessageOptions
      );
    }
  };

  useEffect(() => {
    const chatMessageContainer = document.getElementById("chat-container");
    if (chatMessageContainer) {
      chatMessageContainer.scrollTop = chatMessageContainer.scrollHeight;
    }
  }, [chatMessages]);

  function linkifyText(text: string): JSX.Element[] {
    const urlRegex = /(\bhttps?:\/\/[^\s]+)/g;

    const parts = text.split(urlRegex);

    return parts.map((part, index) => {
      if (urlRegex.test(part)) {
        return (
          <a
            key={index}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className={style.chatMessageLink}
          >
            {part}
          </a>
        );
      } else {
        return <span key={index}>{part}</span>;
      }
    });
  }

  return (
    <Box className={style.chatContainer}>
      <Box className={style.chatDetailsContainer}>
        <Box className={style.modalHeader}>
          <Button onClick={hideChat} className={style.miniMizeIconButton}>
            <img
              src={ImageUrlConstants.AI_CHATBOT.MINIMIZE_ICON}
              alt="Minimize"
              className={style.minimizeIcon}
            />
          </Button>
        </Box>
        <Box className={style.chatDetails}>
          <Box className={style.chatMessageBox}>
            <Box className={style.chatMessages} id="chat-container">
              {chatMessages.map((data) => (
                <Box key={data.id} className={style.messageContainer}>
                  {data.senderDisplayName === userName ? (
                    <Box className={style.senderContainer}>
                      {data.senderDisplayName !== "Eye Care Specialist" ? (
                        <Avatar
                          src={ImageUrlConstants.AI_CHATBOT.USER_ICON}
                          className={style.avatar}
                        />
                      ) : (
                        <Avatar
                          src={ImageUrlConstants.AI_CHATBOT.GUIDED_SALES_AGENT_ICON}
                          className={style.avatar}
                        />
                      )}
                      <div className={style.sender}>
                        <p className={style.message}>
                          {linkifyText(data.message)}
                        </p>
                      </div>
                    </Box>
                  ) : (
                    <Box className={style.receiverContainer}>
                      {data.senderDisplayName !== "Eye Care Specialist" ? (
                        <Avatar
                          src={ImageUrlConstants.AI_CHATBOT.USER_ICON}
                          className={style.avatar}
                        />
                      ) : (
                        <Avatar
                          src={ImageUrlConstants.AI_CHATBOT.GUIDED_SALES_AGENT_ICON}
                          className={style.avatar}
                        />
                      )}
                      <div className={style.receiver}>
                        <p className={style.message}>
                          {linkifyText(data.message)}
                        </p>
                      </div>
                    </Box>
                  )}
                </Box>
              ))}
            </Box>
          </Box>
          <Box className={style.chatMessageAction}>
            <input
              type="text"
              className={style.textInput}
              placeholder="Send Message"
              value={currentMessage}
              onChange={(e) => setCurrentMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  // Check for Enter key without Shift
                  e.preventDefault(); // Prevent adding a new line
                  sendMessages(e); // Call the submit function
                }
              }}
              aria-label="Chatbot message input"
            />
            <img
              src={ImageUrlConstants.AI_CHATBOT.SEND_ICON}
              alt="Send"
              className={style.sendButton}
              onClick={(e) => sendMessages(e)}
            />
            {/* TODO: We will use this in future */}
            {/* <IconButton onClick={() => {}} className={style.sendButton}>
              <FileOpenIcon fontSize="medium" className={style.icon} />
            </IconButton> */}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default ChatContainer;
