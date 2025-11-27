import dynamic from "next/dynamic";
import React, {
  FunctionComponent,
  MouseEvent,
  useEffect,
  useState,
} from "react";

import { Box, AlertColor } from "@mui/material";

import style from "./OperationCommand.module.scss";

import {
  TableFilterDTO,
} from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import {
  AppEvents,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { OperationProcessTableHeader } from "@/constants/Operation_Process.constants";

import { Order } from "@/types/baseInput.types";
import {
  GetAllDropDownAction,
  GetAllJobSheets,
  GetDataForOperationCommandCenter,
  GetFilterDateMasterLookup,
  GetLensAndFrameDetails,
  GetProximityJobs,
  GetReceiptByStoreId,
  GetShippingAddressForOrder,
  GethourlyCashData,
} from "@/service/getDataForOperationCommandCenter";

import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import {
  DropDownActionDTO,
  LensAndFrameDataDTO,
  OCCShippingAddress,
  OCCShippingAddressForm,
  OperationProcessType,
  SelectedStoreDTO,
} from "@/types/operationProcess.types";

import { useRouter } from "next/router";
import EditMountModal from "./modals/EditMount";
import SKUDamageLens from "./modals/SKUDamageLens";
import ProximityModal from "./modals/ProximityModal";
import ScanAndVerifyStock from "./modals/ScanAndVerifyStock";
import TransferModal from "./modals/TransferModal";
import AdjustInventory from "./modals/AdjustInventory";
import JobModal from "./modals/JobModal";
import TraceModal from "./modals/TraceModal";
import usePermission from "@root/host/src/hooks/usePermission";
import { Permission } from "@/constants/OperationComandCenter-permission.constants";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { useSnackBar } from "@/context/SnackbarContext";
import StatusModal from "./modals/StatusModal";
import StatusHistory from "./modals/StatusHistory";
import OperationCommandCustomFilters from "./OperationCommandCustomFilters";
import { OperationCommandSearchForm } from "@/types/closing.types";
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";
import OperationCommandTableContainer from "./OperationCommandTableContainer";
import OperationCommandSubHeader from "./OperationCommandSubHeader";
import { FormProvider, useForm } from "react-hook-form";
import { RXI_Permission } from "@/constants/rxiLogs.permission";
import {
  AllJobSheetProps,
  ContactRemakeExchangeModalType,
  getAllJobSheetDTO,
} from "@root/patient/src/types/orderTab.types";
import { ALertModalOverviewProps } from "@root/patient/src/types/Patient.types";
import { OrderHistoryReceiptDTO } from "@root/patient/src/types/MyAccount.types";
import { PaperCaptureModalDTO } from "@root/patient/src/types/paperCapture.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { orderTypeCode } from "@root/host/src/constants/order-common.constant";
import ChangeShippingModel from "./modals/ChangeShippingModel";

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as FunctionComponent<TableFilterDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as FunctionComponent<CustomTablePaginationDTO>;
const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const JobSheet = dynamic(() => import("patient/JobSheet"), {
  ssr: false,
}) as React.FunctionComponent<any>;

const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as FunctionComponent<ConfirmationModalProps>;

const ContactRemakeExchangeModal = dynamic(
  () => import("patient/ContactRemakeExchangeModal"),
  {
    ssr: false,
  }
) as React.FunctionComponent<ContactRemakeExchangeModalType>;
const PaperCaptureModal = dynamic(() => import("patient/PaperCaptureModal"), {
  ssr: false,
}) as React.FunctionComponent<PaperCaptureModalDTO>;

const PaymentsModal = dynamic(() => import("patient/PaymentModal"), {
  ssr: false,
}) as React.FunctionComponent<{
  open: boolean;
  id: number;
  closeModal: () => void;
  setLoading: (loading: boolean) => void;
  handleShowMsg: (msg: string, err: boolean) => void;
}>;

const RefundModal = dynamic(() => import("patient/RefundModal"), {
  ssr: false,
}) as React.FunctionComponent<{
  open: boolean;
  id: number;
  closeModal: () => void;
  setLoading: (loading: boolean) => void;
  handleShowMsg: (msg: string, err: boolean) => void;
}>;
const AlertModal = dynamic(() => import("patient/AlertModal"), {
  ssr: false,
}) as React.FunctionComponent<ALertModalOverviewProps>;

const CheckoutConfirmationSkeleton = dynamic(
  () => import("host/CheckoutConfirmationSkeleton"),
  {
    ssr: false,
  }
) as FunctionComponent<any>;

const OrderHistoryReceipt = dynamic(
  () => import("patient/OrderHistoryReceipt"),
  { ssr: false, loading: () => <CheckoutConfirmationSkeleton /> }
) as React.FunctionComponent<OrderHistoryReceiptDTO>;

const AllJobSheet = dynamic(() => import("patient/AllJobSheet"), {
  ssr: false,
  loading: () => <CheckoutConfirmationSkeleton />,
}) as React.FunctionComponent<AllJobSheetProps>;

const OperationCommandContent = () => {
  const { tabs, page } = usePermission({
    TABS: [],
    PAGE: Permission.OPERATION_COMMAND_CENTER.PAGE,
  });
  // INFO : permission to view net sales
  const [canGetNetSales ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.OPERATION_COMMAND_CENTER.NET_SALES,
    })
  ) as boolean[];
  const [isNetSalesEnabled, setIsNetSalesEnabled] = useState<boolean>(false);

  const [defaultDateFilterCode, setDefaultDateFilterCode] = useState('2W');
  const [occDataLoading, setOccDataLoading] = useState(true);
  const [createdByEmployee, setCreatedByEmployee] = useState<number>()
  const router = useRouter();
  const { showSnackBar } = useSnackBar();
  const isCDCChange = useAppSelector((state) => state.cdcView.data.isCDCView);
  const [isEditMount, isPrint, isRXIDownload] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.OPERATION_COMMAND_CENTER.ACTION_BTN,
    })
  ) as boolean[];

  const [isJobTransferModal, isJobTraceModal] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.OPERATION_COMMAND_CENTER.TRANSFER_MODAL,
    })
  ) as boolean[];
  const [
    isRefundPermission,
    isReceiptPermission,
    paymentOrderGroup,
    paymentDetails,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.OPERATION_COMMAND_CENTER.ORDER_GROUP,
    })
  ) as boolean[];
  const [canViewReceipt, canPrintReceipt] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.OPERATION_COMMAND_CENTER.RECEIPTS,
    })
  ) as boolean[];
  const [isAlert] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.OPERATION_COMMAND_CENTER.ALERTS,
    })
  ) as boolean[];
  const [canViewRX] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.OPERATION_COMMAND_CENTER.PAPER_CAPTURE,
    })
  ) as boolean[];

  const [pendingStoreLabAction, setPendingStoreLabAction] = useState<
    DropDownActionDTO[]
  >([]);
  const [storeLabAction, setStoreLabAction] = useState<DropDownActionDTO[]>([]);
  const [orderStatusAction, setOrderStatusAction] = useState<
    DropDownActionDTO[]
  >([]);
  const [gridCount, setGridCount] = useState<number>(0);
  const [pageNo, setPageNo] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(15);
  const [order, setOrder] = useState<Order>("asc");
  const [orderBy, setOrderBy] = useState<string>("");
  const [modalOpen, setModalOpen] = React.useState(false);
  const [paperCaptureModalOpen, setPaperCaptureModalOpen] = React.useState<{
    id: null | string;
  }>({ id: null });
  const [damageLensModalOpen, setDamageLensModalOpen] = React.useState(false);
  const [proximityModalOpen, setProximityModalOpen] = React.useState(false);
  const [transferModalOpen, setTransferModalOpen] = React.useState(false);
  const [jobModalOpen, setJobModalOpen] = React.useState(false);
  const [statusModalOpen, setStatusModalOpen] = React.useState(false);
  const [statusHistoryModalOpen, setStatusHistoryModalOpen] =
    React.useState(false);
  const [isShowRXIBtn] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: RXI_Permission.RXI_GRID_PAGE,
    })
  ) as boolean[];
  const [paymentsModal, setPaymentsModal] = React.useState({
    open: false,
    id: -1,
  });
  const [refundModal, setRefundModal] = React.useState({
    open: false,
    id: -1,
  });

  const [traceModalOpen, setTraceModalOpen] = React.useState(false);
  const [incomingProximityModalOpen, setIncomingProximityModalOpen] =
    React.useState(false);
  const [editMountModalOpen, setEditMountModalOpen] = React.useState(false);
  const [gridData, setGridData] = useState<OperationProcessType[]>([]);
  const [lensFrameDetails, setLensFrameDetails] =
    useState<LensAndFrameDataDTO | null>(null);
  const [dateFilters, setDateFilters] = useState<DropDownActionDTO[]>([]);
  const [selectedData, setSelectedData] = useState<OperationProcessType | null>(
    null
  );
  const [orderNumber, setOrderNumber] = React.useState("");
  const [selectedStore, setSelectedStore] = React.useState<string | null>("");
  const [customFilterData, setCustomFilterData] = useState<
    OperationCommandSearchForm | undefined
  >(undefined);

  const [filters, setFilters] = useState("");
  const [pendingWebOrders, setPendingWebOrders] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [jobDataCount, setJobDataCount] = useState<number>(0);
  const [openAlert, setOpenAlert] = React.useState(false);
  const [viewReceipt, setViewReceipt] = React.useState(false);
  const [orderReceiptData, setOrderReceiptData] = React.useState<any>({});
  const [showPrintButton, setShowPrintButton] = React.useState(false);
  const [viewJobSheetModal, setViewJobSheetModal] = React.useState(false);
  const [allJobSheetData, setAllJobSheetData] = React.useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [netSales, setNetSales] = useState<string | null>(null);
  const [filterbySearchTerm, setFilterBySearchTerm] = useState(false);
  const [viewFromDate, setViewFromDate] = useState<string>("");
  const [viewToDate, setViewToDate] = useState<string>("");
  const [showDateRange, setShowDateRange] = useState(false);
  const [resetDisabled, setResetDisabled] = useState(false)

  const [selectedOrderStatus, setSelectedOrderStatus] = useState<
    DropDownActionDTO[]
  >([]);
  const [remakeExchangeModal, setRemakeExchangeModal] =
    React.useState<boolean>(false);
  const [showRemkaeExchangeModal, setShowRemkaeExchangeModal] =
    React.useState<boolean>(false);

  const [changeShippingModeModelOpen, setChangeShippingModeModalOpen] =
    useState(false);

  const [shippingAddressForm, setShippingAddressForm] =
    useState<OCCShippingAddressForm | null>(null);

  const [isModalEditible, setIsModalEditible] = React.useState<boolean>(false);
  const handleShowMsg = (msg: string, err: boolean) => {
    showSnackBar(
      msg,
      err
        ? (SNACKBAR_COLOR_TYPE.ERROR as AlertColor)
        : (SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor)
    );
  };
  const handleRXIconClick = (id: string, isEditible: boolean) => {
    setPaperCaptureModalOpen({ id: id });
    setIsModalEditible(isEditible);
  };

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(OperationProcessTableHeader, (filterText) => {
      setPageNo(0);
      setFilters(filterText);
    });

  const onViewReceipt = async (
    orderGroupId: number,

    showPrintButton: boolean
  ) => {
    GetReceiptByStoreId(orderGroupId)
      .then((response) => {
        if (response?.status === 200) {
          const result = response?.data?.Result;
          setOrderReceiptData(result);
          setViewReceipt(true);
          setShowPrintButton(showPrintButton);
        }
      })

      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  function handlePrintAllJobSheet(OrderGroupId: number): void {
    const payload: getAllJobSheetDTO = {
      OrderGroupId: OrderGroupId,
    };

    GetAllJobSheets(payload)
      .then((res) => {
        const { data } = res;

        setAllJobSheetData(data.Result);

        if (data.Result.length > 0) {
          setViewJobSheetModal(true);
        } else {
          showSnackBar(
            "No job sheet found for this order",
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        }
      })

      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,

          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  }

  const occFilterForm = useForm<OperationCommandSearchForm>({
    mode: "all",
    defaultValues: {
      searchTerm: "",
      viewFromDate: "",
      viewToDate: "",
      orderStatusActionValue: [],
      storeLabActionValue: "",
      pendingStoreLabActionValue: "",
      dateFilterCode: "",
      createdByEmployee: undefined,
    },
    reValidateMode: "onChange",
  });


  useEffect(() => {
    if (createdByEmployee) {
      occFilterForm.setValue('createdByEmployee', createdByEmployee)
      occFilterForm.trigger('createdByEmployee')
    }
  }, [createdByEmployee])

  const handleRequestSort = (event: MouseEvent<unknown>, property: string) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPageNo(0);
    setRowsPerPage(rowsPerPage);
  };

  const getProximityTable = () => {
    const store: SelectedStoreDTO = JSON.parse(
      localStorage.getItem("selectedStore") as string
    );
    if (store) {
      GetProximityJobs(store.Id.toString(), undefined, undefined)
        .then((res) => {
          const data = res?.data?.Result;
          setJobDataCount(Number(data?.RowCount));
        })
        .catch((error) => {
          if (error.response.status === 404) {
            setJobDataCount(0);
          }
        });
    }
  };

  const getSelectedStoreData = () => {
    const store: SelectedStoreDTO = JSON.parse(
      localStorage.getItem("selectedStore") as string
    );
    return store;
  };

  /**
   *  Generate FormDate and ToDate based on filters
   * @param searchData
   * @returns
   */
  const getGridDateRange = (searchData?: OperationCommandSearchForm) => {
    if (
      searchData?.searchTerm ||
      searchData?.orderStatusActionValue ||
      searchData?.pendingStoreLabActionValue ||
      searchData?.storeLabActionValue ||
      filters
    ) {
      return {
        fromDate: searchData?.viewFromDate || null,
        toDate: searchData?.viewToDate || null,
      };
    } else if (searchData?.viewFromDate && searchData?.viewToDate) {
      return {
        fromDate: searchData?.viewFromDate || null,
        toDate: searchData?.viewToDate || null,
      };
    } else {
      return { fromDate: null, toDate: null };
    }
  };

  const getDateFilterCode = () => {
    return occFilterForm.getValues("dateFilterCode");
  };

  const getHourlyCashCollectedData = (
    storeId: string,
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
    endDate?: string
  ) => {
    if(!canGetNetSales || !isNetSalesEnabled) {
      setNetSales(null)
      return
    }
    setIsLoading(true)
    setResetDisabled(true)
    GethourlyCashData(
      storeId,
      filters,
      isCDC,
      searchText,
      orderStatus,
      storeLab,
      pendingStoreLabActionCode,
      isPendingWebOrders,
      ProximityJobs,
      dateFilterCode,
      startDate,
      endDate
    )
      .then((res) => {
        setResetDisabled(false)
        const data = res?.data;
        setNetSales(data.Result);
        setIsLoading(false);
      })
      .catch((error) => {
        setResetDisabled(false)
        setIsLoading(false);
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useNonInitialEffect(() => {
    const isCDCUser = localStorage.getItem("isCDCUser");
    const ProximityJobs: boolean = Boolean(router?.query?.proximityJobs);
    const url = new URL(window.location.href).pathname.split("/")[2];
    const isPendingWebOrders = url === "pending-web-orders" || pendingWebOrders;
    const orderStatusData = customFilterData?.orderStatusActionValue
      ? customFilterData?.orderStatusActionValue.length > 1
        ? customFilterData?.orderStatusActionValue.join(",")
        : `${customFilterData?.orderStatusActionValue[0] || ""}`
      : undefined;
    let tableFilter = ""
    if (createdByEmployee) {
      tableFilter = `CreatedByUserId:eq:${createdByEmployee}`
    }
    let isCDCChangeLocal = isCDCUser === '1'
    if ( (isCDCChange === isCDCChangeLocal) && dateFilters.length && 
    ((occFilterForm.getValues("dateFilterCode") === 'CD' && occFilterForm.getValues("viewFromDate") && occFilterForm.getValues("viewToDate")) 
    || occFilterForm.getValues("dateFilterCode") !== 'CD')) {
      getHourlyCashCollectedData(
        isCDCUser === "1" ? "0" : getSelectedStoreData()?.Id.toString(),
        tableFilter,
        isCDCUser === "1" ? true : undefined,
        customFilterData?.searchTerm ? customFilterData.searchTerm : undefined,
        orderStatusData,
        customFilterData?.storeLabActionValue
          ? customFilterData?.storeLabActionValue
          : undefined,
        customFilterData?.pendingStoreLabActionValue
          ? customFilterData?.pendingStoreLabActionValue
          : undefined,
        isPendingWebOrders ? isPendingWebOrders : undefined,
        ProximityJobs ? ProximityJobs : undefined,
        getDateFilterCode(),
        getGridDateRange(customFilterData).fromDate || undefined,
        getGridDateRange(customFilterData).toDate || undefined
      );
    } else {
      setNetSales(null)
    }

  }, [customFilterData, 
    pendingWebOrders, router.query, 
    isPageLoading,isCDCChange,
    dateFilters, isNetSalesEnabled])

  /**
   *  get OCC table data based on filter
   * @param searchData
   */
  const getOCCTableData = (
    searchData?: OperationCommandSearchForm,
    handleBySearchTerm?: boolean
  ) => {
    setResetDisabled(true)
    const params = tableQueryParams(pageNo, rowsPerPage, order, orderBy);
    const ProximityJobs: boolean = Boolean(router?.query?.proximityJobs);
    const url = new URL(window.location.href).pathname.split("/")[2];
    const isPendingWebOrders = url === "pending-web-orders" || pendingWebOrders;
    const orderStatusData = searchData?.orderStatusActionValue
      ? searchData?.orderStatusActionValue.length > 1
        ? searchData?.orderStatusActionValue.join(",")
        : `${searchData?.orderStatusActionValue[0] || ""}`
      : undefined;
    const isCDCUser = localStorage.getItem("isCDCUser");
    setOccDataLoading(true);
    let tableFilter = filters
    if (createdByEmployee) {
      tableFilter = filters ? filters + `,CreatedByUserId:eq:${createdByEmployee}` : `CreatedByUserId:eq:${createdByEmployee}`
    }
    GetDataForOperationCommandCenter(
      isCDCUser === "1" ? "0" : getSelectedStoreData()?.Id.toString(),
      tableFilter || "",
      params,
      isCDCUser === "1" ? true : undefined,
      searchData?.searchTerm ? searchData.searchTerm : undefined,
      orderStatusData,
      searchData?.storeLabActionValue
        ? searchData?.storeLabActionValue
        : undefined,
      searchData?.pendingStoreLabActionValue
        ? searchData?.pendingStoreLabActionValue
        : undefined,
      isPendingWebOrders ? isPendingWebOrders : undefined,
      ProximityJobs ? ProximityJobs : undefined,
      handleBySearchTerm ? undefined : getDateFilterCode(),
      getGridDateRange(searchData).fromDate || undefined,
      getGridDateRange(searchData).toDate || undefined
    )
      .then((res) => {
        setResetDisabled(false)
        const data = res?.data?.Result;
        setGridData(data?.Results);
        setGridCount(Number(data?.RowCount));
        setOccDataLoading(false);
      })
      .catch((error) => {
        setResetDisabled(false)
        setOccDataLoading(false);
        if (error.response.status === 404) {
          setGridData([]);
          setGridCount(0);
        } else {
          showSnackBar(
            error.response
              ? error.response.data.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        }
      });
  };

  useNonInitialEffect(() => {
    if (filterbySearchTerm) {
      handleSearchByTerm(occFilterForm.getValues("searchTerm"));
    } else {
      if (dateFilters.length && 
        ((occFilterForm.getValues("dateFilterCode") === 'CD' && occFilterForm.getValues("viewFromDate") && occFilterForm.getValues("viewToDate")) 
        || occFilterForm.getValues("dateFilterCode") !== 'CD')) {
        getOCCTableData(customFilterData);
      } else {
        setGridData([]);
        setGridCount(0);
        setOccDataLoading(false);
      }
    }
  }, [
    pageNo,
    rowsPerPage,
    order,
    orderBy,
    filters,
    isPageLoading,
    router.query,
    customFilterData,
    dateFilters,
    defaultDateFilterCode
  ]);

  /**
   * get all OCC filter dropdown data
   */
  const getDropDownAction = () => {
    GetAllDropDownAction()
      .then((res) => {
        const data = res?.data?.Result;
        setPendingStoreLabAction(data?.pendingStoreLabActions || []);
        setStoreLabAction(data?.storeLabActions || []);
        setOrderStatusAction(data?.orderStatuses || []);
      })
      .catch((err) => {
        showSnackBar(
          err.response.data.Error.Message
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getLensAndFrameDetails = (orderId: string) => {
    GetLensAndFrameDetails(orderId)
      .then((res) => {
        const data = res?.data?.Result;
        setLensFrameDetails(data);
      })
      .catch((err) => {
        showSnackBar(
          err.response.data.Error.Message
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleCloseJobSheet = () => {
    setOrderNumber("");
    setSelectedData(null);
  };

  const resetForm = () => {
    occFilterForm.resetField("searchTerm");
    occFilterForm.resetField("orderStatusActionValue");
    occFilterForm.resetField("storeLabActionValue");
    occFilterForm.resetField("pendingStoreLabActionValue");
    occFilterForm.setValue("viewFromDate", "");
    occFilterForm.trigger("viewFromDate");
    occFilterForm.setValue("viewToDate", "");
    occFilterForm.trigger("viewToDate");
    occFilterForm.setValue(
      "dateFilterCode",
      dateFilters.find((dateFilter) => dateFilter.Code === defaultDateFilterCode)?.Code || ""
    );
    occFilterForm.trigger("dateFilterCode");
    setShowDateRange(defaultDateFilterCode === 'CD');
  };

  const handleClear = () => {
    resetForm();
    setCreatedByEmployee(undefined);
    setSelectedOrderStatus([]);
    occFilterForm.trigger("orderStatusActionValue");
    setPageNo(0);
    setRowsPerPage(15);
    const defaultFilterData = {
      searchTerm: "",
      viewFromDate: "",
      viewToDate: "",
      orderStatusActionValue: [],
      storeLabActionValue: "",
      pendingStoreLabActionValue: "",
      dateFilterCode:
        dateFilters.find((dateFilter) => dateFilter.Code === defaultDateFilterCode)?.Code || "",
      createdByEmployee: undefined
    };
    if (customFilterData) {
      setCustomFilterData(defaultFilterData);
    } else {
      getOCCTableData(defaultFilterData);
    }
  };
  /**
   * reset table in cdc view without creating multiple call
   */
  const handleCDCClear = () => {
    resetForm();
    setCreatedByEmployee(undefined);
    setSelectedOrderStatus([]);
    occFilterForm.trigger("orderStatusActionValue");
    setPageNo(0);
    setRowsPerPage(15);
    const defaultFilterData = {
      searchTerm: "",
      viewFromDate: "",
      viewToDate: "",
      orderStatusActionValue: [],
      storeLabActionValue: "",
      pendingStoreLabActionValue: "",
      dateFilterCode:
        dateFilters.find((dateFilter) => dateFilter.Code === defaultDateFilterCode)?.Code || "",
      createdByEmployee: undefined
    };
    if (customFilterData) {
      setCustomFilterData(defaultFilterData);
    }
  };

  const handleReload = (isProximity?: boolean) => {
    getOCCTableData(customFilterData);
    if (isProximity) {
      getProximityTable();
    }
  };

  const handleSearchByTerm = (searchData: string) => {
    const defaultSearchData = {
      searchTerm: searchData,
      viewFromDate: "",
      viewToDate: "",
      orderStatusActionValue: [],
      storeLabActionValue: "",
      pendingStoreLabActionValue: "",
      dateFilterCode: "",
      createdByEmployee: undefined
    }
    const url = new URL(window.location.href).pathname.split("/")[2];
    const isPendingWebOrders = url === "pending-web-orders" || pendingWebOrders;
    const ProximityJobs: boolean = Boolean(router?.query?.proximityJobs);
    const isCDCUser = localStorage.getItem("isCDCUser");
    let tableFilter = ""
    if (createdByEmployee) {
      tableFilter = filters ? filters + `,CreatedByUserId:eq:${createdByEmployee}` : `CreatedByUserId:eq:${createdByEmployee}`
    }
    const orderStatusData = defaultSearchData?.orderStatusActionValue
      ? defaultSearchData?.orderStatusActionValue.length > 1
        ? defaultSearchData?.orderStatusActionValue.join(",")
        : `${defaultSearchData?.orderStatusActionValue[0] || ""}`
      : undefined;

    getOCCTableData(
      defaultSearchData,
      true
    );

    getHourlyCashCollectedData(
      isCDCUser === "1" ? "0" : getSelectedStoreData()?.Id.toString(),
      tableFilter,
      isCDCUser === "1" ? true : undefined,
      defaultSearchData?.searchTerm ? defaultSearchData.searchTerm : undefined,
      orderStatusData,
      defaultSearchData?.storeLabActionValue
        ? defaultSearchData?.storeLabActionValue
        : undefined,
      defaultSearchData?.pendingStoreLabActionValue
        ? defaultSearchData?.pendingStoreLabActionValue
        : undefined,
      isPendingWebOrders ? isPendingWebOrders : undefined,
      ProximityJobs ? ProximityJobs : undefined,
      undefined,
      getGridDateRange(defaultSearchData).fromDate || undefined,
      getGridDateRange(defaultSearchData).toDate || undefined
    );
  };

  const handleSearchTermClear = () => {
    setFilterBySearchTerm(false);
    getOCCTableData(customFilterData);
  };

  useEffect(() => {
    if (isCDCChange && dateFilters.length) {
      handleCDCClear()
      getProximityTable();
    }
  }, [isCDCChange, dateFilters]);


  const handleStoreChange = () => {
    resetForm();
    setCreatedByEmployee(undefined);
    setSelectedOrderStatus([]);
    occFilterForm.trigger("orderStatusActionValue");
    setPageNo(0);
    setRowsPerPage(15);
    setCustomFilterData({
      searchTerm: "",
      viewFromDate: "",
      viewToDate: "",
      orderStatusActionValue: [],
      storeLabActionValue: "",
      pendingStoreLabActionValue: "",
      dateFilterCode:
        dateFilters.find((dateFilter) => dateFilter.Code === defaultDateFilterCode)?.Code || "",
      createdByEmployee: undefined
    });
    getProximityTable();
  };

  const getDateFilterDropDownOptions = () => {
    GetFilterDateMasterLookup()
      .then((resp: any) => {
        const data = resp.data.Result as DropDownActionDTO[];
        setDateFilters(resp.data.Result);
        if (resp.data.Result) {
          const selectedFilterCode = data.find(
            (dateFilter) => dateFilter.IsDefault
          );
          setDefaultDateFilterCode(selectedFilterCode?.Code || data[0].Code)

          
          occFilterForm.setValue(
            "dateFilterCode",
            selectedFilterCode?.Code || data[0].Code
          );
          occFilterForm.trigger('dateFilterCode')
        }
      })
      .catch((err) => {
        showSnackBar(
          err.response.data.Error.Message
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    window.addEventListener(AppEvents.STORE_CHANGE, handleStoreChange);

    return () => {
      window.removeEventListener(AppEvents.STORE_CHANGE, handleStoreChange);
    };
  }, [dateFilters]);

  useEffect(() => {
    getProximityTable();
    getDropDownAction();
    getDateFilterDropDownOptions();
    const url = new URL(window.location.href).pathname.split("/")[2];
    if (url === "pending-web-orders") {
      setPendingWebOrders(true);
    }
    setIsPageLoading(true);
  }, []);

  const getOrderTypeId = (orderType: string) => {
    let orderTypeId: number = 0;
    switch (orderType) {
      case "Spectacle":
        orderTypeId = orderTypeCode["SPECTACLE"].id;
        break;
      case "Contact Lens":
        orderTypeId = orderTypeCode["CONTACT"].id;
        break;
      case "Exam":
        orderTypeId = orderTypeCode["EXAM"].id;
        break;
      case "OTC":
        orderTypeId = orderTypeCode["OTC"].id;
        break;
      case "Loyalty Club":
        orderTypeId = orderTypeCode["LOYALTY_CLUB"].id;
        break;
      default:
        break;
    }
    return orderTypeId;
  };

  const handleClearFilter = () => {
    const formData = occFilterForm.getValues() as OperationCommandSearchForm;
    if (
      formData.searchTerm ||
      formData.orderStatusActionValue.length ||
      formData.pendingStoreLabActionValue ||
      formData.storeLabActionValue ||
      formData.viewFromDate ||
      formData.viewToDate ||
      createdByEmployee
    ) {
      setViewFromDate("");
      setViewToDate("");
      setFilterBySearchTerm(false);
      handleClear();
    } else if (
      formData.dateFilterCode &&
      occFilterForm.getFieldState("dateFilterCode").isDirty
    ) {
      setViewFromDate("");
      setViewToDate("");
      setFilterBySearchTerm(false);
      handleClear();
    } else {
      showSnackBar(
        ERROR_MESSAGE.FILTER_ERROR,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const getOrderDetails = (orderId: string) => {
    GetShippingAddressForOrder(orderId)
      .then((resp) => {
        const data = resp.data.Result as OCCShippingAddress;
        setShippingAddressForm({
          FirstName: data.FirstName,
          LastName: data.LastName,
          Email: data.Email,
          ZipCode: data.ZipCode,
          PhoneNumber: data.PhoneNumber,
          ShippingAddressLine1: data.ShippingAddressLine1,
          ShippingAddressLine2: data.ShippingAddressLine2,
          ShippingZipCode: data.ZipCode,
          ShippingCounty: data.ShippingCounty,
          ShippingCity: data.ShippingCity,
          ShippingStateCode: data.ShippingStateCode,
          ShippingCountryCode: data.ShippingCountryCode,
        });
      })
      .catch((err) => {
        showSnackBar(
          err.response.data.Error.Message
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    if (changeShippingModeModelOpen && selectedData?.Id) {
      getOrderDetails(selectedData?.Id.toString());
    }
  }, [changeShippingModeModelOpen]);

  const shouldOpenEditShippingModeModal = () => {
    return changeShippingModeModelOpen && selectedData && shippingAddressForm;
  };
  /**
   * Reset all filter sorting and pagination of occ
   */
  const resetOCC = () => {
    methods.reset()
    handleClearFilter()
  }

  return (
    page && (
      <div>
        <div>
          <div
            className={`cardSection ${style.operationCommandContentWrapper}`}
          >
            <OperationCommandSubHeader
              isCDCChange={isCDCChange}
              jobDataCount={jobDataCount}
              setIncomingProximityModalOpen={setIncomingProximityModalOpen}
              isShowRXIBtn={isShowRXIBtn}
              handleFormClear={handleClearFilter}
              netSales={netSales}
              setCreatedByEmployee={setCreatedByEmployee}
              createdByEmployee={createdByEmployee}
              resetDisable={resetDisabled}
              handleOCCReset={resetOCC}
              isNetSales= {isNetSalesEnabled}
              setIsNetSales={setIsNetSalesEnabled}
              canViewNetSales={canGetNetSales}
            />
            <FormProvider {...occFilterForm}>
              <OperationCommandCustomFilters
                pendingStoreLabAction={pendingStoreLabAction}
                orderStatusAction={orderStatusAction}
                storeLabAction={storeLabAction}
                handleBySearchTerm={(searchTerm) => {
                  setPageNo(0);
                  setOrder("asc");
                  setOrderBy("");
                  setFilterBySearchTerm(true);
                  handleSearchByTerm(searchTerm);
                } }
                handleSearchTermClear={handleSearchTermClear}
                handleSearch={(searchData) => {
                  setPageNo(0);
                  setOrder("asc");
                  setOrderBy("");
                  setFilterBySearchTerm(false);
                  setCustomFilterData(searchData);
                } }
                viewFromDate={viewFromDate}
                viewToDate={viewToDate}
                setViewFromDate={setViewFromDate}
                setViewToDate={setViewToDate}
                setSelectedOrderStatus={setSelectedOrderStatus}
                selectedOrderStatus={selectedOrderStatus}
                dateFilters={dateFilters}
                setShowDateRange={setShowDateRange}
                showDateRange={showDateRange} 
                isCDCChange={isCDCChange}/>
            </FormProvider>

            <Box sx={{ maxWidth: 1620, overflow: "hidden" }}>
              <div className="iris_table">
                <OperationCommandTableContainer
                  handleRequestSort={handleRequestSort}
                  orderBy={orderBy}
                  order={order}
                  handleFilterClick={methods.handleFilterClick}
                  gridData={gridData}
                  setStatusModalOpen={setStatusModalOpen}
                  isEditMount={isEditMount}
                  setEditMountModalOpen={setEditMountModalOpen}
                  setSelectedData={setSelectedData}
                  isJobTraceModal={isJobTraceModal}
                  isJobTransferModal={isJobTransferModal}
                  setJobModalOpen={setJobModalOpen}
                  setTraceModalOpen={setTraceModalOpen}
                  isPrint={isPrint}
                  setSelectedStore={setSelectedStore}
                  setOrderNumber={setOrderNumber}
                  loading={occDataLoading}
                  getLensAndFrameDetails={getLensAndFrameDetails}
                  setDamageLensModalOpen={setDamageLensModalOpen}
                  setModalOpen={setModalOpen}
                  onViewReceipt={onViewReceipt}
                  handlePrintAllJobSheet={handlePrintAllJobSheet}
                  setRefundModal={setRefundModal}
                  setPaymentsModal={setPaymentsModal}
                  setOpenAlert={setOpenAlert}
                  isRefundPermission={isRefundPermission}
                  paymentOrderGroup={paymentOrderGroup}
                  paymentDetails={paymentDetails}
                  canViewReceipt={canViewReceipt}
                  canPrintReceipt={canPrintReceipt}
                  isAlert={isAlert}
                  selectedData={selectedData}
                  setRemakeExchangeModal={setRemakeExchangeModal}
                  setChangeShippingModeModalOpen={
                    setChangeShippingModeModalOpen
                  }
                  handleRXIconClick={handleRXIconClick}
                  canViewRX={canViewRX}
                  handleHistory={() => setStatusHistoryModalOpen(true)}
                />
                <PrimaryModal
                  cstmStyle="operationCommandDamageLensModal"
                  modalOpen={modalOpen}
                  setModalOpen={setModalOpen}
                  modalInner={
                    <ScanAndVerifyStock
                      handleOpen={() => setModalOpen(false)}
                      handleProximity={() => {
                        setProximityModalOpen(true);
                        setModalOpen(false);
                      }}
                      handleLoading={(loading: boolean) => { }}
                      selectedOrder={selectedData}
                      lensAndFrameData={lensFrameDetails}
                      handleReload={handleReload}
                    />
                  }
                />
                <PrimaryModal
                  cstmStyle="operationCommandDamageLensModal"
                  modalOpen={damageLensModalOpen}
                  setModalOpen={setDamageLensModalOpen}
                  modalInner={
                    <SKUDamageLens
                      handleOpen={() => setDamageLensModalOpen(false)}
                      handleLoading={(loading: boolean) => { }}
                      selectedOrder={selectedData}
                      lensAndFrameData={lensFrameDetails}
                      handleReload={handleReload}
                    />
                  }
                />
                <PrimaryModal
                  cstmStyle="operationCommandSmallModal"
                  modalOpen={proximityModalOpen}
                  setModalOpen={setProximityModalOpen}
                  modalInner={
                    <AdjustInventory
                      handleOpen={() => {
                        setProximityModalOpen(false);
                        setModalOpen(true);
                      }}
                      handleLoading={(loading: boolean) => { }}
                      selectedOrder={selectedData}
                      lensAndFrameData={lensFrameDetails}
                      handleReload={() => {
                        handleReload();
                        getLensAndFrameDetails(
                          selectedData?.Id.toString() || ""
                        );
                      }}
                    />
                  }
                />
                <PrimaryModal
                  cstmStyle="operationCommandSmallModal"
                  modalOpen={transferModalOpen}
                  setModalOpen={setTransferModalOpen}
                  modalInner={
                    <TransferModal
                      showTransferJobButton={Boolean(
                        selectedData?.ShowTransferJobButton
                      )}
                      handleOpen={() => setTransferModalOpen(false)}
                      handleJob={() => {
                        setJobModalOpen(true);
                        setTransferModalOpen(false);
                      }}
                      handleTrace={() => {
                        setTraceModalOpen(true);
                        setTransferModalOpen(false);
                      }}
                    />
                  }
                />
                <PrimaryModal
                  cstmStyle="operationCommandDamageLensModal"
                  modalOpen={jobModalOpen}
                  setModalOpen={setJobModalOpen}
                  modalInner={
                    <JobModal
                      loading={isLoading}
                      handleOpen={() => setJobModalOpen(false)}
                      handleLoading={(loading: boolean) => {
                        setIsLoading(loading);
                      }}
                      selectedOrder={selectedData}
                      handleReload={handleReload}
                    />
                  }
                />
                <PrimaryModal
                  cstmStyle="operationCommandDamageLensModal"
                  modalOpen={traceModalOpen}
                  setModalOpen={setTraceModalOpen}
                  modalInner={
                    <TraceModal
                      handleOpen={() => setTraceModalOpen(false)}
                      handleLoading={(loading: boolean) => { }}
                      selectedOrder={selectedData}
                      handleReload={handleReload}
                    />
                  }
                />
                <PrimaryModal
                  cstmStyle="operationCommandDamageLensModal"
                  modalOpen={statusModalOpen}
                  setModalOpen={setStatusModalOpen}
                  modalInner={
                    <StatusModal
                      handleOpen={() => setStatusModalOpen(false)}
                      handleLoading={(loading: boolean) => { setIsLoading(loading) }}
                      selectedOrder={selectedData as any}
                      handleHistory={() => setStatusHistoryModalOpen(true)}
                      handleReload={handleReload}
                      handleShowMsg={handleShowMsg}
                    />
                  }
                />
                <PrimaryModal
                  cstmStyle="operationCommandHistoryModal"
                  modalOpen={statusHistoryModalOpen}
                  setModalOpen={setStatusHistoryModalOpen}
                  modalInner={
                    <StatusHistory
                      handleOpen={() => setStatusHistoryModalOpen(false)}
                      handleLoading={(loading: boolean) => { }}
                      selectedOrder={selectedData as any}
                      handleShowMsg={handleShowMsg}
                    />
                  }
                />
                <PrimaryModal
                  cstmStyle="operationCommandProximityModal"
                  modalOpen={incomingProximityModalOpen}
                  setModalOpen={setIncomingProximityModalOpen}
                  modalInner={
                    <ProximityModal
                      handleOpen={() => setIncomingProximityModalOpen(false)}
                      handleLoading={(loading: boolean) => { }}
                      handleReload={() => handleReload(true)}
                    />
                  }
                />
                <PrimaryModal
                  cstmStyle="operationCommandDamageLensModal"
                  modalOpen={editMountModalOpen}
                  setModalOpen={setEditMountModalOpen}
                  modalInner={
                    <EditMountModal
                      handleOpen={() => setEditMountModalOpen(false)}
                      handleLoading={(loading: boolean) => { }}
                      selectedOrder={selectedData}
                      handleReload={handleReload}
                    />
                  }
                />
                {viewReceipt && (
                  <PrimaryModal
                    modalOpen={viewReceipt}
                    modalInner={
                      <OrderHistoryReceipt
                        setViewReceipt={setViewReceipt}
                        data={orderReceiptData}
                        showPrintButton={showPrintButton}
                        showPrintJobSheetButton={false}
                      />
                    }
                    cstmStyle={"orderReceiptPdf"}
                  />
                )}
                {viewJobSheetModal && allJobSheetData && (
                  <PrimaryModal
                    modalOpen={viewJobSheetModal}
                    setModalOpen={setViewJobSheetModal}
                    modalInner={
                      <AllJobSheet
                        data={allJobSheetData}
                        setModalOpenClose={setViewJobSheetModal}
                      />
                    }
                    cstmStyle="allJobSheetModal"
                  />
                )}
                {paymentsModal.open && (
                  <PaymentsModal
                    {...paymentsModal}
                    closeModal={() => setPaymentsModal({ id: -1, open: false })}
                    setLoading={setIsLoading}
                    handleShowMsg={handleShowMsg}
                  />
                )}
                {refundModal.open && (
                  <RefundModal
                    {...refundModal}
                    closeModal={() => setRefundModal({ id: -1, open: false })}
                    setLoading={setIsLoading}
                    handleShowMsg={handleShowMsg}
                  />
                )}
                {remakeExchangeModal && (
                  <ConfirmationModal
                    content="Are you sure you want to cancel the original order?"
                    open={remakeExchangeModal}
                    handleClose={() => {
                      setRemakeExchangeModal(false);
                    }}
                    performAction={() => {
                      let orderTypeId: number = getOrderTypeId(
                        selectedData?.OrderType || ""
                      );

                      if (
                        selectedData?.OrderTypeCode ===
                        orderTypeCode.CONTACT.code ||
                        selectedData?.OrderTypeCode === orderTypeCode.OTC.code
                      ) {
                        getLensAndFrameDetails(
                          selectedData?.Id.toString() || ""
                        );
                        setRemakeExchangeModal(false);
                        return setShowRemkaeExchangeModal(true);
                      }

                      setRemakeExchangeModal(false);
                      router.push(
                        `/patient/remakeExchange?menuType=remake_exchange&patientId=${selectedData?.PatientId
                        }&orderId=${selectedData?.Id || 0}&OrderNumber=${selectedData?.OrderNumber || ""
                        }&OrderType=${selectedData?.OrderType === "Spectacle" ? true : false
                        }&StoreId=${selectedData?.StoreId
                        }&OrderTypeId=${orderTypeId}`
                      );
                    }}
                    Id={Number(selectedData?.Id)}
                    reverseBtns={false}
                    btnOneText="NO"
                    btnTwoText="YES"
                  />
                )}
                {showRemkaeExchangeModal && (
                  <PrimaryModal
                    modalOpen={showRemkaeExchangeModal}
                    setModalOpen={setShowRemkaeExchangeModal}
                    modalInner={
                      <ContactRemakeExchangeModal
                        selectedRow={{
                          ...selectedData,
                          OrderLineItems: lensFrameDetails?.OrderLineItems,
                          PrescriptionId:
                            lensFrameDetails?.PatientPrescriptionId,
                        }}
                        patientId={selectedData?.PatientId.toString() || ""}
                        setRemakeExchangeModal={setRemakeExchangeModal}
                        setShowRemkaeExchangeModal={setShowRemkaeExchangeModal}
                      />
                    }
                  />
                )}

                {shouldOpenEditShippingModeModal() && (
                  <PrimaryModal
                    modalOpen={changeShippingModeModelOpen}
                    setModalOpen={setChangeShippingModeModalOpen}
                    modalInner={
                      <ChangeShippingModel
                        handleClose={(reload: boolean) => {
                          setChangeShippingModeModalOpen(false);
                          if (reload) {
                            handleReload();
                          }
                        }}
                        orderId={selectedData?.Id}
                        shippingAddressForm={shippingAddressForm}
                        shippingMode={
                          selectedData?.ShippingMode.toLocaleLowerCase()?.trim()!
                        }
                        CanBeShippedToStore={selectedData?.CanBeShippedToStore}
                        CanBeShippedToPatient={
                          selectedData?.CanBeShippedToPatient
                        }
                        IsPaymentDue={selectedData?.IsPaymentDue}
                      />
                    }
                    cstmStyle="changeShippingModeModal"
                  />
                )}

                <PrimaryModal
                  modalOpen={
                    Boolean(paperCaptureModalOpen?.id) &&
                    paperCaptureModalOpen?.id?.toString() ===
                    selectedData?.RxPaperCaptureId?.toString()
                  }
                  setModalOpenWIthId={setPaperCaptureModalOpen}
                  modalInner={
                    <PaperCaptureModal
                      patientId={selectedData?.PatientId.toString() || ""}
                      setModalOpen={setPaperCaptureModalOpen}
                      id={Number(selectedData?.RxPaperCaptureId)}
                      isEditible={isModalEditible}
                      setIsEditible={setIsModalEditible}
                      title={"Paper Capture"}
                      editShow={false}
                      category={""}
                      subCategory={""}
                      isOCC
                    />
                  }
                  cstmStyle={"paperCaptureModal"}
                />
                <AlertModal
                  modalOpen={openAlert}
                  setModalOpen={setOpenAlert}
                  patientId={selectedData?.PatientId.toString() as string}
                  setLoading={setIsLoading}
                  handleShowMsg={handleShowMsg}
                  onClose={handleReload}
                  isOCC
                />
                <CustomTablePagination
                  dataCount={gridCount}
                  page={pageNo}
                  setPage={setPageNo}
                  setRowsPerPage={rowsPerPageChange}
                  rowsPerPage={rowsPerPage}
                />
                {anchorEl ? (
                  <TableFilter
                    open={filterOpen}
                    anchorEl={anchorEl}
                    handleClose={methods.handleFilterClose}
                    options={filterOptions}
                    filterStateValues={activeFilter}
                    setFilterStateValues={methods.setFilterStateValue}
                    handleFilterClear={methods.handleFilterClear}
                  />
                ) : null}
                {orderNumber && (
                  <div>
                    <JobSheet
                      id={orderNumber}
                      handleCloseJobSheet={handleCloseJobSheet}
                      storeNumber={selectedStore || ""}
                      orderType={selectedData?.OrderType || ""}
                      processedDate={selectedData?.OrderDate || ""}
                      orderNumber={selectedData?.OrderNumber || ""}
                    />
                  </div>
                )}
              </div>
            </Box>
          </div>
          <BackdropLoader openLoader={isLoading || occDataLoading} />
        </div>
      </div>
    )
  );
};

export default OperationCommandContent;
