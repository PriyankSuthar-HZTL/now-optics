import {
  PatientDataTabPanelDTO,
  RefundOverviewSectionProps,
} from "@/types/Patient.types";
import style from "./RefundCard.module.scss";
import { useRouter } from "next/router";

const RefundCard = (props: RefundOverviewSectionProps) => {
  const { patientOverviewData, canGetProductOrder } = props;

  const router = useRouter();

  const handleViewOrdersClick = () => {
    if (patientOverviewData) {
      const tabPanelData: PatientDataTabPanelDTO = {
        id: patientOverviewData?.PatientId.toString() as string,
        FirstName: patientOverviewData?.FirstName as string,
        LastName: patientOverviewData?.LastName as string,
        Dob: patientOverviewData?.Dob as string,
        Email: patientOverviewData?.Email as string,
        IsdCode: patientOverviewData?.PrimaryPhoneNo?.IsdCode as string,
        PhoneNumber: patientOverviewData?.PrimaryPhoneNo?.PhoneNumber as string,
      };

      router.push(
        {
          pathname: `/patient/${patientOverviewData?.PatientId}`,
          query: { ...tabPanelData, tabPanelSelectedIndex: 5 },
        },
        `/patient/${patientOverviewData?.PatientId}`
      );
    }
  };
  return (
    <div className={`roundedCardWithBorder ${style.refundCardContainer}`}>
      <div className={style.headingSection}>
        <span className={style.headingText}>Refund/Remake</span>
        {/* TODO: Will do after order permission completed */}
        {/* {canGetProductOrder && (
          <span
            className={style.viewOrdersText}
            onClick={handleViewOrdersClick}
          >
            View Orders
          </span>
        )} */}
        <span
            className={style.viewOrdersText}
            onClick={handleViewOrdersClick}
          >
            View Orders
          </span>
      </div>
      <div className={style.refundSection}>
        <span className={style.refundText}>Refund</span>
        <div className={style.contentWrapper}>
          <span className={style.refundContent}>
            {patientOverviewData?.Refund} refunds
          </span>
          <span className={style.refundContent}>
            Total amount: ${patientOverviewData?.RefundTotalAmount}
          </span>
        </div>
      </div>
      <div>
        <span className={style.refundText}>Remake</span>
        <div>
          <span className={style.refundContent}>
            {patientOverviewData?.Remake} remakes in the past
          </span>
        </div>
      </div>
    </div>
  );
};

export default RefundCard;
