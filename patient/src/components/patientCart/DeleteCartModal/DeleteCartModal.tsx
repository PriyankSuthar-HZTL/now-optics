import dynamic from "next/dynamic";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { Divider, Modal } from "@mui/material";
import { FunctionComponent } from "react";
import { DeleteItemFromTableProps } from "@/types/carts.type";

import style from "./DeleteCartModal.module.scss";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const DeleteCartModal = (props: DeleteItemFromTableProps) => {
  const { deleteModalOpen, setDeleteModalOpen, onOk } = props;

  const handleClose = () => setDeleteModalOpen(false);

  const onYes = () => {
    onOk();
    handleClose();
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
              Do you want to Delete the saved cart item ?
            </h1>
            <div className={style.actionContent}>
              <button
                className={style.tertiaryButtonStyle}
                onClick={handleClose}
              >
                CANCEL
              </button>
              <button className={style.primaryButtonStyle} onClick={onYes}>
                YES
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default DeleteCartModal;
