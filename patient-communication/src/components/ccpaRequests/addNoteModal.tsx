import IconButton from "@mui/material/IconButton";
import CloseIcon from "@root/assets/Images/icons/crossIcon.svg";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Dispatch, FC, SetStateAction, useState } from "react";
import styles from "./CCPARequests.module.scss";
import InputBox from "../common/input/InputBox";
import { useSnackBar } from "@/contexts/SnackbarContext";
import { getErrorMessage } from "@/utils/helpers";
import { AddNote } from "@/service/patientCommunication.service";

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as FC<PrimaryModalDTO>;

const AddNoteModal: FC<{
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  closeModal: () => void;
  CcpaId: number;
  fetchStatusGrid: () => Promise<void>;
}> = ({ open, closeModal, CcpaId, fetchStatusGrid }) => {
  const { showSnackBar } = useSnackBar();
  const [note, setNote] = useState("");
  const handleAddNote = async () => {
    try {
      const response = await AddNote({
        CcpaId,
        Note: note,
      });
      showSnackBar(response.data?.SuccessMessage, "success");
      setNote("");
      fetchStatusGrid();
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
            <h4>Add Note</h4>
            <IconButton onClick={closeModal}>
              <Image src={CloseIcon} alt="close icon" height={16} width={16} />
            </IconButton>
          </div>
          <div className={styles.modalContent}>
            <InputBox
              id="Notemodal-textbox"
              labelName="Note"
              placeHolderName="Enter Note"
              value={note}
              handler={(e) => setNote(e.target.value)}
              type="text"
              required={false}
            />
          </div>
          <div className={styles.modalFooter}>
            <button onClick={handleAddNote}>Save</button>
          </div>
        </div>
      }
    />
  );
};

export default AddNoteModal;
