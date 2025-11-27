import {
  FrameDetailsSharedrops,
  FrameDetailsProps,
  ProductDetailType,
  FrameOverviewSectionProps,
} from "@/types/ProductDetail.types";
import FrameDescriptionSection from "./frameDescriptionSection/FrameDescriptionSection";
import FrameImageWrapper from "./frameiImageWrapper/FrameImageWrapper";
import FrameOverviewSection from "./frameOverviewSection/FrameOverviewSection";
import NeedEyeExam from "../common/needEyeExam/NeedEyeExam";
import { useState } from "react";
import { Box, useMediaQuery } from "@mui/material";
import styles from "./Frame.module.scss";

const FrameLeftSection = (props: FrameOverviewSectionProps) => {
  const tablet_medium = useMediaQuery("(max-width:900px)");
  return (
    <div>
      <section className="leftSection">
        <FrameImageWrapper
          image360Url={null}
          productData={props.frameDetails}
        />
        {tablet_medium && (
          <FrameOverviewSection
            frameDetails={props.frameDetails as ProductDetailType}
            overviewProps={props.overviewProps}
          />
        )}
        <FrameDescriptionSection
          productData={props.frameDetails as ProductDetailType}
        />
      </section>
    </div>
  );
};

const FrameRightSection = (props: FrameOverviewSectionProps) => {
  const tablet_medium = useMediaQuery("(max-width:900px)");
  return (
    <div>
      <section className="styles.rightSection">
        {!tablet_medium && (
          <FrameOverviewSection
            frameDetails={props.frameDetails as ProductDetailType}
            overviewProps={props.overviewProps}
          />
        )}
        <NeedEyeExam freeShippingText={props?.frameDetails?.FreeShippingText} />
      </section>
    </div>
  );
};

const Frame = (props: FrameDetailsProps) => {
  const { frameDetails } = props;

  const sharedOverviewProps: FrameDetailsSharedrops = {
    userType: props.userType,
    userId: props.userId,
    patientGuestStockQuantity: props.patientGuestStockQuantity,
    currentStockQuantity: props.currentStockQuantity,
    isloading: props.isloading,
    storeDcStockQty: props.storeDcStockQty,
    IsDirectSupplyFromVendor: props.IsDirectSupplyFromVendor,
    toggleStockQuantityModal: props.toggleStockQuantityModal,
    patientId: props.patientId,
    toggleSelectPatientModal: props.toggleSelectPatientModal,
    handleAddToCart: props.handleAddToCart,
    toggleSelectLensesModal: props.toggleSelectLensesModal,
    setIsFrameOnly: props.setIsFrameOnly,
    setShowSearchScreen: props.setShowSearchScreen,
    onGuestSelectLensesClick: props.onGuestSelectLensesClick,
  };

  return (
    <Box className={styles.productWrapper}>
      <section className={styles.leftSection}>
        <FrameLeftSection
          frameDetails={frameDetails as ProductDetailType}
          overviewProps={sharedOverviewProps}
        />
      </section>
      <section className={styles.rightSection}>
        <FrameRightSection
          frameDetails={frameDetails as ProductDetailType}
          overviewProps={sharedOverviewProps}
        />
      </section>
    </Box>
  );
};

export default Frame;
