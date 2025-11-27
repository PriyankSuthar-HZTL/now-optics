import * as React from "react";
import { Box, Typography, Modal, Button } from "@mui/material";
import { RepeatOrderDTO } from "@/types/MyAccount.types";
import style from "./RepeatOrder.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const RepeatOrderModal = (props: RepeatOrderDTO) => {
  const { repeatOrderModal, setRepeatOrderModal } = props;
  return (
    <Modal open={repeatOrderModal}>
      <Box className={style.repeatOrderModalWrapper}>
        <Box
          className={style.modalCloseIcon}
          onClick={() => setRepeatOrderModal(false)}
          data-testid="repeat-order-modal-close-button"
        >
          <IconSVG
            width="12"
            height="12"
            viewBox="0 0 15 15"
            fill="#4d4d4d"
            name="modal_cross"
          />
        </Box>
        <Box className={style.messageWrapper}>
          <Typography className={style.questionMessage}>
            Do you want to reorder the same product?
          </Typography>
          <Typography className={style.confirmationMessage}>
            Click yes to continue, the product will be added to your cart.
          </Typography>
        </Box>
        <Box className={style.actionButtonWrapper}>
          <Button
            className={style.noBtn}
            onClick={() => setRepeatOrderModal(false)}
            data-testid="repeat-order-modal-cancel-button"
          >
            Cancel
          </Button>
          <Button
            className={style.yesBtn}
            onClick={() => props.handleYesClick()}
          >
            Yes
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};
export default RepeatOrderModal;
