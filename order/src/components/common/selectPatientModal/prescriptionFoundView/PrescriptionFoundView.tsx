import Image from "next/image";
import React, { useEffect } from "react";
import styles from "./PrescriptionFoundView.module.scss";
import crossIcon from "../../../../../../assets/Images/icons/crossIcon.svg";
import { prescriptionFoundViewPropsType } from "@/types/ProductDetail.types";
import {
  getContactLensPrescriptionDetails,
  getPrescriptionById,
} from "@/service/order.service";
import dayjs from "dayjs";
import Button from "@mui/material/Button";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  DATE_TIME_FORMAT_WITH_DAY,
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { AlertColor } from "@mui/material/Alert";
import { productTypeCode } from "@/constants/productDetail.constants";

const PrescriptionFoundView = ({
  toggle,
  handlePrescriptionfoundBack,
  showPrescription,
  selectedPrescriptionId,
  userType,
  contactBoxSelection,
  brandName,
  setShowBrandChangeModel,
  productType,
  eyeglassValues,
  setEyeglassValues,
  brandId,
}: prescriptionFoundViewPropsType) => {
  const [prescriptionKeys, setPrescriptionKeys] = React.useState<string[]>([]);
  const { showSnackBar } = useSnackBar();

  useEffect(() => {
    handleViewPrescription();
  }, []);

  const handleViewPrescription = () => {
    if (userType === USER_TYPE.PATIENT) {
      return getContactLensPrescriptionDetails(
        selectedPrescriptionId?.toString() || ""
      )
        .then((res) => {
          const result = res?.data?.Result;
          setEyeglassValues && setEyeglassValues(result);
          let tempKeyArr: string[] = [];
          Object.keys(result.RightEyeEntity).map((key) => tempKeyArr.push(key));
          setPrescriptionKeys([...tempKeyArr]);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }

    getPrescriptionById(selectedPrescriptionId as number)
      .then((res) => {
        const result = res?.data?.Result;
        setEyeglassValues && setEyeglassValues(result);
        let tempKeyArr: string[] = [];
        Object.keys(result.RightEyeEntity).map((key) => tempKeyArr.push(key));
        setPrescriptionKeys([...tempKeyArr]);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const onNext = () => {
    let leftSelectedLens = brandId;
    let rightSelectedLens = brandId;
    if (typeof window !== "undefined" && localStorage.getItem("selectedLens")) {
      const selectedLens = JSON.parse(
        localStorage.getItem("selectedLens") as string
      );
      const left = selectedLens.filter(
        (lens: any) => lens.lensType === "left"
      )[0];
      const right = selectedLens.filter(
        (lens: any) => lens.lensType === "right"
      )[0];
      if (left) {
        leftSelectedLens = left?.brandId;
      }
      if (right) {
        rightSelectedLens = right?.brandId;
      }
    }
    if (
      (contactBoxSelection?.left !== 0
        ? leftSelectedLens &&
          leftSelectedLens !== eyeglassValues?.LeftEyeEntity?.BrandId
        : false) ||
      (contactBoxSelection?.right !== 0
        ? rightSelectedLens &&
          rightSelectedLens !== eyeglassValues?.RightEyeEntity?.BrandId
        : false)
    ) {
      toggle();
      setShowBrandChangeModel && setShowBrandChangeModel(true);
    } else {
      showPrescription();
    }
  };

  return (
    <div className={styles.selectPatientModalContainer}>
      <Image
        src={crossIcon}
        alt="cross-icon"
        height={12}
        width={12}
        className={styles.crossIcon}
        onClick={toggle}
        data-testid="prescriptionFoundView-cross-icon"
      />
      <div className={styles.prescriptionImageContainer}>
        {/* TODO: Update image when getting that in Response  */}
        {/* <Image
          src=""
          alt="user-prescription-image"
          className={styles.prescriptionImage}
          height={100}
          width={100}
        /> */}
        <h3 className={styles.heading}>{`Expiration Date: ${dayjs(
          eyeglassValues?.ExpirationDate
        ).format(DATE_TIME_FORMAT_WITH_DAY)}`}</h3>
        <div className={styles.valuesContianer}>
          <div className={styles.objectKeysContianer}>
            <h2>Keys</h2>
            <div className={styles.column}>
              {prescriptionKeys.map((key, keyIndex) => (
                <div className={styles.key} key={`key-index-${keyIndex}`}>
                  {key}
                </div>
              ))}
            </div>
          </div>
          {(productType !== productTypeCode.CONTACT ||
            (productType === productTypeCode.CONTACT &&
              contactBoxSelection.right !== 0)) && (
            <div className={styles.valuesContainer}>
              <h2>Right</h2>
              <div className={styles.column}>
                {prescriptionKeys.map((key, valueIndex) => (
                  <div
                    className={styles.value}
                    key={`right-value-index-${valueIndex}`}
                  >
                    {eyeglassValues.RightEyeEntity[key] || "-"}
                  </div>
                ))}
              </div>
            </div>
          )}
          {(productType !== productTypeCode.CONTACT ||
            (productType === productTypeCode.CONTACT &&
              contactBoxSelection.right !== 0 &&
              contactBoxSelection.left !== 0)) && (
            <div className={styles.verticleLine} />
          )}
          {(productType !== productTypeCode.CONTACT ||
            (productType === productTypeCode.CONTACT &&
              contactBoxSelection.left !== 0)) && (
            <div className={styles.valuesContainer}>
              <h2>Left</h2>
              <div className={styles.column}>
                {prescriptionKeys.map((key, valueIndex) => (
                  <div
                    className={styles.value}
                    key={`left-value-index-${valueIndex}`}
                  >
                    {eyeglassValues.LeftEyeEntity[key] || "-"}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <div className={styles.prescriptionScreenButtonContainer}>
        <Button
          className={styles.backButton}
          data-testid="prescriptionFoundView-back"
          onClick={handlePrescriptionfoundBack}
        >
          BACK
        </Button>
        <Button
          className={styles.nextButton}
          data-testid="prescriptionFoundView-next"
          onClick={onNext}
        >
          NEXT
        </Button>
      </div>
    </div>
  );
};

export default PrescriptionFoundView;
