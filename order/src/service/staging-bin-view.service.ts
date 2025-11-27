import { HeaderConfig } from "./../../../host/src/config/headerConfig";
import axios from "axios";
import { StagingBinViewUrlConstants } from "@/constants/StagingBinView.url.constants";
import { StagingBinViewPayload } from "@/types/staging-bin-view.types";

export const GetOrderStagingBinView = () => {
  const headers = {
    ...HeaderConfig(),
    Email: "iris@stantonoptical.com",
  };
  return axios.get(StagingBinViewUrlConstants.GET_STAGING_BIN, {
    ...headers,
  });
};

export const AddNewStagingBin = (data: StagingBinViewPayload) => {
  const headers = {
    ...HeaderConfig(),
    Email: "iris@stantonoptical.com",
  };
  return axios.post(StagingBinViewUrlConstants.ADD_STAGING_BIN, data, {
    ...headers,
  });
};

export const DeleteStagingBin = (data: StagingBinViewPayload) => {
  const headers = {
    ...HeaderConfig(),
    Email: "iris@stantonoptical.com",
  };
  return axios.delete(StagingBinViewUrlConstants.DELETE_STAGING_BIN, {
    ...headers,
    data,
  });
};
