import React from "react";
import styles from "./Summary.module.scss";
import { summaryPropsType } from "@/types/Prescription.types";

const Summary = ({
  handleEdit,
  userSelecteData,
  productData,
}: summaryPropsType) => {
  return (
    <div className={styles.prescriptionSummary}>
      <div className={styles.row}>
        <div className={styles.leftContainer}>
          <p className={styles.name}>
            {" "}
            {productData?.FrameDetail?.ProductName}
          </p>
          <div className={styles.typeContainer}>
            <p className={styles.type}>
              {productData?.FrameDetail?.VariantNumber}
            </p>
            <div
              data-testid="prescription-summary-edit-button"
              className={styles.editButton}
              onClick={() => handleEdit(0)}
            >
              Edit
            </div>
          </div>
        </div>
        <p className={styles.price}>${productData?.FrameDetail?.Price}</p>
      </div>
      <div className={styles.row}>
        <div className={styles.leftContainer}>
          <p className={styles.name}>Prescription Type</p>
          <div className={styles.typeContainer}>
            <p className={styles.type}>{userSelecteData.LensTypeName}</p>
            <div
              data-testid="prescription-summary-edit-button"
              className={styles.editButton}
              onClick={() => handleEdit(1)}
            >
              Edit
            </div>
          </div>
        </div>
        <p className={styles.price}>${userSelecteData.SellingPrice}</p>
      </div>
      <div className={styles.row}>
        <div className={styles.leftContainer}>
          <p className={styles.name}> Lens Material</p>
          <div className={styles.typeContainer}>
            <p className={styles.type}>
              {userSelecteData.LensMaterials.LensMaterialName}
            </p>
            <div
              data-testid="prescription-summary-edit-button"
              className={styles.editButton}
              onClick={() => handleEdit(2)}
            >
              Edit
            </div>
          </div>
        </div>
        <p className={styles.price}>
          ${userSelecteData.LensMaterials.SellingPrice}
        </p>
      </div>
      <div className={styles.row}>
        <div className={styles.leftContainer}>
          <p className={styles.name}> Addons</p>
          <div className={styles.typeContainer}>
            <p className={styles.type}>
              {userSelecteData.LensMaterials.LensOptions.LensOptionName}
            </p>
            <div
              data-testid="prescription-summary-edit-button"
              className={styles.editButton}
              onClick={() => handleEdit(3)}
            >
              Edit
            </div>
          </div>
        </div>
        <p className={styles.price}>
          ${userSelecteData.LensMaterials.LensOptions.SellingPrice}
        </p>
      </div>
    </div>
  );
};

export default Summary;
