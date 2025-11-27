import { FrameOverviewSectionProps } from "@/types/ProductDetail.types";
import { Box, Button, Skeleton } from "@mui/material";
import React, { FunctionComponent } from "react";
import styles from "./FrameOverviewSection.module.scss";
import { PRODUCT_TYPE } from "@/constants/pdp.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { USER_TYPE } from "@root/host/src/constants/common.constants";
import dynamic from "next/dynamic";
import { useAppSelector } from "@root/host/src/store/useStore";
import { productTypeCode } from "@/constants/productDetail.constants";
import { useRouter } from "next/router";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

function FrameOverviewSection(props: FrameOverviewSectionProps) {
  const { frameDetails } = props;
  const {
    userType,
    patientGuestStockQuantity,
    currentStockQuantity,
    isloading,
    storeDcStockQty,
    IsDirectSupplyFromVendor,
    toggleStockQuantityModal,
    patientId,
    toggleSelectPatientModal,
    handleAddToCart,
    toggleSelectLensesModal,
    setIsFrameOnly,
    setShowSearchScreen,
    onGuestSelectLensesClick,
  } = props.overviewProps;
  const isAgent = useAppSelector((state) => state.cdcView.data.isAgent);
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const router = useRouter();

  function getStockQtyBtnText() {
    if (IsDirectSupplyFromVendor) {
      return "STOCK QUANTITY: AVAILABLE";
    }
    if (storeDcStockQty && storeDcStockQty.storeStockQty > 0) {
      return `STOCK QUANTITY: ${storeDcStockQty.storeStockQty}`;
    } else if (storeDcStockQty && storeDcStockQty.dcStockQty > 0) {
      return "DC IN STOCK";
    } else {
      return "";
    }
  }

  const handleFrameOnlyClick = () => {
    if (userType === USER_TYPE.ASSOCIATE && !isAgent) {
      if (
        frameDetails?.ProductType === productTypeCode.FRAME &&
        userType !== USER_TYPE.ASSOCIATE &&
        patientId
      ) {
        return handleAddToCart && handleAddToCart(true);
      }
      if (
        userType === USER_TYPE.ASSOCIATE &&
        typeof window !== "undefined" &&
        JSON.parse(localStorage.getItem("CurrentSelectedPatient") as string)
          ?.Id &&
        localStorage.getItem("isContinueShopping") === "true"
      ) {
        return handleAddToCart && handleAddToCart(true);
      } else if (
        userType === USER_TYPE.ASSOCIATE &&
        localStorage.getItem("isContinueShopping") !== "true" &&
        router?.query?.PatientId
      ) {
        return handleAddToCart && handleAddToCart(true);
      } else {
        toggleSelectPatientModal && toggleSelectPatientModal(true);
      }
      setIsFrameOnly && setIsFrameOnly(true);
    } else {
      toggleSelectLensesModal && toggleSelectLensesModal(true);
    }
  };

  const handleSelectLensesClick = () => {
    if (userType === USER_TYPE.ASSOCIATE && !isAgent) {
      setIsFrameOnly && setIsFrameOnly(false);
      if (
        userType === USER_TYPE.ASSOCIATE &&
        typeof window !== "undefined" &&
        JSON.parse(localStorage.getItem("CurrentSelectedPatient") as string)
          ?.Id &&
        localStorage.getItem("isContinueShopping") === "true"
      ) {
        toggleSelectPatientModal && toggleSelectPatientModal(true);
        setShowSearchScreen && setShowSearchScreen(true);
      } else {
        toggleSelectPatientModal && toggleSelectPatientModal(true);
      }
    } else {
      setIsFrameOnly && setIsFrameOnly(false);
      onGuestSelectLensesClick && onGuestSelectLensesClick(true);
    }
  };

  return (
    <Box className={styles.overviewWrapper}>
      <Box component={"h1"} className={styles.name}>
        {frameDetails?.FrameDetail?.ProductName}
        {userType === USER_TYPE.ASSOCIATE && !isAgent && (
          <div className={styles.model}>
            {frameDetails?.FrameDetail?.Model} | SKU{" "}
            {frameDetails?.FrameDetail?.VariantNumber}
          </div>
        )}
      </Box>
      <Box className={styles.middleContainer}>
        <Box className={styles.priceTagContainer}>
          {(userType !== USER_TYPE.ASSOCIATE || isAgent) &&
            frameDetails?.FrameDetail?.ListPrice !==
              frameDetails?.FrameDetail?.Price && (
              <Box className={styles.lineThroughPrice}>
                <span className={styles.oldPrice}>
                  ${frameDetails?.FrameDetail?.ListPrice?.toFixed(2)}
                </span>
              </Box>
            )}
          <span className={styles.price}>
            ${frameDetails?.FrameDetail?.Price?.toFixed(2)}
          </span>
        </Box>
        {(userType !== USER_TYPE.ASSOCIATE || isAgent) && (
          <Box className={styles.highlightedTag}>
            {frameDetails?.FrameDetail?.DiscountText && (
              <Box className={styles.tagWrapper}>
                <span className={styles.tagText}>
                  {frameDetails?.FrameDetail?.DiscountText}
                </span>
              </Box>
            )}
            {frameDetails?.FreeShippingText && (
              <Box className={styles.tagWrapper}>
                <span className={styles.tagText}>Free shipping *</span>
              </Box>
            )}
          </Box>
        )}
      </Box>
      {(userType !== USER_TYPE.ASSOCIATE || isAgent) &&
        patientGuestStockQuantity !== null &&
        patientGuestStockQuantity === 0 &&
        (isloading ? (
          <Skeleton variant="text" width="100px" height={"25px"} />
        ) : (
          <p className={styles.outOfStockMessage}>Out of stock</p>
        ))}
      {userType === USER_TYPE.ASSOCIATE &&
        !isAgent &&
        !isCDC &&
        getStockQtyBtnText() && (
          <Button
            className={styles.qtyStatusButton}
            onClick={() =>
              toggleStockQuantityModal && toggleStockQuantityModal(true)
            }
            data-testid="open-stock-quantity-modal"
          >
            {getStockQtyBtnText()}
          </Button>
        )}
      {userType === USER_TYPE.ASSOCIATE &&
        !isAgent &&
        currentStockQuantity === "0" &&
        !IsDirectSupplyFromVendor &&
        (isloading ? (
          <Skeleton variant="text" width="100px" height={"25px"} />
        ) : (
          <p className={styles.outOfStockMessage}>Out of stock</p>
        ))}
      <Box className={styles.buttonSection}>
        <Box
          className={`${styles.selectButtonsContainer} ${
            frameDetails?.FrameDetail?.Type !== PRODUCT_TYPE.SUNGLASSES
              ? styles.changeDirection
              : ""
          }`}
        >
          <Button
            className={`${styles.selectLenses} ${
              (userType === USER_TYPE.ASSOCIATE &&
                (isCDC || currentStockQuantity === "0")) ||
              patientGuestStockQuantity === 0
                ? styles.disableForStockZero
                : ""
            }`}
            onClick={() => handleSelectLensesClick()}
            data-testid="open-select-patient-modal"
            disabled={
              (userType === USER_TYPE.ASSOCIATE &&
                (isCDC || currentStockQuantity === "0")) ||
              patientGuestStockQuantity === 0
            }
          >
            <span>SELECT LENSES</span>{" "}
            <IconSVG
              width="8"
              height="11"
              viewBox="0 0 10 15"
              fill="none"
              name="arrow_right"
              stroke={
                (userType === USER_TYPE.ASSOCIATE &&
                  (isCDC || currentStockQuantity === "0")) ||
                patientGuestStockQuantity === 0
                  ? "#adaaa8"
                  : "var(--primary-color)"
              }
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Button>
          <Button
            className={`${
              frameDetails?.FrameDetail?.Type !== PRODUCT_TYPE.SUNGLASSES
                ? styles.linkFrameOnly
                : styles.selectLenses
            } 
            ${
              (userType === USER_TYPE.ASSOCIATE &&
                (isCDC || currentStockQuantity === "0")) ||
              patientGuestStockQuantity === 0
                ? styles.disableForStockZero
                : ""
            }
            `}
            onClick={() => handleFrameOnlyClick()}
            disabled={
              (userType === USER_TYPE.ASSOCIATE &&
                (isCDC || currentStockQuantity === "0")) ||
              patientGuestStockQuantity === 0
            }
          >
            <span>
              {frameDetails?.FrameDetail?.Type === PRODUCT_TYPE.SUNGLASSES
                ? "BUY SUNGLASS AS-IS"
                : "FRAME ONLY"}
            </span>
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

export default FrameOverviewSection;
