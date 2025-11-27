import { Box, Button } from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { FunctionComponent } from "react";
import style from "../OperationCommand.module.scss";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/OperationComandCenter-permission.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const TransferModal = ({
  showTransferJobButton,
  handleOpen,
  handleJob,
  handleTrace,
}: {
  showTransferJobButton: boolean;
  handleOpen: () => void;
  handleJob: () => void;
  handleTrace: () => void;
}) => {
  const [isJobTransferModal, isJobTraceModal] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.OPERATION_COMMAND_CENTER.TRANSFER_MODAL,
    })
  ) as boolean[];
  return (
    <div className={style.transferModalWrapper}>
      <Box className={style.transferModalHeaderWrapper}>
        <Box className={style.transferModalHeader}>Transfer</Box>
        <Button className={style.crossBtn} onClick={handleOpen}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>

      <Box
        mt={1}
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
        }}
      >
        {isJobTransferModal && showTransferJobButton && (
          <Button className={style.transferBtn} onClick={handleJob}>
            Transfer Job
          </Button>
        )}
        {isJobTraceModal && (
          <Button className={style.transferBtn} onClick={handleTrace}>
            Transfer Trace/Mount
          </Button>
        )}
      </Box>
    </div>
  );
};

export default TransferModal;
