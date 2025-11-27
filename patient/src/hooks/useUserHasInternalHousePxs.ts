import React, { useMemo } from "react";
import { MyAccountContextDTO, MyAccountPrescriptionType, Order } from "@/types/MyAccount.types";
import { ORDER } from "@/constants/account.constants";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { getMyAccountPrescriptions } from "@/service/myAccountProfile.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { AlertColor } from "@mui/material/Alert";
import { useMyAccount } from "@/contexts/MyAccount/MyAccountContext";

export const useUserHasInternalHousePxs = () => {

  const userData: MyAccountContextDTO | undefined = useMyAccount();
  const [prescriptionData, setPrescriptionData] = React.useState<MyAccountPrescriptionType[]>([]);
  const { showSnackBar } = useSnackBar();

  React.useEffect(() => {
    if (userData?.patientId) {
      getPrescriptionsData(userData?.patientId)
    }
  }, [userData]);

  const userHasInHousePrescription = useMemo(() => {
    let hasExternalP = false

    for (let i = 0; i < prescriptionData.length; i++) {
      let p = prescriptionData[i];
      if (p.SourceType === "EHR") {
        hasExternalP = true;
        setPrescriptionData([]);
        break;
      }
    }
    return hasExternalP

  }, [userData])

  const getPrescriptionsData = async (patientId: string) => {
    const params = tableQueryParams(0, 30, ORDER.ASC as Order, "Id");
    getMyAccountPrescriptions(patientId, params, "")
      .then((res) => {
        const data = res?.data?.Result;
        setPrescriptionData(data?.Results);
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

  return userHasInHousePrescription;

}
