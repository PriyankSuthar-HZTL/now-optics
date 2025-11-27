import React from "react";
import dynamic from "next/dynamic";
import style from "./ApplyInsurance.module.scss";
import { AlertColor, Button, Typography } from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import InputField from "../../common/input/Input";
import DatePickerComponent from "@/components/common/date/DatePicker";
import { ApplyInsuranceProps, FormDTO } from "@/types/insurance.types";
import {
  getApplyInsuranceLabel,
  getApplyInsurancePayload,
  getApplyInsuranceValue,
  getErrorMessage,
  getOnlyDateData,
  isDisabledApplyInsurance,
} from "@/utils/common.utils";
import dayjs from "dayjs";
import { errorMessage } from "@/constants/insurance.constants";
import { updateCopay } from "@/service/insurance.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

function ApplyInsurance(props: ApplyInsuranceProps) {
  const {
    IsReferringPhysicianNameMandatory,
    IsReferringPhysicianNpiMandatory,
    IsAdvancedBeneficiaryNoticeMandatory,
    IsSurgeryDateMandatory,
    handleClose,
    insuranceDataGrid,
    selectedOrderCartId,
    insuranceData,
    fetchInsuranceDataGrid,
    setRefetchCartDetails,
  } = props;
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const applyInsuranceData = getApplyInsuranceValue(
    insuranceDataGrid,
    selectedOrderCartId
  );
  const { physicianName = "", physicianNpi = "" } = applyInsuranceData || {};
  const [formData, setFormData] = React.useState<FormDTO>({
    physicianName: {
      value: physicianName,
      isReqiured: IsReferringPhysicianNameMandatory,
      errorMsg: "",
    },
    physicianNpi: {
      value: physicianNpi,
      isReqiured: IsReferringPhysicianNpiMandatory,
      errorMsg: "",
    },
    leftEyeSurgeryDate: {
      value: applyInsuranceData
        ? dayjs(applyInsuranceData.LeftEyeSurgeryDate)
        : null,
      isReqiured: IsSurgeryDateMandatory,
      errorMsg: "",
    },
    rightEyeSurgeryDate: {
      value: applyInsuranceData
        ? dayjs(applyInsuranceData.RightEyeSurgeryDate)
        : null,
      isReqiured: IsSurgeryDateMandatory,
      errorMsg: "",
    },
  });
  const { showSnackBar } = useSnackBar();

  const handleChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    const updatedFormData = { ...formData };
    updatedFormData[id].value = value;
    updatedFormData[id].errorMsg = "";
    if (value === "") {
      let error = "";
      if (id === "physicianName") {
        error = errorMessage.REFERRING_PHYSICIAN_NAME;
      } else if (id === "physicianNpi") {
        error = errorMessage.REFERRING_PHYSICIAN_NPI;
      }
      updatedFormData[id].errorMsg = error;
    }
    setFormData(updatedFormData);
  };

  const handleLeftEyeDateChange = (value: dayjs.Dayjs | null) => {
    const updatedFormData = { ...formData };
    updatedFormData.leftEyeSurgeryDate.value = value;
    updatedFormData.leftEyeSurgeryDate.errorMsg = "";
    if (value === null) {
      updatedFormData.leftEyeSurgeryDate.errorMsg =
        errorMessage.LEFT_EYE_SURGERY;
    }
    setFormData(updatedFormData);
  };

  const handleRightEyeDateChange = (value: dayjs.Dayjs | null) => {
    const updatedFormData = { ...formData };
    updatedFormData.rightEyeSurgeryDate.value = value;
    updatedFormData.rightEyeSurgeryDate.errorMsg = "";
    if (value === null) {
      updatedFormData.rightEyeSurgeryDate.errorMsg =
        errorMessage.RIGHT_EYE_SURGERY;
    }
    setFormData(updatedFormData);
  };

  const handleApplyInsurance = async () => {
    let hasError = false;
    if (
      formData.physicianName.value === "" &&
      IsReferringPhysicianNameMandatory
    ) {
      const updatedFormData = { ...formData };
      updatedFormData.physicianName.errorMsg =
        errorMessage.REFERRING_PHYSICIAN_NAME;
      setFormData(updatedFormData);
      hasError = true;
    }
    if (
      formData.physicianNpi.value === "" &&
      IsReferringPhysicianNpiMandatory
    ) {
      const updatedFormData = { ...formData };
      updatedFormData.physicianNpi.errorMsg =
        errorMessage.REFERRING_PHYSICIAN_NPI;
      setFormData(updatedFormData);
      hasError = true;
    }
    if (formData.leftEyeSurgeryDate.value === null && IsSurgeryDateMandatory) {
      const updatedFormData = { ...formData };
      updatedFormData.leftEyeSurgeryDate.errorMsg =
        errorMessage.LEFT_EYE_SURGERY;
      setFormData(updatedFormData);
      hasError = true;
    }
    if (formData.rightEyeSurgeryDate.value === null && IsSurgeryDateMandatory) {
      const updatedFormData = { ...formData };
      updatedFormData.rightEyeSurgeryDate.errorMsg =
        errorMessage.RIGHT_EYE_SURGERY;
      setFormData(updatedFormData);
      hasError = true;
    }
    if (hasError) {
      return;
    }
    const currentInsuranceData = insuranceDataGrid.find(
      (obj) => obj.OrderCartId === selectedOrderCartId
    );
    const payload = getApplyInsurancePayload(
      currentInsuranceData,
      formData,
      insuranceData
    );
    const token = await fetchRecaptchaToken("Update_Copay");
    updateCopay(payload, token)
      .then((res) => {
        handleClose();
        showSnackBar("Insurance Applied Successfully", "success");
        fetchInsuranceDataGrid();
        setRefetchCartDetails(true);
      })
      .catch((error) => {
        const message = getErrorMessage(error);
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const getOrderCartNumber = () => {
    let orderCartNumber = "";
    if (insuranceDataGrid.length) {
      const currentInsuranceData = insuranceDataGrid.find(
        (obj) => obj.OrderCartId === selectedOrderCartId
      );
      orderCartNumber = currentInsuranceData?.OrderCartNo || "";
    }
    return orderCartNumber;
  };

  return (
    <>
      <div className={style.applyInsuranceContainer}>
        <div className={style.borderBtm}>
          <Typography className={style.modalHeading}>
            Save Details to Continue
          </Typography>
          <Button onClick={handleClose} className={style.crossIconBtn}>
            <IconSVG
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="var(--black)"
              name="modal_cross"
            />
          </Button>
        </div>
        <div>
          <div className={style.inputGrid}>
            <Typography className={style.sectionOne}>
              Select Order Group
            </Typography>
            <Typography className={style.sectionTwo}>
              {getOrderCartNumber()}
            </Typography>
          </div>
          <div className={style.inputGrid}>
            <Typography className={style.sectionOne}>Selected Plan</Typography>
            <Typography className={style.sectionTwo}>
              {insuranceData?.Description}
            </Typography>
          </div>
          {IsReferringPhysicianNameMandatory && (
            <div className={style.inputGrid}>
              <Typography className={`${style.sectionOne} ${style.mt20}`}>
                {getApplyInsuranceLabel(
                  "Referring Physician Name",
                  IsReferringPhysicianNameMandatory
                )}
              </Typography>
              <div className={style.sectionTwo}>
                <InputField
                  id="physicianName"
                  type="text"
                  errorMsg={formData.physicianName.errorMsg}
                  value={
                    typeof formData.physicianName.value === "string"
                      ? formData.physicianName.value
                      : ""
                  }
                  isRequired={false}
                  isDisabled={!IsReferringPhysicianNameMandatory}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    handleChangeInput(e);
                  }}
                  placeholder="Enter Physician Name"
                  width="300px"
                />
              </div>
            </div>
          )}
          {IsReferringPhysicianNpiMandatory && (
            <div className={style.inputGrid}>
              <Typography className={`${style.sectionOne} ${style.mt20}`}>
                {getApplyInsuranceLabel(
                  "Referring Physician NPI",
                  IsReferringPhysicianNpiMandatory
                )}
              </Typography>
              <div className={style.sectionTwo}>
                <InputField
                  id="physicianNpi"
                  type="text"
                  errorMsg={formData.physicianNpi.errorMsg}
                  isRequired={false}
                  isDisabled={!IsReferringPhysicianNpiMandatory}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    handleChangeInput(e);
                  }}
                  placeholder="Enter Physician NPI"
                  width="300px"
                  value={
                    typeof formData.physicianNpi.value === "string"
                      ? formData.physicianNpi.value
                      : ""
                  }
                />
              </div>
            </div>
          )}
          {IsSurgeryDateMandatory && (
            <div className={style.inputGrid}>
              <Typography className={style.sectionOne}>
                {getApplyInsuranceLabel(
                  "Right Eye Surgery Date",
                  IsSurgeryDateMandatory
                )}
              </Typography>
              <div className={`${style.sectionTwo} ${style.dateContainer}`}>
                <DatePickerComponent
                  disabled={!IsSurgeryDateMandatory}
                  error={Boolean(formData.rightEyeSurgeryDate.errorMsg)}
                  value={getOnlyDateData(formData.rightEyeSurgeryDate.value)}
                  onChange={handleRightEyeDateChange}
                  helperText={formData.rightEyeSurgeryDate.errorMsg}
                />
              </div>
            </div>
          )}
          {IsSurgeryDateMandatory && (
            <div className={style.inputGrid}>
              <Typography className={style.sectionOne}>
                {getApplyInsuranceLabel(
                  "Left Eye Surgery Date",
                  IsSurgeryDateMandatory
                )}
              </Typography>
              <div className={`${style.sectionTwo} ${style.dateContainer}`}>
                <DatePickerComponent
                  disabled={!IsSurgeryDateMandatory}
                  error={Boolean(formData.leftEyeSurgeryDate.errorMsg)}
                  value={getOnlyDateData(formData.leftEyeSurgeryDate.value)}
                  onChange={handleLeftEyeDateChange}
                  helperText={formData.leftEyeSurgeryDate.errorMsg}
                />
              </div>
            </div>
          )}
          <div>
            <Button
              onClick={handleApplyInsurance}
              className={style.applyInsuranceBtn}
              disabled={isDisabledApplyInsurance(
                insuranceDataGrid,
                selectedOrderCartId
              )}
            >
              Save & Apply Insurance
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

export default ApplyInsurance;
