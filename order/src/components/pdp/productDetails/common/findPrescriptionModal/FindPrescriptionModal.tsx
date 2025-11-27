import React, { FunctionComponent } from "react";
import styles from "./FindPrescription.module.scss";
import { IconButton, Modal } from "@mui/material";
import { findPrescriptionProps } from "@/types/ProductDetail.types";
import dynamic from "next/dynamic";
import { IconDTO } from "../../../../../../../host/src/types/IconSVG.types";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const FindPrescriptionModal = ({
  isVisible,
  toggle,
  handleBackClick,
}: findPrescriptionProps) => {
  return (
    <Modal
      open={isVisible}
      onClose={toggle}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div className={styles.findPrescriptionModal}>
        <IconButton
          className={styles.crossIcon}
          onClick={toggle}
          data-testid="cross-icon"
        >
          <IconSVG
            width="25"
            height="25"
            viewBox="0 0 40 40"
            fill="none"
            fillP="#000000"
            name="modal_cross"
          />
        </IconButton>
        <span className={styles.title}>Prescription Lookup</span>
        <div className={styles.inputContainer}>
          <input
            className={styles.inputBox}
            type="text"
            placeholder="First Name"
          />
          <input
            className={styles.inputBox}
            type="number"
            placeholder="Mobile Number"
          />
          <input
            className={styles.inputBox}
            type="date"
            placeholder="Date of Birth"
          />
          <div className={styles.findButton}>Find Prescription</div>
        </div>
        <div className={styles.backAndContinueContainer}>
          <div className={styles.backButton} onClick={handleBackClick}>
            <IconSVG
              width="12"
              height="12"
              viewBox="0 0 40 40 "
              fill="none"
              fillP="#000000"
              name="arrow_left_bold"
            />
            Back
          </div>
          <div className={styles.continueButton}>
            Continue Without Prescription{" "}
            <IconSVG
              width="12"
              height="12"
              viewBox="0 0 40 40"
              fill="none"
              fillP="#000000"
              name="arrow_right_bold"
            />
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default FindPrescriptionModal;
