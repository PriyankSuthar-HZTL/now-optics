import InformationSection from "./informationSection/informationSection";
import LifeStyleSection from "./lifeStyleSection/lifeStyleSection";
import TrendSection from "./trendSection/trendSection";
import ShopByShapeSection from "./shopByShapeSection/shopByShapeSection";
import DonationSection from "./donationSection/donationSection";
import MilitaryDiscountSection from "./militaryDiscountSection/militaryDiscountSection";
import InsuranceSection from "./insuranceSection/insuranceSection";
import MeetStanSection from "./meetStanSection/meetStanSection";
import CarouselSection from "./carouselSection/carouselSection";
import CategorySection from "./categorySection/categorySection";
import ProductSection from "./productSection/productSection";
import {
  useFecthHomePageData,
  UseHomePageDataProps,
} from "../../hooks/useFecthHomePage";

export default function HomePage({
  homePageData,
  incomingLanguage,
}: UseHomePageDataProps) {
  const pageData = useFecthHomePageData({ homePageData, incomingLanguage });

  return (
    <>
      {pageData && (
        <div style={{ background: "white" }}>
          <div>
            <CarouselSection pageData={pageData?.CarouselSection} />
          </div>
          <div>
            <ProductSection />
          </div>
          <div>
            <CategorySection pageData={pageData?.CategorySection} />
          </div>
          <div>
            <InformationSection pageData={pageData?.InformationSection} />
          </div>
          <div>
            <LifeStyleSection pageData={pageData?.LifeStyleSection ?? []} />
          </div>
          <div>
            <TrendSection pageData={pageData?.TrendSection} />
          </div>
          <div>
            <ShopByShapeSection pageData={pageData?.ShopByShapeSection} />
          </div>
          <div>
            <InformationSection pageData={pageData?.SecondInformationSection} />
          </div>
          <div>
            <DonationSection pageData={pageData?.DonationSection} />
          </div>
          <div>
            <MilitaryDiscountSection
              pageData={pageData?.MilitaryDiscountSection}
            />
          </div>
          <div style={{ position: "relative" }}>
            <div>
              <InsuranceSection pageData={pageData?.InsuranceSection} />
            </div>
            <div>
              <MeetStanSection pageData={pageData?.MeetStanSection ?? []} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
