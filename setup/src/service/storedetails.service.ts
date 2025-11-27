import axios from "axios";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { SetupUrlConstants } from "@/constants/setup.url.constants";
import { StoreDetailsSetupDTO } from "@/types/storeDetailssetup.types";

export const StoreDetailsSetUp = (StoreDetails: StoreDetailsSetupDTO) => {
  return axios.post(
    SetupUrlConstants.STORE_DETAILS_SETUP,
    StoreDetails,
    HeaderConfig()
  );
};
