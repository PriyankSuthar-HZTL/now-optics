import axios from "axios";
import { SetupUrlConstants } from "@/constants/setup.url.constants";
import { HeaderConfig } from "../../../host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import {
  FormDataCourierServiceProviderSetupDTO,
  FormDataJobHubRuleConditionsDTO,
  FormDataJobHubRuleDTO,
  FormDataLabCutOutFormulaDTO,
  FormDataLabTypeSetupDTO,
  FormDataPaymentLimitDTO,
  FormDataProductTypeSetupDTO,
  FormDataPromiseDaySetupDTO,
  FormDataRefundPaymentTypeSetupDTO,
  FormDataRefundReasonSetupDTO,
  FormDataRemakeReasonSetupDTO,
  FormDataRxRangeSetup,
  FormDataTenderTypeSetupDTO,
  OrderStatusAddNewDTO,
  OrderStatusUpdateDTO,
} from "@/types/order.types";

export const getAllJobHubRuleDataWithGrid = async (
  params?: TableQueryParamsDTO,
  filter?: string
) =>
  axios.get(SetupUrlConstants.GET_ALL_JOB_HUB_RULE_WITH_GRID, {
    params: { ...params, filters: filter },
    ...HeaderConfig(),
  });

export const getAllJobHubRuleConditionWithGridById = async (
  params?: TableQueryParamsDTO,
  jobHubRuleId?: number
) =>
  axios.get(SetupUrlConstants.GET_JOB_JOB_RULE_CONDITION_GRID_BY_ID, {
    params: { ...params, jobHubRuleId: jobHubRuleId?.toString() },
    ...HeaderConfig(),
  });

export const getValueDropdownByTableIdAndColumnName = (
  tableId: number,
  columnName: string
) => {
  return axios.get(
    SetupUrlConstants.GET_VALUE_DROPDOWN.replace(
      "{id}",
      tableId.toString()
    ).replace("{columnName}", columnName.toString()),
    HeaderConfig()
  );
};

export const getAllLabTypeDataWithGrid = async (
  viewDeactivatedLabTypes: boolean,
  params?: TableQueryParamsDTO,
  filter?: string
) =>
  axios.get(SetupUrlConstants.GET_ALL_LAB_TYPE_WITH_GRID, {
    params: {
      showDeleted: viewDeactivatedLabTypes,
      ...params,
      filters: filter,
    },
    ...HeaderConfig(),
  });

export const getAllTenderTypeDataWithGrid = async (
  viewDeactivatedTenderTypes: boolean,
  params?: TableQueryParamsDTO,
  filter?: string
) =>
  axios.get(SetupUrlConstants.GET_ALL_TENDER_TYPE_WITH_GRID, {
    params: {
      showDeleted: viewDeactivatedTenderTypes,
      ...params,
      filters: filter,
    },
    ...HeaderConfig(),
  });

export const getAllRefundPaymentTypeDataWithGrid = async (
  viewDeactivatedRefundPaymentTypes: boolean,
  params?: TableQueryParamsDTO,
  filter?: string
) =>
  axios.get(SetupUrlConstants.GET_ALL_REFUND_PAYMENT_TYPE_WITH_GRID, {
    params: {
      showDeleted: viewDeactivatedRefundPaymentTypes,
      ...params,
      filters: filter,
    },
    ...HeaderConfig(),
  });

export const getAllRemakeReasonDataWithGrid = async (
  viewDeactivatedRefundPaymentTypes: boolean,
  params?: TableQueryParamsDTO,
  filter?: string
) =>
  axios.get(SetupUrlConstants.GET_ALL_REMAKE_REASON_WITH_GRID, {
    params: {
      showDeleted: viewDeactivatedRefundPaymentTypes,
      ...params,
      filters: filter,
    },
    ...HeaderConfig(),
  });

export const getAllPaymentLimitDataWithGrid = async (
  viewDeactivatedRefundPaymentTypes: boolean,
  params?: TableQueryParamsDTO,
  filter?: string,
  companyCategoryFilterString?: string,
  storeFilterString?: string
) => {
  const modifiedParams: any = {
    showDeleted: viewDeactivatedRefundPaymentTypes,
    ...params,
    filters: filter,
  };
  if (companyCategoryFilterString && companyCategoryFilterString != "") {
    modifiedParams.companyIds = companyCategoryFilterString;
  }
  if (storeFilterString && storeFilterString != "") {
    modifiedParams.storeIds = storeFilterString;
  }
  return axios.get(SetupUrlConstants.GET_ALL_PAYMENT_LIMIT_WITH_GRID, {
    params: modifiedParams,
    ...HeaderConfig(),
  });
};

export const getAllLabCutOutFormulaDataWithGrid = async (
  params?: TableQueryParamsDTO,
  filter?: string
) =>
  axios.get(SetupUrlConstants.GET_ALL_LAB_CUT_OUT_FORMULA_WITH_GRID, {
    params: {
      ...params,
      filters: filter,
    },
    ...HeaderConfig(),
  });

export const getAllCourierServiceProviderDataWithGrid = async (
  viewDeactivatedCourierServiceProvider: boolean,
  params?: TableQueryParamsDTO,
  filter?: string
) =>
  axios.get(SetupUrlConstants.GET_ALL_COURIER_SERVICE_PROVIDER_WITH_GRID, {
    params: {
      showDeleted: viewDeactivatedCourierServiceProvider,
      ...params,
      filters: filter,
    },
    ...HeaderConfig(),
  });

export const getTenderTypeById = async (id: number) =>
  axios.get(
    SetupUrlConstants.ORDER_SETUP_GET_TENDER_TYPE_BY_ID.replace(
      "{id}",
      id.toString()
    ),
    HeaderConfig()
  );

export const getJobHubRuleById = async (id: number) =>
  axios.get(
    SetupUrlConstants.GET_JOB_HUB_RULE_BY_ID.replace("{id}", id.toString()),
    HeaderConfig()
  );

export const getJobHubRuleConditionById = async (id: number) =>
  axios.get(
    SetupUrlConstants.GET_JOB_HUB_RULE_CONDITION_BY_ID.replace(
      "{id}",
      id.toString()
    ),
    HeaderConfig()
  );

export const getCourierServiceProviderById = async (id: number) =>
  axios.get(
    SetupUrlConstants.GET_COURIER_SERVICE_PROVIDER_BY_ID.replace(
      "{id}",
      id.toString()
    ),
    HeaderConfig()
  );

export const getRefundPaymentTypeById = async (id: number) =>
  axios.get(
    SetupUrlConstants.GET_REFUND_PAYMENT_TYPE_BY_ID.replace(
      "{id}",
      id.toString()
    ),
    HeaderConfig()
  );

export const getRemakeReasonTypeById = async (id: number) =>
  axios.get(
    SetupUrlConstants.GET_REMAKE_REASON_BY_ID.replace("{id}", id.toString()),
    HeaderConfig()
  );

export const getLabCutOutFormulaById = async (id: number) =>
  axios.get(
    SetupUrlConstants.GET_LAB_CUT_OUT_FORMULA_BY_ID.replace(
      "{id}",
      id.toString()
    ),
    HeaderConfig()
  );

export const getPaymentLimitById = async (id: number) =>
  axios.get(
    SetupUrlConstants.GET_PAYMENT_LIMIT_BY_ID.replace("{id}", id.toString()),
    HeaderConfig()
  );

export const getRxRangeSetupById = async (id: number) =>
  axios.get(
    SetupUrlConstants.GET_RX_RANGE_BY_ID.replace("{id}", id.toString()),
    HeaderConfig()
  );

export const deleteLabTypeById = async (id: number) =>
  axios.delete(
    SetupUrlConstants.ORDER_SETUP_REMOVE_LAB_TYPE.replace(
      "{id}",
      id.toString()
    ),
    HeaderConfig()
  );

export const deleteJobHubRuleConditionById = async (id: number) =>
  axios.delete(
    SetupUrlConstants.DELETE_JOB_HUB_RULE_CONDITION.replace(
      "{id}",
      id.toString()
    ),
    HeaderConfig()
  );

export const deleteTenderTypeById = async (id: number) =>
  axios.delete(
    SetupUrlConstants.ORDER_SETUP_REMOVE_TENDER_TYPE.replace(
      "{id}",
      id.toString()
    ),
    HeaderConfig()
  );

export const deleteRefundPaymentTypeById = async (id: number) =>
  axios.delete(
    SetupUrlConstants.ORDER_SETUP_REMOVE_REFUND_PAYMENT_TYPE.replace(
      "{id}",
      id.toString()
    ),
    HeaderConfig()
  );

export const deleteRemakeReasonTypeById = async (id: number) =>
  axios.delete(
    SetupUrlConstants.ORDER_SETUP_REMOVE_REMAKE_REASON.replace(
      "{id}",
      id.toString()
    ),
    HeaderConfig()
  );
export const deletePaymentLimitById = async (id: number) =>
  axios.delete(
    SetupUrlConstants.REMOVE_PAYMENT_LIMIT_BY_ID.replace("{id}", id.toString()),
    HeaderConfig()
  );

export const deleteLabCutOutFormulaById = async (id: number) =>
  axios.delete(
    SetupUrlConstants.ORDER_SETUP_REMOVE_LAB_CUT_OUT_FORMULA.replace(
      "{id}",
      id.toString()
    ),
    HeaderConfig()
  );
export const deleteCourierServiceProvider = async (id: number) =>
  axios.delete(
    SetupUrlConstants.ORDER_SETUP_REMOVE_COURIER_SERVICE_PROVIDER.replace(
      "{id}",
      id.toString()
    ),
    HeaderConfig()
  );

export const deleteJobHubRuleById = async (id: number) =>
  axios.delete(
    SetupUrlConstants.ORDER_SETUP_REMOVE_JOB_HUB_RULE.replace(
      "{id}",
      id.toString()
    ),
    HeaderConfig()
  );

export const deleteRxRangeSetupById = async (id: number) =>
  axios.delete(
    SetupUrlConstants.REMOVE_RX_RANGE_BY_ID.replace("{id}", id.toString()),
    HeaderConfig()
  );

export const activateRxRangeSetupById = async (id: number) =>
  axios.put(
    SetupUrlConstants.REMOVE_RX_RANGE_BY_ID.replace("{id}", id.toString()),{},
    HeaderConfig()
  );

export const getRxSelectConfigData = async () =>
  await axios.get(SetupUrlConstants.GET_RX_OPTIONS, HeaderConfig());

export const GetLabTypesDropdown = () => {
  return axios.get(SetupUrlConstants.GET_JOB_HUB_RULE_LAB_TYPE, HeaderConfig());
};

export const GetLabsDropdown = () => {
  return axios.get(SetupUrlConstants.GET_JOB_HUB_RULE_LAB, HeaderConfig());
};

export const GetRefundTypeDropdown = () => {
  return axios.get(SetupUrlConstants.GET_REFUND_TYPE_DROPDOWN, HeaderConfig());
};

export const GetpaymentTypeDropdown = () => {
  return axios.get(SetupUrlConstants.GET_PAYMENT_TYPE_DROPDOWN, HeaderConfig());
};

export const GetLabGroupDropdown = () => {
  return axios.get(
    SetupUrlConstants.GET_LAB_CUT_OUT_LAB_GROUP_DROPDOWN,
    HeaderConfig()
  );
};

export const GetLabDropdownByFilterText = (filterText: string) => {
  return axios.get(
    SetupUrlConstants.GET_LAB_DROPDOWN_BY_FILTER_TEXT + filterText,
    HeaderConfig()
  );
};

export const GetRxiDropdownByFilterText = (filterText: string) => {
  return axios.get(
    SetupUrlConstants.GET_RXI_DROPDOWN_BY_FILTER_TEXT + filterText,
    HeaderConfig()
  );
};

export const getAllOrderTypeDropdown = () => {
  return axios.get(
    SetupUrlConstants.GET_ALL_ORDER_TYPE_DROPDOWN,
    HeaderConfig()
  );
};

export const GetCompanyCategoriesDropdown = () => {
  return axios.get(
    SetupUrlConstants.GET_COMPANY_CATEGORY_DROPDOWN,
    HeaderConfig()
  );
};

export const AddNewJobHubRule = (data: FormDataJobHubRuleDTO) => {
  const url = SetupUrlConstants.ADD_JOB_HUB_RULE;
  return axios.post<FormDataJobHubRuleDTO>(url, data, HeaderConfig());
};

export const AddNewJobHubRuleCondition = (
  data: FormDataJobHubRuleConditionsDTO
) => {
  const url = SetupUrlConstants.ADD_JOB_HUB_RULE_CONDITION;
  return axios.post<FormDataJobHubRuleConditionsDTO>(url, data, HeaderConfig());
};

export const AddNewLabType = (data: FormDataLabTypeSetupDTO) => {
  const url = SetupUrlConstants.ADD_NEW_LAB_TYPE;
  return axios.post<FormDataLabTypeSetupDTO>(url, data, HeaderConfig());
};

export const AddNewTenderType = (data: FormDataTenderTypeSetupDTO) => {
  const url = SetupUrlConstants.ADD_NEW_TENDER_TYPE;
  return axios.post<FormDataTenderTypeSetupDTO>(url, data, HeaderConfig());
};

export const AddNewRefundPaymentType = (
  data: FormDataRefundPaymentTypeSetupDTO
) => {
  const url = SetupUrlConstants.ADD_NEW_REFUND_PAYMENT_TYPE;
  return axios.post<FormDataRefundPaymentTypeSetupDTO>(
    url,
    data,
    HeaderConfig()
  );
};

export const AddNewCourierServiceProvider = (
  data: FormDataCourierServiceProviderSetupDTO
) => {
  const url = SetupUrlConstants.ADD_NEW_COURIER_SERVICE_PROVIDER;
  return axios.post<FormDataCourierServiceProviderSetupDTO>(
    url,
    data,
    HeaderConfig()
  );
};

export const AddNewRemakeReason = (data: FormDataRemakeReasonSetupDTO) => {
  const url = SetupUrlConstants.ADD_NEW_REMAKE_REASON;
  return axios.post<FormDataRemakeReasonSetupDTO>(url, data, HeaderConfig());
};

export const AddNewLabCutOutFormula = (data: FormDataLabCutOutFormulaDTO) => {
  const url = SetupUrlConstants.ADD_NEW_LAB_CUT_OUT_FORMULA;
  return axios.post<FormDataLabCutOutFormulaDTO>(url, data, HeaderConfig());
};

export const AddNewPaymentLimit = (data: FormDataPaymentLimitDTO) => {
  const url = SetupUrlConstants.ADD_NEW_PAYMENT_LIMIT;
  return axios.post<FormDataPaymentLimitDTO>(url, data, HeaderConfig());
};

export const AddNewRxRangeSetup = (data: FormDataRxRangeSetup) => {
  const url = SetupUrlConstants.ADD_NEW_RX_RANGE;
  return axios.post<FormDataRxRangeSetup>(url, data, HeaderConfig());
};

export const EditJobHubRule = (data: FormDataJobHubRuleDTO) => {
  const url = SetupUrlConstants.UPDATE_JOB_HUB_RULE;
  return axios.put<FormDataJobHubRuleDTO>(url, data, HeaderConfig());
};

export const EditJobHubRuleCondition = (
  data: FormDataJobHubRuleConditionsDTO
) => {
  const url = SetupUrlConstants.UPDATE_JOB_HUB_RULE_CONDITION;
  return axios.put<FormDataJobHubRuleConditionsDTO>(url, data, HeaderConfig());
};

export const EditLabType = (data: FormDataLabTypeSetupDTO) => {
  const url = SetupUrlConstants.UPDATE_LAB_TYPE_SETUP;
  return axios.put<FormDataLabTypeSetupDTO>(url, data, HeaderConfig());
};

export const EditTenderType = (data: FormDataTenderTypeSetupDTO) => {
  const url = SetupUrlConstants.UPDATE_TENDER_TYPE_SETUP;
  return axios.put<FormDataTenderTypeSetupDTO>(url, data, HeaderConfig());
};

export const EditRefundPaymentType = (
  data: FormDataRefundPaymentTypeSetupDTO
) => {
  const url = SetupUrlConstants.UPDATE_REFUND_PAYMENT_TYPE_SETUP;
  return axios.put<FormDataRefundPaymentTypeSetupDTO>(
    url,
    data,
    HeaderConfig()
  );
};

export const EditCourierServiceProvider = (
  data: FormDataCourierServiceProviderSetupDTO
) => {
  const url = SetupUrlConstants.UPDATE_COURIER_SERVICE_PROVIDER;
  return axios.put<FormDataCourierServiceProviderSetupDTO>(
    url,
    data,
    HeaderConfig()
  );
};

export const EditRemakeReason = (data: FormDataRemakeReasonSetupDTO) => {
  const url = SetupUrlConstants.UPDATE_REMAKE_REASON;
  return axios.put<FormDataRemakeReasonSetupDTO>(url, data, HeaderConfig());
};

export const EditLabCutOffFormula = (data: FormDataLabCutOutFormulaDTO) => {
  const url = SetupUrlConstants.UPDATE_LAB_CUT_OUT_FORMULA;
  return axios.put<FormDataLabCutOutFormulaDTO>(url, data, HeaderConfig());
};

export const EditPaymentLimit = (data: FormDataPaymentLimitDTO) => {
  const url = SetupUrlConstants.UPDATE_PAYMENT_LIMIT;
  return axios.put<FormDataPaymentLimitDTO>(url, data, HeaderConfig());
};

export const EditRxRangeSetup = (data: FormDataRxRangeSetup) => {
  const url = SetupUrlConstants.UPDATE_RX_RANGE;
  return axios.put<FormDataRxRangeSetup>(url, data, HeaderConfig());
};

export const ActivateLabType = async (id: number) =>
  axios.put(
    SetupUrlConstants.ORDER_SETUP_ACTIVATE_LAB_TYPE.replace(
      "{id}",
      id.toString()
    ),
    {},
    HeaderConfig()
  );

export const ActivateRefundPaymentType = async (id: number) =>
  axios.put(
    SetupUrlConstants.ORDER_SETUP_ACTIVATE_REFUND_PAYMENT_TYPE.replace(
      "{id}",
      id.toString()
    ),
    {},
    HeaderConfig()
  );

export const ActivateCourierServiceProviderType = async (id: number) =>
  axios.put(
    SetupUrlConstants.ORDER_SETUP_ACTIVATE_COURIER_SERVICE_PROVIDER.replace(
      "{id}",
      id.toString()
    ),
    {},
    HeaderConfig()
  );

export const ActivateRemakeReasonType = async (id: number) =>
  axios.put(
    SetupUrlConstants.ORDER_SETUP_ACTIVATE_REMAKE_REASON_PROVIDER.replace(
      "{id}",
      id.toString()
    ),
    {},
    HeaderConfig()
  );

export const ActivatePaymentLimit = async (id: number) =>
  axios.put(
    SetupUrlConstants.ORDER_SETUP_ACTIVATE_PAYMENT_LIMIT.replace(
      "{id}",
      id.toString()
    ),
    {},
    HeaderConfig()
  );

export const getAllRxRangeDataWithGrid = async (
  params: TableQueryParamsDTO,
  filters: string,
  viewDeactivated: boolean
) =>
  axios.get(SetupUrlConstants.GET_ALL_RX_RANGE_WITH_GRID, {
    params: { filters, ...params , showDeleted: viewDeactivated },
    ...HeaderConfig(),
  });

export const OrderStatusGrid = async (
  viewDeactivatedOrderStatus: boolean,
  filters: string,
  params: TableQueryParamsDTO
) =>
  axios.get(SetupUrlConstants.GET_ORDER_STATUS_GRID, {
    params: {
      showDeleted: viewDeactivatedOrderStatus,
      filters,
      ...params,
    },
    ...HeaderConfig(),
  });
export const GetAllOrderStatusCodeSeqWithGrid = async (
  viewDeactivatedOrderStatusCodeSeq: boolean,
  params: TableQueryParamsDTO,
  filters: string
) =>
  axios.get(SetupUrlConstants.GET_ALL_ORDER_STATUS_CODE_SEQ_WITH_GRID, {
    params: {
      showDeleted: viewDeactivatedOrderStatusCodeSeq,
      filters,
      ...params,
    },
    ...HeaderConfig(),
  });

export const DeleteOrderStatus = async (id: number) =>
  axios.delete(
    SetupUrlConstants.DELETE_ORDER_STATUS.replace("{0}", id.toString()),
    HeaderConfig()
  );

export const OrderJourneyGroupDropdown = () => {
  return axios.get(
    SetupUrlConstants.ORDER_JOURNEY_GROUP_DROPDOWN,
    HeaderConfig()
  );
};

export const EquivalentCancelledOrderStatusDropdown = () => {
  return axios.get(
    SetupUrlConstants.EQUIVALENT_ORDER_STATUS_DROPDOWN,
    HeaderConfig()
  );
};

export const OrderStatusCodeDcMappingsDropdown = () => {
  return axios.get(
    SetupUrlConstants.ORDER_STATUS_CODE_DCMAPPINGS_DROPDOWN,
    HeaderConfig()
  );
};

export const AddNewOrderStatus = (data: OrderStatusAddNewDTO) => {
  const url = SetupUrlConstants.ADD_NEW_ORDER_STATUS;
  return axios.post(url, data, HeaderConfig());
};

export const OrderStatusById = async (id: number) =>
  axios.get(
    SetupUrlConstants.GET_ORDER_STATUS_BY_ID.replace("{0}", id.toString()),
    HeaderConfig()
  );

export const UpdateOrderStatus = async (data: OrderStatusUpdateDTO) =>
  axios.put(SetupUrlConstants.UPDATE_ORDER_STATUS, data, HeaderConfig());

export const ActivateOrderStatus = async (id: number) =>
  axios.put(
    SetupUrlConstants.REACTIVATE_ORDER_STATUS.replace("{0}", id.toString()),
    {},
    HeaderConfig()
  );
// TODO :: Check when API is ready.

export const DeleteOrderStatusCodeSeqId = async (id: number) =>
  axios.delete(
    SetupUrlConstants.REMOVE_ORDER_STATUS_CODE_SEQ + id,
    HeaderConfig()
  );

export const ActivateOrderStatusCodeSeqId = async (id: number) =>
  axios.put(
    SetupUrlConstants.ACTIVATE_ORDER_STATUS_CODE_SEQ + id,
    {},
    HeaderConfig()
  );

export const getSourceTableDropdownData = async () => {
  return axios.get(SetupUrlConstants.GET_SOURCE_TABLE_DROPDOWN, HeaderConfig());
};

export const GetAllOrderGroupCodeStatus = async (
  viewDeactivatedOrderStatusCodeSeq: boolean,
  params?: TableQueryParamsDTO,
  filters?: string
) =>
  axios.get(SetupUrlConstants.GET_ALL_ORDER_GROUP_STATUS_CODE_WITH_GRID, {
    params: {
      showDeleted: viewDeactivatedOrderStatusCodeSeq,
      filters,
      ...params,
    },
    ...HeaderConfig(),
  });

export const DeleteOrderGroupStatusCode = async (id: number) =>
  axios.delete(
    SetupUrlConstants.REMOVE_ORDER_GROUP_STATUS_CODE + id,
    HeaderConfig()
  );

export const ActivateOrderGroupStatusCode = async (id: number) =>
  axios.put(
    SetupUrlConstants.ACTIVATE_ORDER_GROUP_STATUS_CODE + id,
    {},
    HeaderConfig()
  );

export const EditOrderGroupStatusCode = (data: any) => {
  const url = SetupUrlConstants.UPDATE_ORDER_GROUP_STATUS_CODE;
  return axios.put<any>(url, data, HeaderConfig());
};

export const AddNewOrderGroupStatusCode = (data: any) => {
  const url = SetupUrlConstants.ADD_NEW_ORDER_GROUP_STATUS_CODE;
  return axios.post<any>(url, data, HeaderConfig());
};

export const GetOrderGroupStatusCodeById = async (id: number) =>
  axios.get(
    SetupUrlConstants.GET_ORDER_GROUP_STATUS_CODE_BY_ID + id,
    HeaderConfig()
  );

export const GetOrderTypeDropdown = async () =>
  axios.get(SetupUrlConstants.ORDER_TYPE_DROPDOWN, HeaderConfig());

export const GetShippingModeDropdown = async () =>
  axios.get(SetupUrlConstants.SHIPPING_MODE_DROPDOWN, HeaderConfig());

export const GetOrderJobTypeDropdown = async () =>
  axios.get(SetupUrlConstants.ORDER_JOB_TYPE_DROPDOWN, HeaderConfig());

export const GetOrderServiceTypeDropdown = async () =>
  axios.get(SetupUrlConstants.ORDER_SERVICE_TYPE_DROPDOWN, HeaderConfig());

export const GetOrderStatusCodeSeqById = async (id: number) =>
  axios.get(
    SetupUrlConstants.GET_ALL_ORDER_STATUS_CODE_SEQ_BY_ID + id,
    HeaderConfig()
  );

export const EditOrderStatusCodeSeq = (data: any) => {
  const url = SetupUrlConstants.UPDATE_ORDER_STATUS_CODE_SEQ;
  return axios.put<any>(url, data, HeaderConfig());
};

export const AddNewOrderStatusCodeSeq = (data: any) => {
  const url = SetupUrlConstants.ADD_NEW_ORDER_STATUS_CODE_SEQ;
  return axios.post<any>(url, data, HeaderConfig());
};

export const GetOrderStatusCodeGroupDropdown = () => {
  return axios.get(
    SetupUrlConstants.GET_ORDER_STATUS_CODE_GROUP_DROPDOWN,
    HeaderConfig()
  );
};

export const GetToOrderStatusCodeDropdown = () => {
  return axios.get(
    SetupUrlConstants.GET_TO_ORDER_STATUS_CODE_DROPDOW,
    HeaderConfig()
  );
};

export const GetTransitionTypeDropdown = () => {
  return axios.get(
    SetupUrlConstants.GET_TRANSITION_TYPE_DROP_DOWN,
    HeaderConfig()
  );
};

export const GetJourneyStatusDropdown = () => {
  return axios.get(
    SetupUrlConstants.GET_JOURNEY_STATUS_DROP_DOWN,
    HeaderConfig()
  );
};

export const getAllRefundReasonDataWithGrid = async (
  viewDeactivatedRecords: boolean,
  params?: TableQueryParamsDTO,
  filter?: string
) =>
  axios.get(SetupUrlConstants.GET_ALL_REFUND_REASON_WITH_GRID, {
    params: {
      showDeleted: viewDeactivatedRecords,
      ...params,
      filters: filter,
    },
    ...HeaderConfig(),
  });

export const getRefundReasonTypeById = async (id: number) =>
  axios.get(
    SetupUrlConstants.GET_REFUND_REASON_BY_ID.replace("{id}", id.toString()),
    HeaderConfig()
  );

export const AddNewRefundReason = (data: FormDataRefundReasonSetupDTO) => {
  const url = SetupUrlConstants.ADD_NEW_REFUND_REASON;
  return axios.post<FormDataRefundReasonSetupDTO>(url, data, HeaderConfig());
};

export const EditRefundReason = (data: FormDataRefundReasonSetupDTO) => {
  const url = SetupUrlConstants.UPDATE_REFUND_REASON;
  return axios.put<FormDataRefundReasonSetupDTO>(url, data, HeaderConfig());
};

export const deleteRefundReasonById = async (id: number) =>
  axios.delete(
    SetupUrlConstants.ORDER_SETUP_REMOVE_REFUND_REASON.replace(
      "{id}",
      id.toString()
    ),
    HeaderConfig()
  );

export const ActivateRefundReason = async (id: number) =>
  axios.put(
    SetupUrlConstants.ORDER_SETUP_ACTIVATE_REFUND_REASON.replace(
      "{id}",
      id.toString()
    ),
    {},
    HeaderConfig()
  );

export const getAllProductTypeDataWithGrid = async (
  viewDeactivatedLabTypes: boolean,
  params?: TableQueryParamsDTO,
  filter?: string
) =>
  axios.get(SetupUrlConstants.GET_ALL_PRODUCT_TYPE_WITH_GRID, {
    params: {
      showDeleted: viewDeactivatedLabTypes,
      ...params,
      filters: filter,
    },
    ...HeaderConfig(),
  });

export const EditProductTypeData = (data: FormDataProductTypeSetupDTO) => {
  const url = SetupUrlConstants.UPDATE_PRODUCT_TYPE;
  return axios.put<FormDataProductTypeSetupDTO>(url, data, HeaderConfig());
};

export const getAllPromiseDayWithGrid = async (
  viewDeactivatedPromiseDay: boolean,
  params?: TableQueryParamsDTO,
  filter?: string
) => {
  return axios.get(SetupUrlConstants.GET_ALL_PROMISE_DAY_WITH_GRID, {
    params: {
      showDeleted: viewDeactivatedPromiseDay,
      ...params,
      filters: filter,
    },
    ...HeaderConfig(),
  });
};

export const getPromiseDayById = async (id: number) =>
  axios.get(
    SetupUrlConstants.GET_PROMISEDAY_BY_ID.replace("{id}", id.toString()),
    HeaderConfig()
  );

export const AddPromiseDayData = (data: FormDataPromiseDaySetupDTO) => {
  const url = SetupUrlConstants.ADD_NEW_PROMISE_DAY;
  return axios.post<FormDataPromiseDaySetupDTO>(url, data, HeaderConfig());
};

export const UpdatePromiseDayData = (data: FormDataPromiseDaySetupDTO) => {
  const url = SetupUrlConstants.UPDATE_PROMISE_DAY;
  return axios.put<FormDataPromiseDaySetupDTO>(url, data, HeaderConfig());
};

export const DeletePromiseDayData = (id: number) =>
  axios.delete(
    SetupUrlConstants.DELETE_PROMISE_DAY.replace("{id}", id.toString()),
    HeaderConfig()
  );

export const ActivatePromiseDayData = async (id: number) =>
  axios.put(
    SetupUrlConstants.ACTIVATE_PROMISE_DAY.replace("{id}", id.toString()),
    {},
    HeaderConfig()
  );

export const GetProductTypeDropdown = () => {
  return axios.get(SetupUrlConstants.GET_PRODUCT_TYPE_DROPDOWN, HeaderConfig());
};

export const GetManufacturerDropdown = (filterText: string) => {
  return axios.get(
    SetupUrlConstants.GET_MANUFACTURER_DROPDOWN.replace(
      "{filterText}",
      filterText
    ),
    HeaderConfig()
  );
};

export const GetCLSubBrandDropdown = () => {
  return axios.get(SetupUrlConstants.GET_JOB_HUB_RULE_LAB_TYPE, HeaderConfig());
};

export const GetProductGroupDropdown = () => {
  return axios.get(
    SetupUrlConstants.GET_PRODUCT_GROUP_DROPDOWN_1,
    HeaderConfig()
  );
};

export const GetProductVariantDropdown = (
  productTypeId: number,
  text: string
) => {
  return axios.get(
    SetupUrlConstants.GET_PRODUCT_VARIANT_DROPDOWN.replace(
      "{0}",
      productTypeId.toString()
    ).replace("{1}", text),
    HeaderConfig()
  );
};

export const GetDistributionCenterDropdown = () => {
  return axios.get(
    SetupUrlConstants.GET_DISCTRIBUTION_CENTER_DROPDOWN,
    HeaderConfig()
  );
};

export const GetMasterProductDropdown = (
  productTypeId: number,
  text: string
) => {
  return axios.get(
    SetupUrlConstants.GET_MASTER_PRODUCT_DROPDOWN.replace(
      "{1}",
      productTypeId.toString()
    ).replace("{0}", text),
    HeaderConfig()
  );
};

export const GetPromiseDayCLSubBrandDropdown = (text: string) => {
  return axios.get(
    SetupUrlConstants.GET_CL_SUB_BRAND_DROPDOWN.replace("{0}", text),
    HeaderConfig()
  );
};
