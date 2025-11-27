export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const RXI_LOGS_URL = {
    GET_ALL_RXI_LOGS: BASE_URL_REST_API + "order/rxiLog/grid",
    DOWNLOAD_RXI_LOG: BASE_URL_REST_API + "order/rxiLog/downloadRxi/{0}",
    DOWNLOAD_TRACE_FILE: BASE_URL_REST_API + "order/rxiLog/downloadTraceFile/{0}",
    ADD_NEW_RXI: BASE_URL_REST_API + "order/rxiLog",
  };