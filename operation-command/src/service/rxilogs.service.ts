import { RXI_LOGS_URL } from "@/constants/rxiLogs.url.constants";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import axios from "axios";
import { AddNewRXILogPayloadDTO } from "@/types/rxiLogs.types";

export const GetRXILogsData = async (
  filters: string,
  params: TableQueryParamsDTO
) =>
  await axios.get(RXI_LOGS_URL.GET_ALL_RXI_LOGS, {
    params: { filters, ...params },
    ...HeaderConfig(),
  });

export const DownLoadRXILog = (Id: string) =>
  axios.get(RXI_LOGS_URL.DOWNLOAD_RXI_LOG.replace("{0}", Id), HeaderConfig());

export const DownLoadTraceFile = (Id: string) =>
  axios.get(
    RXI_LOGS_URL.DOWNLOAD_TRACE_FILE.replace("{0}", Id),
    HeaderConfig()
  );

  export const AddNewRXILog = (data: AddNewRXILogPayloadDTO) =>
  axios.post(
    RXI_LOGS_URL.ADD_NEW_RXI,
    data,
    HeaderConfig()
  );
