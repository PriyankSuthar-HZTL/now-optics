import { OperationCommandUrlConstants } from "@/constants/operationCommand.url.constants";
import { HeaderConfig } from "./../../../host/src/config/headerConfig";
import axios from "axios";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import { AdvancedSearchFormPayloadType } from "@root/host/src/types/AdvancedSearchForm.types";
import {
  AdjustInventoryPayloadDTO,
  ChangeStatusDTO,
  DamageLensPostDTO,
  EditMountPayloadDTO,
  JobTracePostDTO,
  JobTransferPostDTO,
  LensScanDTO,
  ProximityActionPayloadDTO,
  ShippingModeChangePayload,
  TransferProximityStoreDTO,
} from "@/types/operationProcess.types";
import { getAllJobSheetDTO } from "@root/patient/src/types/orderTab.types";

export const GetDataForOperationCommandCenter = (
  storeId: string,
  filters: string,
  params: TableQueryParamsDTO,
  isCDC?: boolean,
  searchText?: string,
  orderStatus?: string,
  storeLab?: string,
  pendingStoreLabActionCode?: string,
  isPendingWebOrders?: boolean,
  ProximityJobs?: boolean,
  dateFilterCode?: string,
  startDate?: string,
  endDate?: string
) => {
  const modifiedParams = {
    ...params,
    isCdcView: isCDC,
    searchText: searchText,
    orderStatus: orderStatus,
    storeLab: storeLab,
    pendingStoreLabActionCode: pendingStoreLabActionCode,
    pendingWebOrders: isPendingWebOrders,
    proximityBopisJobs: ProximityJobs,
    startDate: startDate,
    endDate: endDate,
    dateFilterCode: dateFilterCode
  };
  
  if(dateFilterCode !== 'CD') {
    delete modifiedParams.startDate;
    delete modifiedParams.endDate;
  }

   Object.keys(modifiedParams).forEach(key => {
    if (!modifiedParams[key as keyof typeof modifiedParams] && key !== 'sortDescending') {
      delete modifiedParams[key as keyof typeof modifiedParams]
    }
  })

  let url = OperationCommandUrlConstants.OP_COMMAND_CENTER_GRID.replace(
    "{0}",
    storeId
  );

  return axios.get(url, {
    params: {
      filters,
      ...modifiedParams,
    },
    ...HeaderConfig(),
  });
};

export const GethourlyCashData = (storeId: string,
  filters: string,
  isCDC?: boolean,
  searchText?: string,
  orderStatus?: string,
  storeLab?: string,
  pendingStoreLabActionCode?: string,
  isPendingWebOrders?: boolean,
  ProximityJobs?: boolean,
  dateFilterCode?: string,
  startDate?: string,
  endDate?: string) => {
  const modifiedParams = {
    isCdcView: isCDC,
    searchText: searchText,
    orderStatus: orderStatus,
    storeLab: storeLab,
    pendingStoreLabActionCode: pendingStoreLabActionCode,
    pendingWebOrders: isPendingWebOrders,
    proximityBopisJobs: ProximityJobs,
    startDate: startDate,
    endDate: endDate,
    dateFilterCode: dateFilterCode
  };


  if(dateFilterCode !== 'CD') {
    delete modifiedParams.startDate;
    delete modifiedParams.endDate;
  }

  Object.keys(modifiedParams).forEach(key => {
    if (!modifiedParams[key as keyof typeof modifiedParams]) {
      delete modifiedParams[key as keyof typeof modifiedParams]
    }
  })


  let url = OperationCommandUrlConstants.OP_COMMAND_HOURLY_CASH_COLLECTED.replace(
    "{0}",
    storeId ? storeId : '0'
  );
  return axios.get(url, {
    params: filters ? {
      filters,
      ...modifiedParams,
    } : modifiedParams,
    ...HeaderConfig(),
  });
}


export const UpdateStatus = (data: ProximityActionPayloadDTO) =>
  axios.put(
    OperationCommandUrlConstants.OP_COMMAND_CENTER_JOB_ACCEPTANCE,
    data,
    HeaderConfig()
  );
export const DamageLensPost = (data: DamageLensPostDTO) =>
  axios.post(
    OperationCommandUrlConstants.OP_COMMAND_CENTER_DAMAGE_LENS,
    data,
    HeaderConfig()
  );
export const JobTraceMountPost = (data: JobTracePostDTO) =>
  axios.post(
    OperationCommandUrlConstants.OP_COMMAND_CENTER_SAVE_JOB_TRACE_MOUNT,
    data,
    HeaderConfig()
  );
export const JobTransferPost = (data: JobTransferPostDTO) =>
  axios.post(
    OperationCommandUrlConstants.OP_COMMAND_CENTER_SAVE_JOB_TRANSFER,
    data,
    HeaderConfig()
  );
export const TransferProximityStore = (data: TransferProximityStoreDTO) =>
  axios.put(
    OperationCommandUrlConstants.OP_COMMAND_CENTER_TRANSFER_PROXIMITY_STORE,
    data,
    HeaderConfig()
  );
export const LensScan = (data: LensScanDTO) =>
  axios.post(
    OperationCommandUrlConstants.OP_COMMAND_CENTER_SAVE_LENS_SCAN,
    data,
    HeaderConfig()
  );
export const EditMount = (data: EditMountPayloadDTO) =>
  axios.put(
    OperationCommandUrlConstants.OP_COMMAND_CENTER_SAVE_EDIT_MOUNT,
    data,
    HeaderConfig()
  );
export const ChangeStatus = (data: ChangeStatusDTO) =>
  axios.put(
    OperationCommandUrlConstants.OP_COMMAND_CENTER_CHANGE_STATUS,
    data,
    HeaderConfig()
  );
export const AdjustInventoryPost = (data: AdjustInventoryPayloadDTO) =>
  axios.post(
    OperationCommandUrlConstants.OP_COMMAND_CENTER_ADJUST_INVENTORY,
    data,
    HeaderConfig()
  );

export const GetProximityJobs = (
  storeId: string,
  filters: string | undefined,
  params: TableQueryParamsDTO | undefined
) =>
  axios.get(
    OperationCommandUrlConstants.GET_PROXIMITY_JOBS.replace("{0}", storeId),
    {
      params: {
        filters,
        ...params,
      },
      ...HeaderConfig(),
    }
  );
export const GetStatusHistory = (orderId: string, storeId: string) =>
  axios.get(
    OperationCommandUrlConstants.OP_COMMAND_CENTER_GET_STATUS_HISTORY.replace(
      "{0}",
      orderId
    ).replace("{1}", storeId),
    HeaderConfig()
  );

export const GetAllDropDownAction = () =>
  axios.get(
    OperationCommandUrlConstants.GET_ALL_DROPDOWN_ACTIONS_FOR_OCC,
    HeaderConfig()
  );
export const GetEditMount = () =>
  axios.get(
    OperationCommandUrlConstants.OP_COMMAND_CENTER_GET_EDIT_MOUNT,
    HeaderConfig()
  );
export const GetAllowedStatus = (orderId: string) =>
  axios.get(
    OperationCommandUrlConstants.OP_COMMAND_CENTER_GET_ALLOWED_STATUS.replace(
      "{0}",
      orderId
    ),
    HeaderConfig()
  );
export const GetTransfer = (orderNumber: string) =>
  axios.get(
    OperationCommandUrlConstants.OP_COMMAND_CENTER_GET_TRANSFER.replace(
      "{0}",
      orderNumber
    ),
    HeaderConfig()
  );
export const GetMasterLookupType = (reason: string) =>
  axios.get(
    OperationCommandUrlConstants.OP_COMMAND_CENTER_GET_TYPE.replace(
      "{0}",
      reason
    ),
    HeaderConfig()
  );
export const GetDestinationData = () =>
  axios.get(
    OperationCommandUrlConstants.OP_COMMAND_CENTER_GET_DESTINATION,
    HeaderConfig()
  );
export const GetAdjustmentReason = () =>
  axios.get(
    OperationCommandUrlConstants.OP_COMMAND_CENTER_GET_ADJUSTMENT_REASON,
    HeaderConfig()
  );
export const GetAdjustmentReasonForDamageLens = () =>
  axios.get(
    OperationCommandUrlConstants.OP_COMMAND_CENTER_GET_DAMAGE_LENS_REASON,
    HeaderConfig()
  );

export const GetLensAndFrameDetails = (orderId: string) =>
  axios.get(
    OperationCommandUrlConstants.OP_COMMAND_CENTER_LENS_AND_FRAME_DETAILS.replace(
      "{0}",
      orderId
    ),
    HeaderConfig()
  );

export const GetProximityStore = (storeId: string, orderId: string) =>
  axios.get(
    OperationCommandUrlConstants.OP_COMMAND_CENTER_PROXIMITY_STORE.replace(
      "{0}",
      storeId
    ).replace("{1}", orderId),
    HeaderConfig()
  );
export const DownLoadRXI = (orderId: string) =>
  axios.get(
    OperationCommandUrlConstants.OP_COMMAND_CENTER_DOWNLOAD_RXI.replace(
      "{0}",
      orderId
    ),
    HeaderConfig()
  );

export const GetOCCDetails = (orderId: string) =>
  axios.get(
    OperationCommandUrlConstants.OP_COMMAND_CENTER_DOWNLOAD_RXI.replace(
      "{0}",
      orderId
    ),
    HeaderConfig()
  );

export const GetReceiptByStoreId = async (orderGroupId: number) =>
  await axios.get(
    OperationCommandUrlConstants.PATIENT_GET_RECEIPT.replace(
      "{0}",
      orderGroupId.toString()
    ),
    {
      ...HeaderConfig(),
    }
  );
export const GetAllJobSheets = (payload: getAllJobSheetDTO) => {
  return axios.post(
    OperationCommandUrlConstants.PATIENT_GET_ALL_JOBSHEETS,
    payload,
    {
      ...HeaderConfig(),
    }
  );
};
export const GetAdvancedSearchData = async (
  data: AdvancedSearchFormPayloadType
) =>
  await axios.post(
    OperationCommandUrlConstants.PATIENT_ADVANCED_SEARCH,
    data,
    HeaderConfig()
  );


export const GetShippingAddressForOrder = (orderId: string) => {

  return axios.get(
    OperationCommandUrlConstants.OP_GET_SHIPPING_ADDRESS.replace(
      "{0}",
      orderId
    ),
    HeaderConfig()
  );
}


export const UpdateShippingMode = async (
  orderId: string,
  data: ShippingModeChangePayload
) =>
  await axios.put(
    OperationCommandUrlConstants.UPDATE_SHIPPING_MODE.replace('{0}', orderId),
    data,
    HeaderConfig()
  );



export const GetShippingModeMasterLookup = async () =>
  await axios.get(
    OperationCommandUrlConstants.GET_SHIPPING_MODE_MASTER_LOOKUP,
    {
      ...HeaderConfig(),
    }
  );


  export const GetFilterDateMasterLookup = async () =>
    await axios.get(
      OperationCommandUrlConstants.GET_DATE_FILTER_MODE_MASTER_LOOKUP,
      {
        ...HeaderConfig(),
      }
    );


export const GetAllEmployeeList = async (selectedStoreId: string) => {
  return await axios.get(
    OperationCommandUrlConstants.GET_EMPLOYEE_LIST_DATA.replace('{0}', selectedStoreId),
    {
      ...HeaderConfig(),
    }
  )
}