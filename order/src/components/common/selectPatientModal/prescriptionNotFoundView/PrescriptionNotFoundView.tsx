import Image from "next/image";
import React from "react";
import styles from "./PrescriptionNotFoundView.module.scss";
import crossIcon from "../../../../../../assets/Images/icons/crossIcon.svg";
import { prescriptionNotFoundViewPropsType } from "@/types/ProductDetail.types";
import rightArrow from "../../../../../../assets/Images/icons/arrow.svg";
import { useRouter } from "next/router";
import { setValidateFalseToStorage } from "@/utils/common.utils";
import { USER_TYPE } from "@root/host/src/constants/common.constants";

const PrescriptionNotFoundView = ({
  toggle,
  type,
  continueWithoutPrescriptionVisible = true,
  handleShowPrescription,
  handleAddNewPrescriptionClick,
  userType,
}: prescriptionNotFoundViewPropsType) => {
  const router = useRouter();

  function redirectToAppointments() {
    if (userType === USER_TYPE.PATIENT) {
      return router.push("/book-eye-exam");
    }
    router.push("/appointments");
  }

  return (
    <div className={styles.selectPatientModalContainer}>
      <Image
        src={crossIcon}
        alt="cross-icon"
        height={12}
        width={12}
        className={styles.crossIcon}
        onClick={toggle}
        data-testid="prescriptionNotFoundView-cross"
      />

      <span
        className={styles.heading}
        data-testid="prescriptionNotFoundView-heading"
      >
        No prescription found
      </span>
      <div className={styles.buttonsContainer}>
        <div
          className={styles.continueButton}
          data-testid="prescriptionNotFoundView-button-one"
          onClick={() => {
            if (type === "not_found") handleShowPrescription();
            if (type === "expired") redirectToAppointments();
          }}
        >
          {type === "expired"
            ? "BOOK EYE EXAM"
            : "Continue Without a prescription"}
        </div>
        <div
          className={styles.addButton}
          data-testid="prescriptionNotFoundView-button-two"
          onClick={handleAddNewPrescriptionClick}
        >
          {type === "expired" ? "Add New Prescription" : "Add a Prescription"}
        </div>
      </div>
      {type === "expired" && continueWithoutPrescriptionVisible && (
        <div
          className={styles.bottomButton}
          data-testid="prescriptionNotFoundView-continue"
          onClick={() => {
            handleShowPrescription();
            setValidateFalseToStorage("ValidateRx");
          }}
        >
          Continue without Prescription{" "}
          <Image src={rightArrow} alt="arrow" height={12} width={8} />
        </div>
      )}
    </div>
  );
};

export default PrescriptionNotFoundView;
