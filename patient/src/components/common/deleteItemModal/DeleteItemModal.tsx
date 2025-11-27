import {
  patientRelationshipType,
  unlinkPatientRelationshipPayloadType,
} from "@/types/Patient.types";
import { AlertColor, Divider, Modal } from "@mui/material";
import style from "./DeleteItemModal.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect, useState } from "react";
import { DeleteItemFromTableProps } from "@/types/common.types";
import { unlinkPatientRelationship } from "@/service/relationships.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { getDefaultStoreIdFromLocalStorage } from "@root/host/src/utils/common.utils";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const DeleteItemModal = (props: DeleteItemFromTableProps) => {
  const {
    deleteModalOpen,
    setDeleteModalOpen,
    rowDataForUnlink,
    patientId,
    setPatientId,
    deleteFromTableName,
  } = props;
  const handleClose = () => setDeleteModalOpen(false);
  const { showSnackBar } = useSnackBar();
  const [storeId, setStoreId] = useState<string | null>(null);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [typeof window !== "undefined" && localStorage]);

  const onUnlinkPatientRelationship = async (data: patientRelationshipType) => {
    const payload: unlinkPatientRelationshipPayloadType = {
      patientId: Number(patientId),
      relatedToPatient: data.RelatedPatientId,
      storeId: storeId ? Number(storeId) : Number(getDefaultStoreIdFromLocalStorage()),
    };
    unlinkPatientRelationship(payload)
      .then((response) => {
        showSnackBar(
          response?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setDeleteModalOpen(false);
        props.setIsAddEditRelationship &&
          props.setIsAddEditRelationship(!props.isAddEditRelationship);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleUnlinkRelationship = () => {
    rowDataForUnlink && onUnlinkPatientRelationship(rowDataForUnlink);
  };

  return (
    <>
      <Modal
        open={deleteModalOpen}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        data-testid="del-modal-comp"
      >
        <div className={style.modalContainer}>
          <div className={style.headingwrapper}>
            <h1 className={style.headingText}>Delete Relationship</h1>
            <div className={style.closeIconWrapper} onClick={handleClose}>
              <IconSVG
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="#4d4d4d"
                name="modal_cross"
              />
            </div>
          </div>
          <Divider className={style.lineColor} />
          <div className={style.modalContent}>
            <h1 className={style.contentMessage}>
              Do you want to Delete the added {deleteFromTableName} ?
            </h1>
            <div className={style.actionContent}>
              <button
                className={style.tertiaryButtonStyle}
                onClick={handleClose}
              >
                CANCEL
              </button>
              <button
                className={style.primaryButtonStyle}
                onClick={handleUnlinkRelationship}
              >
                YES
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default DeleteItemModal;
