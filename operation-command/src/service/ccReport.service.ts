import { CC_REPORT_URL_CONSTANTS } from "@/constants/CCReport.url.constants";
import { CCReportGridResponse, CCReportParamDTO } from "@/types/ccReport.types";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import axios from "axios";

export const getCCReportGridData = async (
  storeId: string,
  params: CCReportParamDTO
) => {
  return await axios.get<CCReportGridResponse>(
    CC_REPORT_URL_CONSTANTS.GET_CC_REPORT_GRID_DATA.replace("{0}", storeId),
    { ...HeaderConfig(), params }
  );
};

export const getCCReportNestedTableData = async (
  storeId: string,
  params: {
    fromDate: string;
    toDate: string;
    pageSize?: number;
    pageNumber?: number;
  }
) => {
  return await axios.get<any>(
    CC_REPORT_URL_CONSTANTS.GET_CC_REPORT_NESTED_TABLE_DATA.replace(
      "{0}",
      storeId
    ),
    { ...HeaderConfig(), params }
  );
};

export const getCCReportGridDataForExcel = async (
  storeId: string,
  params: CCReportParamDTO
) => {
  return await axios.get<CCReportGridResponse>(
    CC_REPORT_URL_CONSTANTS.GET_CC_REPORT_NESTED_TABLE_DATA.replace(
      "{0}",
      storeId
    ),
    { ...HeaderConfig(), params }
  );
};
