import axios from "axios";
import { HeaderConfig } from "../../../host/src/config/headerConfig";
import { InventoryUrlConstants } from "@/constants/inventoryUrl.constant";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import {
  CountProductSearchDTO,
  FormDTO,
  RescheduleFormDTO,
  ScanDTO,
  FrameScanDTO,
  EditFrameCountPayload,
  EditLensOTCCountPayload,
} from "@/types/countDetail.types";

export const GetCountDetailStoreGridData = (storeID: string, params: TableQueryParamsDTO, filters: string) => {
  return axios.get(InventoryUrlConstants.GET_INVENTORY_COUNT_STORE_GRID_DATA.replace("{*}", storeID), {
    params: { ...params, filters },
    ...HeaderConfig(),
  });
};

export const GetCountDetailDCGridData = (params: TableQueryParamsDTO, filters: string) => {
  return axios.get(InventoryUrlConstants.GET_INVENTORY_COUNT_DC_GRID_DATA, {
    params: { ...params, filters },
    ...HeaderConfig(),
  });
};

export const CreateSchedule = (data: FormDTO) => {
  return axios.post(InventoryUrlConstants.CREATE_SCHEDULE, data, HeaderConfig());
};

export const GetCycleCountStoreDetails = (cycleCountStoreId: number) => {
  return axios.get(InventoryUrlConstants.GET_CYCLE_COUNT_STORE_DETAILS.replace("{*}", cycleCountStoreId as unknown as string), {
    ...HeaderConfig(),
  });
};

export const GetCycleCountStoreDetailGrid = (cycleCountStoreId: number, params: TableQueryParamsDTO, filters: string) => {
  return axios.get(
    InventoryUrlConstants.GET_CYCLE_COUNT_STORE_DETAIL_GRID.replace("{*}", cycleCountStoreId as unknown as string),
    {
      params: { ...params, filters },
      ...HeaderConfig(),
    }
  );
};

export const UpdateCycleCountDetailsWithScan = (storeId: number, scanData: ScanDTO[] | FrameScanDTO[]) => {
  return axios.put(InventoryUrlConstants.UPDATE_CYCLE_COUNT_DETAILS.replace("{*}", storeId as unknown as string), scanData, {
    ...HeaderConfig(),
  });
};

export const UpdateCycleCountComplete = (storeId: number) => {
  return axios.put(
    InventoryUrlConstants.UPDATE_CYCLE_COUNT_COMPLETE.replace("{*}", storeId as unknown as string),
    {},
    {
      ...HeaderConfig(),
    }
  );
};

export const RescheduleCycleCount = (data: RescheduleFormDTO) => {
  return axios.post(InventoryUrlConstants.RESCHEDULE_CYCLE_COUNT, data, HeaderConfig());
};

export const UpdateCycleCountCancel = (storeId: number) => {
  return axios.put(
    InventoryUrlConstants.UPDATE_CYCLE_COUNT_CANCEL.replace("{*}", storeId as unknown as string),
    {},
    {
      ...HeaderConfig(),
    }
  );
};

export const UpdateCycleCountOverride = (storeId: number) => {
  return axios.put(
    InventoryUrlConstants.UPDATE_CYCLE_COUNT_OVERRIDE.replace("{*}", storeId as unknown as string),
    {},
    {
      ...HeaderConfig(),
    }
  );
};

export const UpdateCycleCountIgnore = (storeId: number) => {
  return axios.put(
    InventoryUrlConstants.UPDATE_CYCLE_COUNT_IGNORE.replace("{*}", storeId as unknown as string),
    {},
    {
      ...HeaderConfig(),
    }
  );
};

export const BulkCancel = (ids: string) => {
  return axios.put(InventoryUrlConstants.BULK_CANCEL.replace("{0}", ids), {}, { ...HeaderConfig() });
};

export const getProductSearch = (searchTerm: string): Promise<CountProductSearchDTO> => {
  return axios.get(InventoryUrlConstants.PRODUCT_SEARCH.replace("{0}", searchTerm), {
    ...HeaderConfig(),
  });
};

export const updateFrameCount = (payload: EditFrameCountPayload) => {
  return axios.put(InventoryUrlConstants.UPDATE_COUNT, payload, HeaderConfig());
};

export const updateLensOTCCount = (payload: EditLensOTCCountPayload) => {
  return axios.put(InventoryUrlConstants.UPDATE_COUNT, payload, HeaderConfig());
};
