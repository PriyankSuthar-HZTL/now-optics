import {
  EyecareDetailProps,
  EyecareDetailsSharedrops,
  EyecareverviewSectionProps,
  ProductDetailType,
} from "@/types/ProductDetail.types";
import EyeCareDescriptionSection from "./eyeCareDescriptionSection/EyeCareDescriptionSection";
import ImageCarousel from "../common/ImageCarousel/ImageCarousel";
import EyeCareOverviewSection from "./eyeCareOverviewSection/EyeCareOverviewSection";
import NeedEyeExam from "../common/needEyeExam/NeedEyeExam";
import { Box, useMediaQuery } from "@mui/material";
import styles from "./EyeCare.module.scss";

const EyeCareLeftSection = (props: EyecareverviewSectionProps) => {
  const tablet_medium = useMediaQuery("(max-width:900px)");
  return (
    <div>
      <section>
        <ImageCarousel
          productData={props.eyeCareDetails as ProductDetailType}
        />
        {tablet_medium && (
          <EyeCareOverviewSection
            eyeCareDetails={props.eyeCareDetails as ProductDetailType}
            overviewProps={props.overviewProps}
          />
        )}
        <EyeCareDescriptionSection
          productData={props.eyeCareDetails as ProductDetailType}
        />
      </section>
    </div>
  );
};

const EyeCareRightSection = (props: EyecareverviewSectionProps) => {
  const tablet_medium = useMediaQuery("(max-width:900px)");
  return (
    <div>
      <section>
        {!tablet_medium && (
          <EyeCareOverviewSection
            eyeCareDetails={props.eyeCareDetails as ProductDetailType}
            overviewProps={props.overviewProps}
          />
        )}
        <NeedEyeExam
          freeShippingText={props?.eyeCareDetails?.FreeShippingText}
        />
      </section>
    </div>
  );
};

const EyeCare = (props: EyecareDetailProps) => {
  const { eyeCareDetails } = props;

  const sharedOverviewProps: EyecareDetailsSharedrops = {
    userType: props.userType,
    currentStockQuantity: props.currentStockQuantity,
    isloading: props.isloading,
    IsDirectSupplyFromVendor: props.IsDirectSupplyFromVendor,
    patientGuestStockQuantity: props.patientGuestStockQuantity,
    setSelectedOtcProductQty: props.setSelectedOtcProductQty,
    handleAddToCart: props.handleAddToCart,
    setSelectedPatient: props.setSelectedPatient,
    selectedOtcProductQty: props.selectedOtcProductQty,
    toggleSelectPatientModal: props.toggleSelectPatientModal,
    storeDcStockQty: props.storeDcStockQty,
    easyReorderData: props.easyReorderData,
    selectedEasyReorderFrequency: props.selectedEasyReorderFrequency,
    setSelectedEasyReorderFrequency: props.setSelectedEasyReorderFrequency,
  };

  return (
    <Box className={styles.productWrapper}>
      <section className={styles.leftSection}>
        <EyeCareLeftSection
          eyeCareDetails={eyeCareDetails as ProductDetailType}
          overviewProps={sharedOverviewProps}
        />
      </section>
      <section className={styles.rightSection}>
        <EyeCareRightSection
          eyeCareDetails={eyeCareDetails as ProductDetailType}
          overviewProps={sharedOverviewProps}
        />
      </section>
    </Box>
  );
};

export default EyeCare;
