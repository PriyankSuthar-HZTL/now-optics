import { PACKING_SLIP } from "@/constants/packingslip.url.constants";
import { useApi } from "@/hooks/useApi";
import {
  AddPackingSlipRemarkRequest,
  AddPackingSlipRemarkResponse,
  FetchPOFOrdersOnHoldRequest,
  FetchPOFOrdersOnHoldResponse,
  FetchPackingSlipDetailsCDCRequest,
  FetchPackingSlipDetailsCDCResponse,
  FetchPackingSlipDetailsRequest,
  FetchPackingSlipDetailsResponse,
  FetchPackingSlipGridForDCRequest,
  FetchPackingSlipGridForDCResponse,
  FetchPackingSlipGridForStoreRequest,
  FetchPackingSlipGridForStoreResponse,
  GetPackingSlipStatusRequest,
  GetPackingSlipStatusResponse,
  GetRemoteEdgeOptionsResponse,
  GetServiceProvidersResponse,
  ReceivePackingSlipRequest,
  ReceivePackingSlipResponse,
  SavePackingSlipDetailCDCRequest,
  SavePackingSlipDetailCDCResponse,
  SavePackingSlipDetailStoreRequest,
  SavePackingSlipDetailStoreResponse,
  ScanNewOrderRequest,
  ScanNewOrderResponse,
  ShipOrderRequest,
  ShipOrderResponse,
  UpdatePOFHoldStatusRequest,
  UpdatePOFHoldStatusResponse,
} from "@/types/packingSlip.types";
import { generateQueryString } from "@/utils/utils";
import type { AxiosError } from "axios";

export const useFetchPackingSlipGridForDC = () => {
  return useApi<
    FetchPackingSlipGridForDCResponse,
    FetchPackingSlipGridForDCRequest
  >({ url: PACKING_SLIP.FETCH_PACKING_SLIP_GRID_FOR_DC, method: "get" });
};

export const useFetchPackingSlipGridForStore = (
  payload: FetchPackingSlipGridForStoreRequest,
  active: boolean,
  skip?: boolean
) => {
  const formatFilters = payload.filters
    .replace(",,", ",")
    .replace(/(^,)|(,$)/g, "");
  const isStatusFilterPresent = formatFilters.includes("Status");
  const isActiveFilter = active
    ? "Status:eq:Active"
    : isStatusFilterPresent
    ? ""
    : "Status:neq:Active";
  const queryString = generateQueryString({
    ...payload,
    filters:
      formatFilters.length === 0
        ? isActiveFilter
        : `${formatFilters},${isActiveFilter}`,
  });
  return useApi<
    FetchPackingSlipGridForStoreResponse,
    FetchPackingSlipGridForStoreRequest
  >({
    url: PACKING_SLIP.FETCH_PACKING_SLIP_GRID_FOR_STORE + queryString,
    method: "get",
    skip,
  });
};

export const useFetchPackingSlipDetails = (
  packingSlipId: number,
  payload: FetchPackingSlipDetailsRequest,
  onError: (error: AxiosError<unknown, any>) => void,
  skip?: boolean
) => {
  const queryString = generateQueryString(payload);
  return useApi<
    FetchPackingSlipDetailsResponse,
    FetchPackingSlipDetailsRequest
  >({
    url: PACKING_SLIP.FETCH_PACKING_SLIP_DETAILS + packingSlipId + queryString,
    method: "get",
    skip,
    onError,
  });
};

export const useScanNewOrder = (
  onSuccess?: (data: ScanNewOrderResponse) => void
) => {
  return useApi<ScanNewOrderResponse, ScanNewOrderRequest>({
    url: PACKING_SLIP.SCAN_NEW_ORDER,
    method: "post",
    onSuccess,
  });
};

export const useShipOrder = (onSuccess?: (data: ShipOrderResponse) => void) => {
  return useApi<ShipOrderResponse, ShipOrderRequest>({
    url: PACKING_SLIP.SHIP_ORDER,
    method: "put",
    onSuccess,
  });
};

export const useSavePackingSlipDetailStore = (
  onSuccess?: (data: SavePackingSlipDetailStoreResponse) => void
) => {
  return useApi<
    SavePackingSlipDetailStoreResponse,
    SavePackingSlipDetailStoreRequest
  >({
    url: PACKING_SLIP.SAVE_PACKING_SLIP_DETAIL_STORE,
    method: "put",
    onSuccess,
  });
};

export const useSavePackingSlipDetailCDC = (
  onSuccess?: (data: SavePackingSlipDetailCDCResponse) => void
) => {
  return useApi<
    SavePackingSlipDetailCDCResponse,
    SavePackingSlipDetailCDCRequest
  >({
    url: PACKING_SLIP.SAVE_PACKING_SLIP_DETAIL_CDC,
    method: "put",
    onSuccess,
  });
};

export const useGetPackingSlipStatus = () => {
  return useApi<GetPackingSlipStatusResponse, GetPackingSlipStatusRequest>({
    url: PACKING_SLIP.PACKING_SLIP_STATUS,
    method: "get",
  });
};

export const useFetchPOFOrdersOnHold = (
  payload: FetchPOFOrdersOnHoldRequest,
  skip?: boolean
) => {
  const queryString = generateQueryString(payload);
  return useApi<FetchPOFOrdersOnHoldResponse, FetchPOFOrdersOnHoldRequest>({
    url: PACKING_SLIP.FETCH_POF_ORDERS_ON_HOLD + queryString,
    method: "get",
    skip,
  });
};

export const useFetchPackingSlipGridForCDC = (
  { status, ...payload }: FetchPackingSlipGridForDCRequest,
  skip?: boolean
) => {
  const statusFilter = status === "Received" ? "" : `Status:eq:${status}`;
  const formattedFilters = payload.filters.replace(/(^,)|(,$)/g, "");
  const queryString = generateQueryString({
    ...payload,
    filters:
      formattedFilters.length === 0
        ? statusFilter
        : `${formattedFilters},${statusFilter}`,
  });
  return useApi<
    FetchPackingSlipGridForDCResponse,
    FetchPackingSlipGridForDCRequest
  >({
    url: PACKING_SLIP.FETCH_PACKING_SLIP_GRID_FOR_DC + queryString,
    method: "get",
    skip,
  });
};

export const useFetchingPackingSlipDetailCDC = (
  payload: FetchPackingSlipDetailsCDCRequest,
  skip?: boolean
) => {
  const queryString = generateQueryString(payload);
  return useApi<
    FetchPackingSlipDetailsCDCResponse,
    FetchPackingSlipDetailsCDCRequest
  >({
    url: PACKING_SLIP.FETCH_PACKING_SLIP_GRID_FOR_DC + queryString,
    method: "get",
    skip,
  });
};

export const useUpdatePoFHoldStatus = (
  orderId: number,
  onSuccess?: (data: UpdatePOFHoldStatusResponse) => void
) => {
  return useApi<UpdatePOFHoldStatusResponse, UpdatePOFHoldStatusRequest>({
    url: PACKING_SLIP.UPDATE_POF_HOLD_STATUS + orderId + "/false",
    method: "post",
    onSuccess,
  });
};

export const useAddPackingSlipRemark = (
  onSuccess?: (data: AddPackingSlipRemarkResponse) => void
) => {
  return useApi<AddPackingSlipRemarkResponse, AddPackingSlipRemarkRequest>({
    url: PACKING_SLIP.ADD_PACKING_SLIP_REMARK,
    method: "post",
    onSuccess,
  });
};

export const useReceivePackingSlip = (
  onSuccess?: (data: ReceivePackingSlipResponse) => void
) => {
  return useApi<ReceivePackingSlipResponse, ReceivePackingSlipRequest>({
    url: PACKING_SLIP.RECEIVE_PACKING_SLIP,
    method: "put",
    onSuccess,
  });
};

export const useGetCourierProviders = (id: number, skip?: boolean) => {
  return useApi<GetServiceProvidersResponse, {}>({
    url: PACKING_SLIP.GET_ALL_COURIER_PROVIDERS_BY_STORE_ID + id,
    method: "get",
    skip,
  });
};

export const useGetRemoteEdgeOptions = (skip?: boolean) => {
  return useApi<GetRemoteEdgeOptionsResponse, {}>({
    url: PACKING_SLIP.REMOTE_EDGE_OPTIONS,
    method: "get",
    skip,
  });
};
