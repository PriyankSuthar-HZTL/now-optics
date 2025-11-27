import React from "react";
import { useRouter } from "next/router";

import {
  SelectedLensType,
  SingleLensWarningModelType,
} from "@/types/ProductDetail.types";

import styles from "./SingleLensWarningModel.module.scss";
import { USER_TYPE } from "@root/host/src/constants/common.constants";

const SingleLensWarningModel = ({
  contactBoxSelection,
  productName,
  productBrand,
  colorId,
  masterProductId,
  model,
  variantId,
  patientId,
  userId,
  userType,
  setModelOpen,
  setShowSelectPatientModal,
  toggleSelectLensesModal,
  brandId,
  setShowSearchScreen,
  productEligibleForEasyReorder,
  selectedEasyReorderFrequency,
}: SingleLensWarningModelType) => {
  const router = useRouter();

  const isLeftLens = contactBoxSelection?.left !== 0;
  const eyeName = isLeftLens ? "right" : "left";

  const onYes = () => {
    if (userType === USER_TYPE.ASSOCIATE) {
      const addedLens =
        JSON.parse(localStorage.getItem("selectedLens") as string) || [];
      const selectedLens: SelectedLensType[] = [
        ...addedLens,
        {
          lensType: isLeftLens ? "left" : "right",
          lensQuantity: isLeftLens
            ? contactBoxSelection?.left
            : contactBoxSelection?.right,
          patientId: patientId,
          productName: productName,
          productBrand: productBrand,
          colorId: colorId,
          masterProductId: masterProductId,
          model: model,
          variantId: variantId,
          brandId: brandId,
          productEligibleForEasyReorder: productEligibleForEasyReorder,
          selectedEasyReorderFrequency: selectedEasyReorderFrequency,
        },
      ];

      localStorage.setItem("selectedLens", JSON.stringify(selectedLens));
    } else if (userType === USER_TYPE.PATIENT) {
      const selectedLens: SelectedLensType[] = [
        {
          lensType: isLeftLens ? "left" : "right",
          lensQuantity: isLeftLens
            ? contactBoxSelection?.left
            : contactBoxSelection?.right,
          patientId: userId,
          productName: productName,
          productBrand: productBrand,
          colorId: colorId,
          masterProductId: masterProductId,
          model: model,
          variantId: variantId,
          brandId: brandId,
          productEligibleForEasyReorder: productEligibleForEasyReorder,
          selectedEasyReorderFrequency: selectedEasyReorderFrequency,
        },
      ];

      localStorage.setItem("selectedLens", JSON.stringify(selectedLens));
    } else {
      const selectedLens: SelectedLensType[] = [
        {
          lensType: isLeftLens ? "left" : "right",
          lensQuantity: isLeftLens
            ? contactBoxSelection?.left
            : contactBoxSelection?.right,
          patientId: null,
          productName: productName,
          productBrand: productBrand,
          colorId: colorId,
          masterProductId: masterProductId,
          model: model,
          variantId: variantId,
          brandId: brandId,
          productEligibleForEasyReorder: productEligibleForEasyReorder,
          selectedEasyReorderFrequency: selectedEasyReorderFrequency,
        },
      ];

      localStorage.setItem("selectedLens", JSON.stringify(selectedLens));
    }

    setModelOpen(false);
    router?.push({
      pathname: "/catalog/contacts/",
      query: { ...router?.query },
    });
  };

  const onNo = () => {
    if (userType === USER_TYPE.ASSOCIATE) {
      if (
        typeof window !== "undefined" &&
        JSON.parse(localStorage.getItem("CurrentSelectedPatient") as string)
          ?.Id &&
        localStorage.getItem("isContinueShopping") === "true"
      ) {
        setShowSelectPatientModal(true);
        setShowSearchScreen && setShowSearchScreen(true);
      } else {
        setShowSelectPatientModal(true);
      }
      localStorage.removeItem("selectedLens");
    } else if (userType === USER_TYPE.PATIENT) {
      toggleSelectLensesModal(false);
      localStorage.removeItem("selectedLens");
    } else {
      toggleSelectLensesModal(false);
      localStorage.removeItem("selectedLens");
    }
    setModelOpen(false);
  };

  return (
    <div className={styles.singleLensModal}>
      <div className={styles.singleLensContent}>
        <span
          className={styles.singleLensHeading}
        >{`Do you need a different brand for your ${eyeName} eye ?`}</span>
      </div>
      <div className={styles.singleLensActionContainer}>
        <button className={styles.singleLensPrimaryButton} onClick={onYes}>
          <span>Yes</span>
        </button>
        <button className={styles.singleLensSecondaryButton} onClick={onNo}>
          <span>No</span>
        </button>
      </div>
    </div>
  );
};

export default SingleLensWarningModel;
