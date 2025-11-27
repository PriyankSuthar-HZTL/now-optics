import React, { FunctionComponent } from "react";
import dynamic from "next/dynamic";
import styles from "./AddInsuranceModal.module.scss";
import { Button, Modal } from "@mui/material";
import { addInsuranceModalPropsType } from "@/types/Prescription.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { addInsuranceConstants } from "../../../constants/prescription.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const AddInsuranceModal = ({
  toggle,
  isVisible,
}: addInsuranceModalPropsType) => {
  return (
    <Modal
      open={isVisible}
      onClose={toggle}
      sx={{
        display: "flex",
        justifyContent: "flex-end",
      }}
      data-testid="prescription-addinsurance-modal"
    >
      <div className={styles.addInsuranceSlide}>
        <div
          className={styles.crossIcon}
          onClick={toggle}
          data-testid="addinsurance-cross-icon"
        >
          <IconSVG
            width="25"
            height="25"
            viewBox="0 0 40 40"
            fill="none"
            fillP="#000000"
            name="modal_cross"
          />
        </div>
        <span className={styles.heading}>Check your insurance eligibility</span>
        <br />
        <span className={styles.description}>
          We accept most vision insurance plans online, saving you time and
          money
        </span>
        <br />
        <span className={styles.readMore}>Read More</span>
        <div className={styles.inputContainer}>
          <span className={styles.inputlabel}>
            Select your insurance provider *
          </span>
          <select className={styles.input}>
            <option>option1</option>
          </select>
        </div>
        <div className={styles.inputContainer}>
          <span className={styles.inputlabel}>ID/Member ID *</span>
          <input type="text" className={styles.input} />
        </div>
        <div className={styles.buttoncontainer}>
          <Button
            variant="contained"
            className={styles.applyBtn}
            endIcon={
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
            }
          >
            APPLY INSURANCE
          </Button>
        </div>
        <div className={styles.bottomDescriptionContainer}>
          <span className={styles.heading}>
            We also accept out-of-network plans
          </span>
          <span className={styles.description}>
            e accept &quot;out-of-network&quot; benefits for VSP members, which
            we apply towards your total purchase and submit claim on your behalf
            to VSP for payments
          </span>
          <span className={styles.description}>
            Don&apos;t see your insurance listed? Call this store at{" "}
            <span>{addInsuranceConstants.NUMBER}</span> to check for additional
            accepeted plans.
          </span>
        </div>
      </div>
    </Modal>
  );
};

export default AddInsuranceModal;
