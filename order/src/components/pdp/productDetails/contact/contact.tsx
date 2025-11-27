import {
  ContactLensDetailProps,
  ContactLensOverviewSectionProps,
  ContactLensSharedProps,
  ProductDetailType,
} from "@/types/ProductDetail.types";
import ContactDescriptionSection from "./contactDescriptionSection/ContactDescriptionSection";
import ContactOverviewSection from "./contactOverviewSection/ContactOverviewSection";
import ImageCarousel from "../common/ImageCarousel/ImageCarousel";
import NeedEyeExam from "../common/needEyeExam/NeedEyeExam";
import { Box, useMediaQuery } from "@mui/material";
import styles from "./Contact.module.scss";

const ContactLeftSection = (props: ContactLensOverviewSectionProps) => {
  const tablet_medium = useMediaQuery("(max-width:900px)");
  return (
    <div>
      <section>
        <ImageCarousel
          productData={props.contactDetails as ProductDetailType}
        />
        {tablet_medium && (
          <ContactOverviewSection
            contactDetails={props.contactDetails}
            overviewProps={props.overviewProps}
          />
        )}
        <ContactDescriptionSection
          productData={props.contactDetails as ProductDetailType}
        />
      </section>
    </div>
  );
};

const ContactRightSection = (props: ContactLensOverviewSectionProps) => {
  const tablet_medium = useMediaQuery("(max-width:900px)");
  return (
    <div>
      <section>
        {!tablet_medium && (
          <ContactOverviewSection
            contactDetails={props.contactDetails}
            overviewProps={props.overviewProps}
          />
        )}
        <NeedEyeExam
          freeShippingText={props?.contactDetails?.FreeShippingText}
        />
      </section>
    </div>
  );
};

const Contact = (props: ContactLensDetailProps) => {
  const { contactDetails } = props;

  const sharedOverviewProps: ContactLensSharedProps = {
    userType: props.userType,
    userId: props.userId,
    selectedLens: props.selectedLens,
    setSelectedLens: props.setSelectedLens,
    easyreorderData: props.easyreorderData,
    warningAlertForEasyReorder: props.warningAlertForEasyReorder,
    setWarningAlertForEasyReorder: props.setWarningAlertForEasyReorder,
    contactBoxSelection: props.contactBoxSelection,
    setContactBoxSelection: props.setContactBoxSelection,
    selectedContactColor: props.selectedContactColor,
    toggleSelectLensesModal: props.toggleSelectLensesModal,
    setSelectedLensPack: props.setSelectedLensPack,
    selectedColor: props.selectedColor,
    setShowSingleLensWarningModel: props.setShowSingleLensWarningModel,
    setShowSearchScreen: props.setShowSearchScreen,
    toggleSelectPatientModal: props.toggleSelectPatientModal,
    handleContactLensColorChange: props.handleContactLensColorChange,
    isCDC: props.isCDC,
    selectedEasyReorderFrequency: props.selectedEasyReorderFrequency,
    setSelectedEasyReorderFrequency: props.setSelectedEasyReorderFrequency,
  };
  return (
    <Box className={styles.productWrapper}>
      <section className={styles.leftSection}>
        <ContactLeftSection
          contactDetails={contactDetails as ProductDetailType}
          overviewProps={sharedOverviewProps}
        />
      </section>
      <section className={styles.rightSection}>
        <ContactRightSection
          contactDetails={contactDetails as ProductDetailType}
          overviewProps={sharedOverviewProps}
        />
      </section>
    </Box>
  );
};

export default Contact;
