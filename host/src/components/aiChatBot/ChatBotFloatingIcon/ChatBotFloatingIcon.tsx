import { memo } from "react";
import style from "./ChatBotFloatingIcon.module.scss";
import { Avatar, Box, Button, Typography } from "@mui/material";
import { ImageUrlConstants } from "@/constants/image.url.constants";
const ChatBotFloatingIcon = memo(({ setShowChat }: { setShowChat: any }) => {
  return (
    <div className={style.aiChatBotButton} onClick={() => setShowChat(true)}>
      <Avatar
        src={ImageUrlConstants.AI_CHATBOT.STANTON_ICON}
        className={style.hoverAvatar}
      />
      <Typography className={style.hoverText}>
        Need <br></br>Help?
      </Typography>
    </div>
  );
});

export default ChatBotFloatingIcon;
