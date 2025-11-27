import { FAQ_DATA } from "@/types/easyReorder.types";
import MeetStanSection from "@/components/home/meetStanSection/meetStanSection";
import IntroSection from "./IntroSection/IntroSection";
import CreateNewSubsSection from "./CreateNewSubsSection/CreateNewSubsSection";
import Product from "./Product/Product";
import FAQ from "./FAQ/FAQ";
import { HomePageDTO } from "@/types/home.types";
import { useFecthHomePageData } from "../../hooks/useFecthHomePage";

/**
 * Props for the `EasyReorder` component.
 */
export interface EasyReorderProps {
  /** Used for MeetStanSection */
  homePageData: HomePageDTO;
  /** The active language code (e.g., "en", "de") from server-side. */
  language: string;
  /** Contact lens product data. */
  contacts: any[];
  /** All eye health product data. */
  allEyeHealth: any[];
  /** Frequently Asked Questions data. */
  faqData: FAQ_DATA[];
}

/**
 * The main layout component for the "Reorder Save Contact Lenses" page.
 * It includes the intro, steps to create a subscription, product listings,
 * an FAQ section, and a featured Meet Stan section.
 */
function EasyReorder({
  homePageData,
  language,
  contacts,
  allEyeHealth,
  faqData,
}: EasyReorderProps) {
  const pageData = useFecthHomePageData({
    incomingLanguage: language,
    homePageData,
  });

  return (
    <div style={{ backgroundColor: "#ffffff" }}>
      <IntroSection />
      <CreateNewSubsSection />
      <Product type="CL" productData={contacts} />
      <Product type="ALL_EYE_HEALTH" productData={allEyeHealth} />
      <FAQ faqData={faqData} />
      <div style={{ position: "relative" }}>
        <MeetStanSection pageData={pageData?.MeetStanSection ?? []} />
      </div>
    </div>
  );
}

export default EasyReorder;
