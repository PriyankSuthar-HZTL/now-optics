import { Box } from "@mui/material";
import style from "./CheckEligibility.module.scss";
import { CheckEligibilityProps } from "@/types/Patient.types";
import React, { FunctionComponent } from "react";
import dynamic from "next/dynamic";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { BenefitSheetDetailsDTO } from "@root/managed-care/src/types/benefitSheet.types";

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const BenefitSheetDetails = dynamic(
  () => import("managedCare/BenefitSheetDetails"),
  {
    ssr: false,
  }
) as FunctionComponent<BenefitSheetDetailsDTO>;

const CheckElgibility = (props: CheckEligibilityProps) => {
  const { carrierLoginInfo, benefitSheetData } = props;
  const [benefitSheetModal, setBenefitSheetModal] = React.useState(false);

  const handleCheckEligibiltyClick = () => {
    const url = carrierLoginInfo?.Website;
    if (url) {
      window.open(url, "_blank");
    }
  };

  const handleBenefitSheetClick = () => {
    setBenefitSheetModal(true);
  };
  return (
    <div className={style.checkEligibilityContainer}>
      <h2 className={style.formHeading}>Access Eligibility</h2>
      <Box className={style.buttonContainer}>
        <button
          className={
            carrierLoginInfo?.Website ? style.btnStyle : style.disabledBtnStyle
          }
          disabled={!carrierLoginInfo?.Website}
          onClick={handleCheckEligibiltyClick}
        >
          CHECK ELIGIBILITY
        </button>
        {benefitSheetData && (
          <button className={style.btnStyle} onClick={handleBenefitSheetClick}>
            BENEFIT SHEET
          </button>
        )}
      </Box>
      {benefitSheetModal && (
        <PrimaryModal
          cstmStyle={"managedCareBenefitSheetDetailsViewModal"}
          modalOpen={benefitSheetModal}
          setModalOpen={setBenefitSheetModal}
          modalInner={
            <BenefitSheetDetails
              setModalOpen={setBenefitSheetModal}
              benefitSheetDetails={benefitSheetData}
            />
          }
        />
      )}
    </div>
  );
};

export default CheckElgibility;
