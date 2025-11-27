import dynamic from "next/dynamic";
import style from "./AddRelationSuccessModal.module.scss";
import { FunctionComponent } from "react";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  AlertColor,
  Divider,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import {
  AddRelationSuccessModalProps,
  unlinkPatientRelationshipPayloadType,
} from "@/types/Patient.types";
import React from "react";
import MobileOtp from "@/components/common/otpModal/MobileOtpModal";
import { MobileOtpPropsType } from "@/types/common.types";
import { patientRelationshipSendOtp } from "@/service/relationships.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const AddRelationSuccessModal = (props: AddRelationSuccessModalProps) => {
  const [consentValue, setConsentValue] = React.useState("yes");
  const { showSnackBar } = useSnackBar();
  const handleClose = () => props.setAddRelationSuccessModal(false);
  const [otpModal, setOtpModal] = React.useState(false);

  const mobileOtpProps: MobileOtpPropsType = {
    mobileOtpModal: otpModal,
    setMobileOtpModal: setOtpModal,
    patientData: props.patientData,
    relatedPatientDataBySearch: props.relatedPatientDataBySearch,
    otpSendForAddRelation: true,
    setPatientId: props.setPatientId,
    setAddNewRelationModal: props.setAddNewRelationModal,
    setAddRelationSuccessModal: props.setAddRelationSuccessModal,
    setIsAddEditRelationship: props.setIsAddEditRelationship,
    isAddEditRelationship: props.isAddEditRelationship,
    mobileNumber: props.relatedPatientDataBySearch?.PrimaryPhoneNo
      ?.PhoneNumber as string,
    isdCode: props.relatedPatientDataBySearch?.PrimaryPhoneNo
      ?.IsdCode as string,
  };

  const patientRelationshipSendOtpForConsent = async () => {
    const payload: unlinkPatientRelationshipPayloadType = {
      patientId: props?.relatedPatientDataBySearch?.Id as number,
      phone: {
        phoneNumber: props?.relatedPatientDataBySearch?.PrimaryPhoneNo
          ?.PhoneNumber as string,
        isdCode: props?.relatedPatientDataBySearch?.PrimaryPhoneNo
          ?.IsdCode as string,
      },
    };
    await patientRelationshipSendOtp(payload)
      .then((res) => {
        setOtpModal(true);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  const handleSubmit = () => {
    if (consentValue === "yes") {
      patientRelationshipSendOtpForConsent();
    } else {
      props.setAddRelationSuccessModal(false);
      props.setAddNewRelationModal(false);
      props.setPatientId && props.setPatientId(props.patientData?.id);
      props.setConsentNotChange &&
        props.setConsentNotChange(!props.consentNotChange);
      showSnackBar(
        props.successMessage as string,
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setConsentValue((event.target as HTMLInputElement).value);
  };

  return (
    <div className={style.modalContainer}>
      <div className={style.headingwrapper}>
        <h1 className={style.headingText}>Relationship Added</h1>
        <div className={style.closeIconWrapper} onClick={handleClose}>
          <IconSVG
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="#4d4d4d"
            name="modal_cross"
          />
        </div>
      </div>
      <Divider className={style.lineColor} />
      <div className={style.modalContent}>
        <h1 className={style.contentHeading}>
          Do you want to give my account access to{" "}
          {props?.patientData?.FirstName} ?
        </h1>
        <FormControl>
          <RadioGroup
            row
            aria-labelledby="demo-row-radio-buttons-group-label"
            name="consent"
            onChange={handleChange}
            value={consentValue}
          >
            <FormControlLabel value="yes" control={<Radio />} label="Yes" />
            <FormControlLabel value="no" control={<Radio />} label="No" />
          </RadioGroup>
        </FormControl>
        <div className={style.actionContent}>
          <button className={style.tertiaryButtonStyle} onClick={handleSubmit}>
            Submit
          </button>
        </div>
      </div>
      {otpModal && <MobileOtp props={mobileOtpProps} />}
    </div>
  );
};

export default AddRelationSuccessModal;
