import styles from "./VTOComponents.module.scss";
import FacebookIcon from "@mui/icons-material/Facebook";
import ReplyIcon from "@mui/icons-material/Reply";
import CloseIcon from "@mui/icons-material/Close";
import { useState } from "react";
import { Box, Zoom } from "@mui/material";
import Link from "next/link";
import { useVTOContext } from "@/hooks/useVTOContext";

const ENTER_ANIMATION_VALUE = 500;
const EXIT_ANIMATION_VALUE = 500;

export const ShareButton = () => {
  const [focused, setFocused] = useState<boolean>(false);
  const { getFacebookShareLink } = useVTOContext();

  const toggleFocus = () => {
    setFocused(!focused);
  };

  return (
    <Box className={styles.share_button}>
      <button className={styles["share_button_icon"]} onClick={toggleFocus}>
        <Zoom
          in={!focused}
          timeout={{ enter: ENTER_ANIMATION_VALUE, exit: EXIT_ANIMATION_VALUE }}
        >
          <ReplyIcon className={styles["reply_icon"]} />
        </Zoom>

        <Zoom
          in={focused}
          timeout={{ enter: ENTER_ANIMATION_VALUE, exit: EXIT_ANIMATION_VALUE }}
        >
          <CloseIcon className={styles["close_icon"]} />
        </Zoom>
      </button>
      <Box
        className={`${styles.share_button_drawer} ${
          focused ? styles.open : ""
        }`}
      >
        <Zoom
          in={focused}
          timeout={{ enter: ENTER_ANIMATION_VALUE, exit: EXIT_ANIMATION_VALUE }}
        >
          <Link href={getFacebookShareLink()} target="_blank">
            <FacebookIcon />
          </Link>
        </Zoom>
      </Box>
    </Box>
  );
};
