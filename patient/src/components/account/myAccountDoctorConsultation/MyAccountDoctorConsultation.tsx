import { AlertColor, Box, SelectChangeEvent } from "@mui/material";
import style from "./MyAccountDoctorConsultation.module.scss";
import SelectInput from "@/components/common/selectinput";
import {
  convertJsonPayloadToBase64,
  decodeBase64Payload,
} from "@root/host/src/utils/rxRenewal";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { getMrsToken } from "@root/host/src/service/rxRenewal.service";
import {
  IDoctorConsultationSchedule,
  checkOnGoingCallStatus,
  getDrConsultationTimingConfig,
  verifyDoctorConsultationClosedHours,
  verifyDoctorConsultationHours,
} from "@root/host/src/service/drConsultation.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import React, { FC } from "react";
import { getMyAccountProfileData } from "@/service/myAccountProfile.service";
import { getAddressByZipCode } from "@/service/demographics.service";
import dynamic from "next/dynamic";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import MyAccountAgentCallModal from "./MyAccountAgentCallModal";
import { useRouter } from "next/router";
import MyAccountDoctorsBusyModal from "./MyAccountDoctorsBusyModal";
import i18n from "@root/host/src/language/i18n";
import Image from "next/image";
import { ImageUrlConstants } from "@root/host/src/constants/image.url.constants";
import { MyAccountDTO } from "@/types/MyAccount.types";
import MyAccountDoctorOngoingCallModal from "./MyAccountDoctorOngoingCallModal";

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

export const MyAccountDoctorConsultation: FC<Pick<MyAccountDTO, "env">> = ({
  env,
}) => {
  const imageUrls = ImageUrlConstants.DOCTOR_CONSULTATION;
  const { showSnackBar } = useSnackBar();
  const [selectedValue, setSelectedValue] = React.useState("");
  const [stateCode, setStateCode] = React.useState();
  const [showDropDown, setShowDropDown] = React.useState(false);
  const [isClosed, setIsClosed] = React.useState(false);
  const [timingConfig, setTimingConfig] =
    React.useState<IDoctorConsultationSchedule>();
  const [isSpanish, setIsSpanish] = React.useState(false);
  const [showModal, setShowModal] = React.useState(false);
  const [showOnGoingCallModal, setShowOnGoingCallModal] = React.useState(false);
  const [showBusyModal, setShowBusyModal] = React.useState(false);

  const router = useRouter();
  const { query } = router;

  React.useEffect(() => {
    setIsSpanish(localStorage.getItem("language") == "de" ? true : false);
  }, [localStorage.getItem("language")]);

  React.useEffect(() => {
    getUserProfile();
    getTimeConfigFromMasterSetup();
  }, []);

  React.useEffect(() => {
    if (query.path === "incomplete") {
      setShowBusyModal(true);
    }
  }, [query]);

  const getTimeConfigFromMasterSetup = () => {
    getDrConsultationTimingConfig()
      .then((response) => {
        const result = response.data.Result;
        const timingConfig = JSON.parse(result);
        setTimingConfig(timingConfig);
        const available = verifyDoctorConsultationHours(timingConfig);
        const closed = verifyDoctorConsultationClosedHours(timingConfig);
        setShowDropDown(available);
        setIsClosed(closed);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getUserProfile = () => {
    const user = JSON.parse(localStorage.getItem("user") as string);
    getMyAccountProfileData(user.PatientId)
      .then((response) => {
        getaddress(response.data.Result.ZipCode);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getaddress = (zipcode: string) => {
    getAddressByZipCode(zipcode)
      .then((response) => {
        setStateCode(response.data.Result.StateCode);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getOnGoingCallStatus = (e: SelectChangeEvent<string | number>) => {
    const user = JSON.parse(localStorage.getItem("user") as string);
    if (user.PatientId && stateCode) {
      checkOnGoingCallStatus(user.PatientId, stateCode)
        .then((res: any) => {
          if (res.data.Result.msg == false) {
            redirectToMrs(e);
          } else {
            setShowOnGoingCallModal(true);
          }
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });

    }
  }

  const redirectToMrs = (e: SelectChangeEvent<string | number>) => {
    let eventId: number | undefined;
    getMrsToken(eventId as number)
      .then((res) => {
        const token = decodeBase64Payload(res?.data?.Result)?.string;
        const user = JSON.parse(localStorage.getItem("user") as string);
        const payloadForRedirect: any = {
          token: token as string,
          patid: user.PatientId,
          rxtype: 16,
          state: stateCode,
          topic: e.target.value,
        };
        const base64 = convertJsonPayloadToBase64(payloadForRedirect);
        const w: any = window.open(
          `${env?.NEXT_PUBLIC_MRS_REDIRECT_BASE_URL}/consultation/index.php?p=${base64}`,
          "_blank"
        );
        w.opener = null;
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  }

  const handleInputType = (e: SelectChangeEvent<string | number>) => {
    setSelectedValue(e.target.value as string);
    if (
      e.target.value ==
      i18n.t("DOCTOR_CONSULTATION.ASK_AN_EYE_DOCTOR.EYE_HEALTH") ||
      e.target.value ==
      i18n.t("DOCTOR_CONSULTATION.ASK_AN_EYE_DOCTOR.MY_PRESCRIPTIONS") ||
      e.target.value ==
      i18n.t(
        "DOCTOR_CONSULTATION.ASK_AN_EYE_DOCTOR.MY_EYEGLASSES_OR_CONTACTS"
      )
    ) {
      getOnGoingCallStatus(e);
    } else if (
      e.target.value == i18n.t("DOCTOR_CONSULTATION.ASK_AN_EYE_DOCTOR.OTHER")
    ) {
      setShowModal(true);
    }
  };

  const getDrConsultationNotAvailableText = () => {
    if (isClosed) {
      return isSpanish
        ? timingConfig?.closedMessageEs
        : timingConfig?.closedMessage;
    } else {
      return isSpanish ? timingConfig?.messageEs : timingConfig?.message;
    }
  };

  return (
    <Box
      className={`cardSection ${style.doctorConsultationWrapper}`}
      data-testid="doctor-consultation"
    >
      {showDropDown && (
        <>
          <div className={style.logo}>
            <Image
              src={imageUrls.PEG_ICON}
              alt="Physicians Eye Care Group ICON"
              width={250}
              height={200}
              style={{ height: "auto", objectFit:"contain" }}
            />
          </div>
          <div className={style.mainContainer}>
            <div className={style.leftImage}>
              <Image
                src={imageUrls.DOCTOR_B_IMAGE}
                alt="Doctor B picture"
                width={250}
                height={0}
                layout="responsive"
                style={{ height: "auto" }}
              />
              <span>C. Brad Brocwell, O.D</span>
            </div>
            <div className={style.rightContainer}>
              <h2 className="iris_table_heading">
                {i18n.t("DOCTOR_CONSULTATION.ASK_AN_EYE_DOCTOR.TITLE")}
              </h2>
              <div className={style.desktopContent}>
                <div className={style.doctorConsultationContainer}>
                  <p>
                    {i18n.t("DOCTOR_CONSULTATION.ASK_AN_EYE_DOCTOR.SUBTITLE")}
                  </p>
                  <div className={style.doctorConsultationRightSection}>
                    <p>
                      {i18n.t(
                        "DOCTOR_CONSULTATION.ASK_AN_EYE_DOCTOR.SELECT_LABEL"
                      )}
                    </p>
                    <SelectInput
                      className={style.selectInput}
                      value={selectedValue}
                      onChange={handleInputType}
                      options={[
                        {
                          label: i18n.t(
                            "DOCTOR_CONSULTATION.ASK_AN_EYE_DOCTOR.EYE_HEALTH"
                          ),
                          value: i18n.t(
                            "DOCTOR_CONSULTATION.ASK_AN_EYE_DOCTOR.EYE_HEALTH"
                          ),
                        },
                        {
                          label: i18n.t(
                            "DOCTOR_CONSULTATION.ASK_AN_EYE_DOCTOR.MY_PRESCRIPTIONS"
                          ),
                          value: i18n.t(
                            "DOCTOR_CONSULTATION.ASK_AN_EYE_DOCTOR.MY_PRESCRIPTIONS"
                          ),
                        },
                        {
                          label: i18n.t(
                            "DOCTOR_CONSULTATION.ASK_AN_EYE_DOCTOR.MY_EYEGLASSES_OR_CONTACTS"
                          ),
                          value: i18n.t(
                            "DOCTOR_CONSULTATION.ASK_AN_EYE_DOCTOR.MY_EYEGLASSES_OR_CONTACTS"
                          ),
                        },
                        {
                          label: i18n.t(
                            "DOCTOR_CONSULTATION.ASK_AN_EYE_DOCTOR.OTHER"
                          ),
                          value: i18n.t(
                            "DOCTOR_CONSULTATION.ASK_AN_EYE_DOCTOR.OTHER"
                          ),
                        },
                      ]}
                      placeholder={i18n.t(
                        "DOCTOR_CONSULTATION.ASK_AN_EYE_DOCTOR.SELECT_A_OPTION"
                      )}
                    />
                  </div>
                </div>
              </div>

              <div className={style.mobileContent}>
                <div className={style.doctorConsultationContainer}>
                  <div className={style.boldText}>
                    {i18n.t(
                      "DOCTOR_CONSULTATION.ASK_AN_EYE_DOCTOR.ONLY_ON_DESKTOP"
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
      {!showDropDown && (
        <div className={style.doctorConsultationContainer}>
          <h2 className="iris_table_heading">
            {i18n.t("DOCTOR_CONSULTATION.ASK_AN_EYE_DOCTOR.TITLE")}
          </h2>
          <div className={style.centerText}>
            <div className={style.leftImage}>
              <Image
                src={imageUrls.DOCTOR_B_IMAGE}
                alt="Doctor B picture"
                width={250}
                height={235}
                style={{ height: "auto" }}
              />
              <span>C. Brad Brocwell, O.D</span>
            </div>
            <p dangerouslySetInnerHTML={{__html: getDrConsultationNotAvailableText() as string}}></p>
          </div>
        </div>
      )}

      <PrimaryModal
        modalOpen={showModal}
        setModalOpen={setShowModal}
        modalInner={<MyAccountAgentCallModal setModalOpen={setShowModal} />}
        cstmStyle={"myAccountAgentCallModal"}
      />
      <PrimaryModal
        modalOpen={showBusyModal}
        setModalOpen={setShowBusyModal}
        modalInner={
          <MyAccountDoctorsBusyModal setModalOpen={setShowBusyModal} />
        }
        cstmStyle={"myAccountAgentCallModal"}
      />
      <PrimaryModal
        modalOpen={showOnGoingCallModal}
        setModalOpen={setShowOnGoingCallModal}
        modalInner={<MyAccountDoctorOngoingCallModal setModalOpen={setShowOnGoingCallModal} />}
        cstmStyle={"myAccountAgentCallModal"}
      />
    </Box>
  );
};
