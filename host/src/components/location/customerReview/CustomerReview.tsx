import { StoreContentDTO } from "@/types/store.type";
import style from "./CustomerReview.module.scss";
import CustomerReviewSlider from "./CustomerReviewSlider";
const CustomerReview = (props: { storeDetails: StoreContentDTO | null }) => {
  const { storeDetails } = props;
  return (
    <div className={style.customerReviewWrapper}>
      {storeDetails?.ReviewSection && (
        <div
          className={style.reviewHeading}
          dangerouslySetInnerHTML={{
            __html: `${storeDetails?.ReviewSection.Heading}`,
          }}
        ></div>
      )}{" "}
      <CustomerReviewSlider storeDetails={storeDetails} />
    </div>
  );
};

export default CustomerReview;
