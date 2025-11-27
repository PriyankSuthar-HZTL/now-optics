import React, { Dispatch, FunctionComponent, SetStateAction } from "react";
import style from "./RejectionReasonModal.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import {
  Button,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
} from "@mui/material";
const ConfirmationModal = dynamic(
  () => import("host/ConfirmationModal"),
  { ssr: false }
) as React.FunctionComponent<ConfirmationModalProps>;
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const RejectionReasonModal = ({
  setRejectionModalOpen,
  rejectionReasonDropdown,
  handleApproveOrRejectRx,
}: {
  setRejectionModalOpen: Dispatch<SetStateAction<boolean>>;
  rejectionReasonDropdown: any;
  handleApproveOrRejectRx: (
    isApprove: boolean,
    OnlineRxRejectionTypeId?: number,
    OnlineRxRemark?: string
  ) => void;
}) => {
  const [confirmationModal, setConfirmationModalOpen] = React.useState(false);
  const [selectedReason, setSelectedReason] = React.useState<{
    Id: number;
    Code: string;
    Description: string;
    error: boolean;
  }>({
    Id: 0,
    Code: "",
    Description: "",
    error: false,
  });
  const [remark, setRemark] = React.useState<string>("");
  function handleRejectRxClick(): void {
    handleApproveOrRejectRx(false, selectedReason.Id, remark);
  }

  function handleReasonChange(e: SelectChangeEvent<unknown>): void {
    const selectedReason = rejectionReasonDropdown.find(
      (item: any) => item.Id === e.target.value
    );
    setSelectedReason({ ...selectedReason, error: false });
  }

  return (
    <div className={style.rejectionReasonModalWrapper}>
      <div
        className={style.crossIcon}
        onClick={() => setRejectionModalOpen(false)}
      >
        <IconSVG
          width="12"
          height="12"
          viewBox="0 0 16 16"
          fill="#000000"
          name="modal_cross"
        />
      </div>
      <div className={style.rejectionReasonBody}>
        <div className={style.selectArea}>
          <span>Verification Fail Reason*</span>
          <Select
            className={`${style.selectStyle} ${
              selectedReason.error ? style.error : ""
            }`}
            onChange={(e) => handleReasonChange(e)}
            value={selectedReason.Id}
            fullWidth
            displayEmpty
          >
            <MenuItem value={0} disabled>
              Select
            </MenuItem>
            {rejectionReasonDropdown.map((item: any) => (
              <MenuItem key={item.id} value={item.Id}>
                {item.Description}
              </MenuItem>
            ))}
          </Select>
        </div>
        <div className={style.textAreaDiv}>
          <span>Remark</span>
          <TextField
            className={style.textAreaStyle}
            placeholder="Enter remark"
            fullWidth
            multiline
            rows={4}
            onChange={(e) => setRemark(e.target.value)}
            value={remark}
          />
        </div>
        <div
          className={`${style.buttonWrapper} ${
            selectedReason.Id === 0 ? style.cursorNotAllowed : ""
          } `}
        >
          <Button
            onClick={() => {
              if (selectedReason.Id === 0) {
                setSelectedReason({ ...selectedReason, error: true });
                return;
              }
              setConfirmationModalOpen(true);
            }}
            className={style.button}
          >
            Reject Rx
          </Button>
        </div>
      </div>
      {confirmationModal && (
        <ConfirmationModal
          content="By Rejecting the Rx, the order will be cancelled and refund will be automatically applied, are you sure you want to continue?"
          open={confirmationModal}
          handleClose={() => setConfirmationModalOpen(false)}
          performAction={() => handleRejectRxClick()}
          Id={0}
          btnOneText="CANCEL"
          btnTwoText="YES, REJECT RX"
        />
      )}
    </div>
  );
};

export default RejectionReasonModal;
