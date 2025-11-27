import style from "./MyAccountLoyaltyClub.module.scss";
import MyAccountContactsClub from "./contactsClub/ContactsClub";
import MyAccountFrameClub from "./frameClub/FrameClub";
import MyAccountReferAFriend from "./referAFriend/ReferAFriend";
import MyAccountEyeWearProtectionPlan from "./eyeWearProtectionPlan/EyeWearProtectionPlan";
import { useEffect, useState } from "react";
import {
  getMyAccountEyeWearProtectionPlan,
  getMyAccountLoyaltyClubDetails,
} from "@/service/myAccountProfile.service";
import { useMyAccount } from "@/contexts/MyAccount/MyAccountContext";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  EyeWearProtectionPlanHistoryDTO,
  LoyaltyClubDetailsDTO,
} from "@/types/MyAccount.types";
import axios from "axios";
const MyAccountLoyaltyClub = () => {
  const userData = useMyAccount();
  const { showSnackBar } = useSnackBar();
  const [patientId, setPatientId] = useState("");
  const [loyaltyDetails, setLoyaltyDetails] =
    useState<LoyaltyClubDetailsDTO | null>(null);
  const [EyewearProtectionPlanDetails, setEyewearProtectionPlanDetails] =
    useState<EyeWearProtectionPlanHistoryDTO[]>([]);

  const getData = async (patientId: string) => {
    axios
      .all([
        getMyAccountLoyaltyClubDetails(patientId),
        getMyAccountEyeWearProtectionPlan(patientId),
      ])
      .then((res) => {
        const [loyaltyClubDetails, eyeWearProtectionPlanDetails] = res;
        setLoyaltyDetails(loyaltyClubDetails.data?.Result);
        setEyewearProtectionPlanDetails(
          eyeWearProtectionPlanDetails.data?.Result?.Results
        );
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

  useEffect(() => {
    if (patientId) {
      getData(patientId);
    }
  }, [patientId]);
  useEffect(() => {
    if (userData && userData?.patientId) {
      setPatientId(userData?.patientId);
    }
  }, [userData]);
  return (
    <div className={`cardSection ${style.loyaltyClubWrapper}`}>
      <h2 className="iris_table_heading">Loyalty Club</h2>
      <div className={style.innerWrapper}>
        <MyAccountFrameClub
          frameclubdetails={
            loyaltyDetails?.FrameClubDetails
              ? loyaltyDetails?.FrameClubDetails
              : null
          }
          patientId={patientId}
        />
        <MyAccountContactsClub
          contactsClubDetails={
            loyaltyDetails?.ContactsClubDetails
              ? loyaltyDetails?.ContactsClubDetails
              : null
          }
          patientId={patientId}
        />
        <MyAccountReferAFriend
          referAFriendDetails={
            loyaltyDetails?.ReferAFriendDetails &&
            loyaltyDetails?.ReferAFriendDetails.length > 0
              ? loyaltyDetails?.ReferAFriendDetails
              : null
          }
        />
        <MyAccountEyeWearProtectionPlan
          eyeWearProtectionPlanDetails={EyewearProtectionPlanDetails}
          patientId={patientId}
        />
      </div>
    </div>
  );
};

export default MyAccountLoyaltyClub;
