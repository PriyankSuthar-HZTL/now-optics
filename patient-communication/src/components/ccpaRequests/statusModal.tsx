import IconButton from "@mui/material/IconButton";
import CloseIcon from "@root/assets/Images/icons/crossIcon.svg";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Dispatch, FC, SetStateAction, useState } from "react";
import styles from "./CCPARequests.module.scss";
import InputBox from "../common/input/InputBox";
import { useSnackBar } from "@/contexts/SnackbarContext";
import { UpdateCCPAStatus } from "@/service/patientCommunication.service";
import { getErrorMessage } from "@/utils/helpers";

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as FC<PrimaryModalDTO>;

const StatusModal: FC<{
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  closeModal: () => void;
  status: string;
  fetchMainGrid: () => Promise<void>;
  StatusId: number;
  CcpaId: number;
}> = ({ open, closeModal, StatusId, status, CcpaId, fetchMainGrid }) => {
  const { showSnackBar } = useSnackBar();
  const [note, setNote] = useState("");
  const handleUpdateStatus = async () => {
    try {
      const response = await UpdateCCPAStatus({
        CcpaId,
        StatusId,
        Note: note,
      });
      showSnackBar(response.data?.SuccessMessage, "success");
      fetchMainGrid();
      closeModal();
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      showSnackBar(errorMessage, "error");
    }
  };

  return (
    <PrimaryModal
      modalOpen={open}
      cstmStyle="patientCommunicationStatusModal"
      modalInner={
        <div className={styles.paymentsModalContainer}>
          <div className={styles.modalHeader}>
            <h4>Add Remark</h4>
            <IconButton onClick={closeModal}>
              <Image src={CloseIcon} alt="close icon" height={16} width={16} />
            </IconButton>
          </div>
          <div className={styles.modalContent}>
            <InputBox
              id="Notemodal-status"
              labelName="New Status"
              placeHolderName="Status"
              value={status}
              type="text"
              required
              disabled
            />
            <InputBox
              id="Notemodal-textbox"
              labelName="Note"
              placeHolderName="Enter Note"
              value={note}
              handler={(e) => setNote(e.target.value)}
              type="text"
              required={false}
              multiline={true}
            />
          </div>
          <div className={styles.modalFooter}>
            <button onClick={handleUpdateStatus}>Save</button>
          </div>
        </div>
      }
    />
  );
};

export default StatusModal;
