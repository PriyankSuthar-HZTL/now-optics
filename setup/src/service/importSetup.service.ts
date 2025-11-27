import { SetupUrlConstants } from "@/constants/setup.url.constants";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import axios from "axios";

export const GetAllSheetHistory = async (id: string) => {
  return axios.get(
    SetupUrlConstants.GET_ALL_SHEET_HISTORY.replace("{0}", id),
    HeaderConfig()
  );
};

export const GetAllFileImports = async (
  params: TableQueryParamsDTO,
  filters: string
) => {
  return axios.get(SetupUrlConstants.GET_ALL_FILE_IMPORTS, {
    params: { ...params, filters },
    ...HeaderConfig(),
  });
};

export const DownloadImportFile = async (id: string) => {
  return axios.get(
    SetupUrlConstants.DOWNLOAD_IMPORT_FILE.replace("{0}", id),
    HeaderConfig()
  );
};

export const UploadImportFile = async (data: any) => {
  return axios.post(SetupUrlConstants.UPLOAD_IMPORT_FILE, data, {
    headers: {
      ...HeaderConfig().headers,
      "Content-Type": "multipart/form-data",
    },
  });
};

export const getAllLayoutFileDropdown = async () => {
  return axios.get(
    SetupUrlConstants.GET_ALL_LAYOUTFILE_DROPDOWN,
    HeaderConfig()
  );
};

export const downloadlayoutFile = async (params: { sheetNames: string }) => {
  return axios.get(SetupUrlConstants.DOWNLOAD_LAYOUT_FILES, {
    params,
    ...HeaderConfig(),
  });
};

export const cancelImport = async (id: string) => {
  return axios.put(
    SetupUrlConstants.CANCEL_IMPORT.replace("{0}", id),
    {},
    HeaderConfig()
  );
};
