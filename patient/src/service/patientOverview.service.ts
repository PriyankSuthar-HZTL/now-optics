import axios from "axios";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { PatientUrlConstants } from "@/constants/patient.url.constants";

export const getLoyaltyClubs = (storeId: string, params: any) => {
  return axios.get(
    PatientUrlConstants.GET_LOYALTY_CLUBS.replace("{0}", storeId),
    {
      params: { grid: true, ...params },
      headers: {
        ...HeaderConfig().headers,
      },
    }
  );
};

export const getLoyaltyClubOrder = (patientId: string, params: any) => {
  return axios.get(
    PatientUrlConstants.GET_LOYALTY_CLUB_ORDER.replace("{0}", patientId),
    {
      params: params,
      headers: {
        ...HeaderConfig().headers,
      },
    }
  );
};

export const getLoyaltyClubOrderGroup = (patientId: string, params: any) => {
  return axios.get(
    PatientUrlConstants.GET_LOYALTY_CLUB_ORDER_GROUP.replace("{0}", patientId),

    {
      params: params,
      headers: {
        ...HeaderConfig().headers,
      },
    }
  );
};

export const getLoyaltyContactClub = (patientId: string, params: any) => {
  return axios.get(
    PatientUrlConstants.GET_LOYALTY_CONCACT_CLUB.replace("{0}", patientId),

    {
      params: params,
      headers: {
        ...HeaderConfig().headers,
      },
    }
  );
};
