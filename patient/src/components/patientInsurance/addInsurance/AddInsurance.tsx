import { Box, Divider, Grid } from "@mui/material";
import style from "./AddInsurance.module.scss";
import dynamic from "next/dynamic";
import { FunctionComponent, useState } from "react";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import EnterInsurancePlanInformationForm from "./enterInsurancePlanInformation/EnterInsurancePlanInformationForm";
import {
  AddInsuranceProps,
  BenefitSheetDetailsData,
  InsuranceCarrierCredentialDTO,
} from "@/types/Patient.types";
import PaperCapture from "./paperCapture/PaperCapture";
import CheckElgibility from "./checkEligibility/CheckEligibility";
import CarrierLoginInformation from "./carrierLoginInformation/CarrierLoginInformation";
import { useAppSelector } from "@root/host/src/store/useStore";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const AddInsurance = (props: AddInsuranceProps) => {
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const [carrierLoginInfo, setCarrierLoginInfo] =
    useState<InsuranceCarrierCredentialDTO | null>(null);
  const [benefitSheetData, setBenefitSheetData] =
    useState<BenefitSheetDetailsData | null>(null);

  const handleBackIconClick = () => {
    props.setIsAddNewPlanSection && props.setIsAddNewPlanSection(false);
    props.rowDataEditForInsurance && props.setRowDataEditForInsurance(null);
    props.isCopyInsurance && props.setIsCopyInsurance(false);
  };
  return (
    <div className={style.addInsuranceContainer}>
      <Box className={style.headingWrapper}>
        <div onClick={handleBackIconClick} className={style.backIconStyle}>
          <IconSVG
            width="20"
            height="30"
            viewBox="0 0 30 30"
            fill="#7B7E7B"
            name="arrow_left_bold"
          />
        </div>
        <h1 className={`iris_table_heading ${style.headingText}`}>
          {props.rowDataEditForInsurance && !props.isCopyInsurance
            ? "Edit Insurance"
            : "Add Insurance"}
        </h1>
      </Box>
      <Box sx={{ flexGrow: 1 }}>
        <Grid container spacing={4} className={style.contentWrapper}>
          <Grid item xs={6} className={style.itemContent}>
            <Box className={`cardSection ${style.itemSectionStyle}`}>
              <h1 className={style.formHeading}>
                Enter Insurance Plan Information
              </h1>
              <Divider />
              <EnterInsurancePlanInformationForm
                setCarrierLoginInfo={setCarrierLoginInfo}
                patientId={props.patientId}
                rowDataEditForInsurance={props.rowDataEditForInsurance}
                setIsAddNewPlanSection={props.setIsAddNewPlanSection}
                setBenefitSheetData={setBenefitSheetData}
                isCopyInsurance={props.isCopyInsurance}
              />
            </Box>
          </Grid>
          <Grid item xs={6} className={style.itemContent}>
            <Box className={`cardSection ${style.itemSectionStyle}`}>
              <CheckElgibility
                carrierLoginInfo={carrierLoginInfo}
                benefitSheetData={benefitSheetData}
              />
            </Box>
            <Box className={`cardSection ${style.itemSectionStyle}`}>
              <CarrierLoginInformation carrierLoginInfo={carrierLoginInfo} />
            </Box>
            {!isCDC && (
              <Box className={`cardSection ${style.itemSectionStyle}`}>
                <PaperCapture
                  patientId={props.patientId}
                  insuranceFlow={true}
                />
              </Box>
            )}
          </Grid>
        </Grid>
      </Box>
    </div>
  );
};

export default AddInsurance;
