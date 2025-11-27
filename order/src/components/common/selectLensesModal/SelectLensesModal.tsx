import React, { FunctionComponent } from "react";
import Image from "next/image";
import crossIcon from "../../../../../assets/Images/icons/crossIcon.svg";
import styles from "./SelectLensesModal.module.scss";
import { selectLensesProps } from "@/types/ProductDetail.types";
import { Modal, Button } from "@mui/material";
import { setValidateFalseToStorage } from "@/utils/common.utils";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const SelectLensesModal = ({
  toggle,
  isVisible,
  handleAddPrescription,
  handleFindPrescription,
  handleContinueWithoutPrescription,
}: selectLensesProps) => {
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
      <div className={styles.innerContainer}>
        <Image
          src={crossIcon}
          alt="cross-icon"
          className={styles.crossIcon}
          onClick={toggle}
          width={12}
          height={12}
        />
        <span className={styles.title} data-testid="select-lense-modal-title">
          For a more personalized experience,
          <br />
          please choose one of the options below:
        </span>
        <div className={styles.cardsContainer}>
          <div className={styles.card}>
            <span
              className={styles.cardText}
              data-testid="select-lense-modal-existing-patient"
            >
              Existing patient
            </span>
            <Button
              className={styles.btnColor}
              onClick={handleFindPrescription}
              data-testid="select-lense-modal-find-prescription"
            >
              find prescription
              <IconSVG
                width="8"
                height="11"
                viewBox="0 0 10 15"
                fill="none"
                name="arrow_right"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Button>
          </div>
          <div className={styles.card}>
            <span
              className={styles.cardText}
              data-testid="select-lense-modal-new-patient"
            >
              New patient
            </span>
            <Button
              className={styles.btnColor}
              onClick={handleAddPrescription}
              data-testid="select-lense-modal-add-prescription"
            >
              Add prescription
              <IconSVG
                width="8"
                height="11"
                viewBox="0 0 10 15"
                fill="none"
                name="arrow_right"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Button>
          </div>
        </div>
        {handleContinueWithoutPrescription ? (
          <div
            className={styles.continueButton}
            onClick={() => {
              handleContinueWithoutPrescription();
              setValidateFalseToStorage("ValidateRx");
            }}
            data-testid="select-lense-modal-continue-button"
          >
            Continue without prescription
            <IconSVG
              width="8"
              height="11"
              viewBox="0 0 10 15"
              fill="none"
              stroke="var(--black)"
              name="arrow_right"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </div>
        ) : (
          <></>
        )}
      </div>
    </Modal>
  );
};

export default SelectLensesModal;
