import { packingSlipDetailsFormErrors } from "@/constants/packingslip.constants";
import { CdcContext } from "@/context/CdcContext";
import { useSnackBar } from "@/context/SnackbarContext";
import { StoreContext } from "@/context/StoreContext";
import useFormErrors from "@/hooks/useFormErrors";
import {
  useAddPackingSlipRemark,
  useFetchPackingSlipDetails,
  useGetCourierProviders,
  useReceivePackingSlip,
  useSavePackingSlipDetailCDC,
  useSavePackingSlipDetailStore,
  useScanNewOrder,
  useShipOrder,
} from "@/service/packingslip.service";
import {
  BaseErrorType,
  ColumnProps,
  FetchPackingSlipDetailsResult,
  FormErrorType,
  PackingSlipDetailsErrors,
  PackingSlipDetailsTableSortFields,
  PackingSlipDetailsTableType,
} from "@/types/packingSlip.types";
import { Divider, IconButton } from "@mui/material";
import CloseIcon from "@root/assets/Images/icons/crossIcon.svg";
import ScanIcon from "@root/assets/Images/icons/scan.svg";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  DATE_FORMAT,
  isAlphaNumeric,
} from "@root/host/src/constants/common.constants";
import type { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import type { AxiosError } from "axios";
import dayjs from "dayjs";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  Dispatch,
  FC,
  SetStateAction,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import Barcode from "react-barcode";
import { useReactToPrint } from "react-to-print";
import CommonTable from "../common/commontable";
import Input from "../common/input";
import Select from "../common/select";
import styles from "./PackingSlipDetail.module.scss";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/OperationComandCenter-permission.constants";
import ScanModal from "../scanmodal";

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FC<PrimaryModalDTO>;

const PackingSlipDetail: FC<{
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  packingSlipId: number;
  handleClose: () => void;
  fetchGrid: () => void;
  fromTab: "Active" | "History";
}> = ({ open, setOpen, packingSlipId, handleClose, fetchGrid, fromTab }) => {
  const detailFirstRef = useRef<HTMLDivElement>(null);
  const detailSecondRef = useRef<HTMLDivElement>(null);
  const storeTableRef = useRef<HTMLDivElement>(null);
  const cdcTableRef = useRef<HTMLDivElement>(null);
  const storeDetails = useContext(StoreContext);
  const cdcValue = useContext(CdcContext);
  const componentRef = useRef<HTMLDivElement>(null);
  const scanInputRef = useRef<HTMLInputElement>(null);

  const { showSnackBar } = useSnackBar();
  const [scanNumber, setScanNumber] = useState("");
  const [filters, setFilters] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] =
    useState<PackingSlipDetailsTableSortFields>("OrderNumber");
  const { state: errorState, dispatch } = useFormErrors<
    FormErrorType<PackingSlipDetailsErrors>
  >(packingSlipDetailsFormErrors);
  const [serviceProvider, setServiceProvider] = useState<number>(-1);
  const [trackingNumber, setTrackingNumber] = useState("");
  const [receiveInputs, setReceiveInputs] = useState<{
    value: string;
    error: boolean;
    message: string;
  }>({
    value: "",
    error: false,
    message: "",
  });
  const [scanModal, setScanModal] = useState(false);
  const [scanModalDetails, setScanModalDetails] = useState<{
    orderNumber: string;
    IsRemoteEdgeOnly: boolean;
    IsScanned: boolean;
    IsNewOrder: boolean;
    packingSlipId: number;
    isStore: boolean;
  }>({
    orderNumber: "",
    IsRemoteEdgeOnly: false,
    IsScanned: false,
    IsNewOrder: false,
    packingSlipId,
    isStore: !cdcValue.isCDCUser,
  });

  const {
    data,
    setData: updateData,
    refetch: fetchDetails,
    error,
    loading
  } = useFetchPackingSlipDetails(
    packingSlipId,
    {
      filters,
      pageNumber: page + 1,
      pageSize: rowsPerPage,
      sortDescending: order === "desc",
      sortField: orderBy,
    },
    (error) => {
      showSnackBar(
        (error as AxiosError<BaseErrorType, any>)?.response?.data?.Error
          ?.Message || ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        "error"
      );
      handleClose();
    },
    packingSlipId < 0
  );

  const handlePrint = useReactToPrint({
    content: () => {
      const printElement = document.createElement("div");
      const detailsElement = detailFirstRef?.current?.cloneNode(true);
      const detailsElementSecond = detailSecondRef?.current?.cloneNode(true);
      const storeTable = storeTableRef?.current?.cloneNode(true);
      const cdcTable = cdcTableRef?.current?.cloneNode(true);
      printElement.appendChild(detailsElement as Node);
      if (cdcValue.isCDCUser) {
        printElement.appendChild(detailsElementSecond as Node);
        printElement.appendChild(cdcTable as Node);
      } else {
        printElement.appendChild(storeTable as Node);
      }
      printElement.style.minWidth = "1000px";
      printElement.style.padding = "20px";
      return printElement;
    },
  });

  const { data: courierData } = useGetCourierProviders(
    Number(storeDetails?.Id),
    cdcValue.isCDCUser || storeDetails == null
  );

  const serviceProviderOptions = useMemo(() => {
    if (courierData == null) return [];
    return courierData.Result.map((item) => ({
      label: item.Code,
      value: item.Id,
    }));
  }, [courierData]);

  const { refetch: scanNewOrder } = useScanNewOrder(() => fetchDetails());
  const { refetch: shipOrder } = useShipOrder(() => fetchDetails());
  const { refetch: savePackingSlipDetailsStore } =
    useSavePackingSlipDetailStore(() => fetchDetails());
  const { refetch: savePackingSlipDetailsCDC } = useSavePackingSlipDetailCDC(
    () => fetchDetails()
  );
  const { refetch: addRemark } = useAddPackingSlipRemark(() => fetchDetails());
  const { refetch: receivePackingSlip } = useReceivePackingSlip(() =>
    fetchDetails()
  );

  const handleRequestSort = (property: PackingSlipDetailsTableSortFields) => {
    setOrder(order === "asc" ? "desc" : "asc");
    setOrderBy(property);
  };

  const isSlipActive = data?.Result.Status === "Active";
  const isSlipShipped = data?.Result.Status === "Shipped";
  const isNotActiveAndStore = !isSlipActive && !cdcValue.isCDCUser;
  const isNotShippedAndCDC = !isSlipShipped && cdcValue.isCDCUser;

  const handleScanNewOrder = async () => {
    if (scanNumber.length === 0) {
      scanInputRef.current?.focus();
      return;
    }
    try {
      if (scanNumber.length === 0) {
        dispatch({
          type: "UPDATE",
          key: "scanNumber",
          value: {
            error: true,
            message: "Please enter scan number",
          },
        });
        return;
      }
      const response = await scanNewOrder({
        isStore: !cdcValue.isCDCUser,
        orderNumber: scanNumber,
        packingSlipId,
      });

      const { IsNewOrder, IsRemoteEdgeOnly, IsScanned } = response.Result;
      setScanModalDetails({
        ...scanModalDetails,
        orderNumber: scanNumber,
        IsRemoteEdgeOnly,
        IsScanned,
        IsNewOrder,
      });

      if (!IsScanned && IsNewOrder && cdcValue.isCDCUser) {
        setScanModal(true);
      } else {
        setScanNumber("");
        showSnackBar(response?.SuccessMessage, "success");
        fetchGrid();
      }
    } catch (error) {
      showSnackBar(
        (error as AxiosError<BaseErrorType>).response?.data?.Error?.Message ??
          ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        "error"
      );
    }
  };

  const handleShipOrder = async () => {
    if (!data) return;
    try {
      const isServiceProviderInvalid = serviceProvider === -1;
      const isTrackingNumberInvalid =
        trackingNumber.length === 0 || !isAlphaNumeric.test(trackingNumber);
      let trackingNumErrorMessage =
        trackingNumber.length === 0
          ? "Please enter tracking number"
          : "Please enter valid tracking number";

      if (isServiceProviderInvalid) {
        dispatch({
          type: "UPDATE",
          key: "courierServiceProvider",
          value: {
            error: true,
            message: "Please select courier service provider",
          },
        });
      } else {
        dispatch({
          type: "UPDATE",
          key: "courierServiceProvider",
          value: {
            error: false,
            message: "",
          },
        });
      }

      if (isTrackingNumberInvalid) {
        dispatch({
          type: "UPDATE",
          key: "trackingNumber",
          value: {
            error: true,
            message: trackingNumErrorMessage,
          },
        });
      } else {
        dispatch({
          type: "UPDATE",
          key: "trackingNumber",
          value: {
            error: false,
            message: "",
          },
        });
      }

      if (isServiceProviderInvalid || isTrackingNumberInvalid) return;

      dispatch({
        type: "CLEAR",
        key: ["courierServiceProvider", "trackingNumber"],
      });

      const response = await shipOrder({
        courierServiceProvideId: serviceProvider,
        packingSlipId,
        trackingNumber,
      });
      if (response) {
        showSnackBar(response?.SuccessMessage, "success");
        fetchGrid();
      }
    } catch (error) {
      showSnackBar(
        (error as AxiosError<BaseErrorType>).response?.data?.Error?.Message ??
          ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        "error"
      );
    }
  };

  const handleDetailsTableCheckboxOrInput = useCallback(
    function (
      column: PackingSlipDetailsTableType,
      key: Extract<
        PackingSlipDetailsTableSortFields,
        | "IsOrderScannedByStoreUser"
        | "IsFrameScannedByStoreUser"
        | "IsOrderScannedByCdcUser"
        | "IsMarkedDamagedByCdcUser"
        | "IsMarkedWrongFrameByCdcUser"
        | "ShouldReturnToStore"
        | "CdcUserRemark"
      >,
      value: boolean | string
    ) {
      updateData((oldValue) => {
        if (oldValue == null) return null;
        return {
          ...oldValue,
          Result: {
            ...oldValue.Result,
            PackingSlipDetails: oldValue.Result.PackingSlipDetails?.map(
              (item) => {
                if (item.OrderNumber === column.OrderNumber) {
                  return {
                    ...item,
                    [key]: value,
                  };
                }
                return item;
              }
            ),
          },
        };
      });
    },
    [updateData]
  );

  const handleSaveAll = async () => {
    try {
      const payload = data?.Result?.PackingSlipDetails?.map((slip) => {
        return {
          Id: slip?.Id,
          IsFrameScannedByStoreUser: slip?.IsFrameScannedByStoreUser ?? false,
          IsOrderScannedByStoreUser: slip?.IsOrderScannedByStoreUser ?? false,
        };
      });

      const response = await savePackingSlipDetailsStore(payload);

      if (response.Result.ShowWarning) {
        showSnackBar(response?.SuccessMessage, "warning");
        return;
      }

      if (response) {
        showSnackBar(response?.SuccessMessage, "success");
      }
    } catch (error) {
      showSnackBar(
        (error as AxiosError<BaseErrorType>).response?.data?.Error?.Message ??
          ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        "error"
      );
    }
  };

  const handleSaveStoreDetails = useCallback(
    async function (item: PackingSlipDetailsTableType) {
      try {
        const { Id, IsFrameScannedByStoreUser, IsOrderScannedByStoreUser } =
          item;
        const response = await savePackingSlipDetailsStore([
          {
            Id,
            IsFrameScannedByStoreUser: IsFrameScannedByStoreUser ?? false,
            IsOrderScannedByStoreUser: IsOrderScannedByStoreUser ?? false,
          },
        ]);

        if (response.Result.ShowWarning) {
          showSnackBar(response?.SuccessMessage, "warning");
          return;
        }

        if (response) {
          showSnackBar(response?.SuccessMessage, "success");
        }
      } catch (error) {
        showSnackBar(
          (error as AxiosError<BaseErrorType>).response?.data?.Error?.Message ??
            ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          "error"
        );
      }
    },
    [savePackingSlipDetailsStore, showSnackBar]
  );

  const handleSaveCDCDetails = useCallback(
    async function (item: PackingSlipDetailsTableType) {
      try {
        const response = await savePackingSlipDetailsCDC({
          Id: item.Id,
          IsMarkedDamagedByCdcUser: item.IsMarkedDamagedByCdcUser ?? false,
          IsMarkedWrongFrameByCdcUser:
            item.IsMarkedWrongFrameByCdcUser ?? false,
          IsOrderScannedByCdcUser: item.IsOrderScannedByCdcUser ?? false,
          ShouldReturnToStore: item.ShouldReturnToStore ?? false,
          CdcUserRemark: item.CdcUserRemark ?? undefined,
        });

        if (response.Result.ShowWarning) {
          showSnackBar(response?.SuccessMessage, "warning");
          return;
        }

        if (response) {
          showSnackBar(response?.SuccessMessage, "success");
        }
      } catch (error) {
        showSnackBar(
          (error as AxiosError<BaseErrorType>).response?.data?.Error?.Message ??
            ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          "error"
        );
      }
    },
    [savePackingSlipDetailsCDC, showSnackBar]
  );

  const handleReceiveAndRemark = async (type: "remark" | "receive") => {
    try {
      if (receiveInputs.value.length === 0) {
        setReceiveInputs({
          value: "",
          error: true,
          message: "Please enter remark",
        });
        return;
      }

      setReceiveInputs({
        ...receiveInputs,
        error: false,
        message: "",
      });

      if (type === "remark") {
        const response = await addRemark({
          PackingSlipId: packingSlipId,
          Remark: receiveInputs.value,
        });
        showSnackBar(response?.SuccessMessage, "success");
        fetchGrid();
        return;
      }

      if (type === "receive") {
        const response = await receivePackingSlip({
          PackingSlipId: packingSlipId,
          CdcRemark: receiveInputs.value,
        });
        showSnackBar(response?.SuccessMessage, "success");
        fetchGrid();
      }
    } catch (error) {
      showSnackBar(
        (error as AxiosError<BaseErrorType>).response?.data?.Error?.Message ??
          ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        "error"
      );
    }
  };

  const columns = useMemo(() => {
    const displayColumns = [
      {
        id: "OrderNumber",
        name: "Order Number",
        isFilter: false,
        isSort: false,
        type: "number",
      },
      {
        id: "DataSource",
        name: "Data Source",
        isFilter: false,
        isSort: true,
        type: "string",
      },
      {
        id: "Frame",
        name: "Created On",
        isFilter: false,
        isSort: true,
        type: "string",
        render(column, item) {
          return <span>{dayjs().format(DATE_FORMAT)}</span>;
        },
      },
      {
        id: "PofId",
        name: "POF/PSF",
        isFilter: false,
        isSort: true,
        type: "string",
        render(column, item) {
          return <span>{item.PofId || 1}</span>;
        },
      },
      {
        id: "IsOrderScannedByStoreUser",
        name: "Is Order Scanned At Store",
        isFilter: false,
        isSort: true,
        type: "string",
        render(_column, item) {
          return (
            <input
              type="checkbox"
              id="IsOrderScannedByStoreUser"
              disabled={isNotActiveAndStore}
              checked={item.IsOrderScannedByStoreUser}
              name="IsOrderScannedByStoreUser"
              onClick={() =>
                handleDetailsTableCheckboxOrInput(
                  item,
                  "IsOrderScannedByStoreUser",
                  !item.IsOrderScannedByStoreUser
                )
              }
            />
          );
        },
      },
      {
        id: "IsFrameScannedByStoreUser",
        name: "Is Frame Scanned At Store",
        isFilter: false,
        isSort: true,
        type: "string",
        render(_column, item) {
          return (
            <input
              type="checkbox"
              checked={item.IsFrameScannedByStoreUser}
              name="IsFrameScannedByStoreUser"
              id="IsFrameScannedByStoreUser"
              disabled={isNotActiveAndStore}
              onClick={() =>
                handleDetailsTableCheckboxOrInput(
                  item,
                  "IsFrameScannedByStoreUser",
                  !item.IsFrameScannedByStoreUser
                )
              }
            />
          );
        },
      },
      {
        id: "IsOrderScannedByCdcUser",
        name: "Is Order Scanned At CDC",
        isFilter: false,
        isSort: true,
        type: "string",
        render(_column, item) {
          return (
            <input
              type="checkbox"
              checked={item.IsOrderScannedByCdcUser}
              name="IsOrderScannedByCdcUser"
              id="IsOrderScannedByCdcUser"
              disabled={true}
            />
          );
        },
      },
      {
        id: "IsMarkedDamagedByCdcUser",
        name: "Is Damaged",
        isFilter: false,
        isSort: true,
        type: "string",
        render(_column, item) {
          return (
            <input
              type="checkbox"
              checked={item.IsMarkedDamagedByCdcUser}
              name="IsMarkedDamagedByCdcUser"
              id="IsMarkedDamagedByCdcUser"
              disabled={true}
            />
          );
        },
      },
      {
        id: "IsMarkedWrongFrameByCdcUser",
        name: "Is Frame Wrong",
        isFilter: false,
        isSort: true,
        type: "string",
        render(_column, item) {
          return (
            <input
              type="checkbox"
              checked={item.IsMarkedWrongFrameByCdcUser}
              name="IsMarkedWrongFrameByCdcUser"
              id="IsMarkedWrongFrameByCdcUser"
              disabled={true}
            />
          );
        },
      },
      {
        id: "ShouldReturnToStore",
        name: "Return To Store",
        isFilter: false,
        isSort: true,
        type: "string",
        render(_column, item) {
          return (
            <input
              type="checkbox"
              checked={item.ShouldReturnToStore}
              name="ShouldReturnToStore"
              id="ShouldReturnToStore"
              disabled={true}
            />
          );
        },
      },
      {
        id: "action",
        name: "Actions",
        isFilter: false,
        isSort: false,
        type: "string",
        hideColumn: isSlipShipped,
        render(column, item) {
          return (
            <button
              className={styles.saveButton}
              onClick={() => handleSaveStoreDetails(item)}
            >
              Save
            </button>
          );
        },
      },
    ] as Array<ColumnProps<PackingSlipDetailsTableType>>;

    if (fromTab === "Active") {
      return displayColumns.filter(
        (column) =>
          ![
            "IsOrderScannedByCdcUser",
            "IsMarkedDamagedByCdcUser",
            "IsMarkedWrongFrameByCdcUser",
            "ShouldReturnToStore",
          ].includes(column.id)
      );
    }

    return displayColumns;
  }, [handleSaveStoreDetails, handleDetailsTableCheckboxOrInput, fromTab]);

  const columnsCDC: Array<
    ColumnProps<FetchPackingSlipDetailsResult["PackingSlipDetails"]["0"]>
  > = [
    {
      id: "OrderNumber",
      name: "Order Number",
      isFilter: false,
      isSort: false,
      type: "number",
    },
    {
      id: "DataSource",
      name: "Data Source",
      isFilter: false,
      isSort: false,
      type: "number",
    },
    {
      id: "FrameName",
      name: "Frame",
      isFilter: false,
      isSort: false,
    },
    {
      id: "PofId",
      name: "POF/PSF",
      isFilter: false,
      isSort: true,
      type: "string",
    },
    {
      id: "IsOrderScannedByStoreUser",
      name: "Is Order Scanned At Store",
      isFilter: false,
      isSort: false,
      render(_column, item) {
        return (
          <input
            type="checkbox"
            checked={item.IsOrderScannedByStoreUser}
            name="IsOrderScannedByStoreUser"
            id="IsOrderScannedByStoreUser"
            disabled={isNotShippedAndCDC || cdcValue.isCDCUser}
            onClick={() =>
              handleDetailsTableCheckboxOrInput(
                item,
                "IsOrderScannedByStoreUser",
                !item.IsOrderScannedByStoreUser
              )
            }
          />
        );
      },
    },
    {
      id: "IsFrameScannedByStoreUser",
      name: "Is Frame Scanned At Store",
      isFilter: false,
      isSort: false,
      render(_column, item) {
        return (
          <input
            type="checkbox"
            checked={item.IsFrameScannedByStoreUser}
            name="IsFrameScannedByStoreUser"
            disabled={isNotShippedAndCDC || cdcValue.isCDCUser}
            id="IsFrameScannedByStoreUser"
            onClick={() =>
              handleDetailsTableCheckboxOrInput(
                item,
                "IsFrameScannedByStoreUser",
                !item.IsFrameScannedByStoreUser
              )
            }
          />
        );
      },
    },
    {
      id: "IsOrderScannedByCdcUser",
      name: "Is Order Scanned At CDC",
      isFilter: false,
      isSort: false,
      render(_column, item) {
        return (
          <input
            type="checkbox"
            checked={item.IsOrderScannedByCdcUser}
            name="IsOrderScannedByCdcUser"
            id="IsOrderScannedByCdcUser"
            disabled={isNotShippedAndCDC}
            onClick={() =>
              handleDetailsTableCheckboxOrInput(
                item,
                "IsOrderScannedByCdcUser",
                !item.IsOrderScannedByCdcUser
              )
            }
          />
        );
      },
    },
    {
      id: "IsMarkedDamagedByCdcUser",
      name: "Is Damaged",
      isFilter: false,
      isSort: false,
      render(_column, item) {
        return (
          <input
            type="checkbox"
            checked={item.IsMarkedDamagedByCdcUser}
            name="IsMarkedDamagedByCdcUser"
            id="IsMarkedDamagedByCdcUser"
            disabled={isNotShippedAndCDC}
            onClick={() =>
              handleDetailsTableCheckboxOrInput(
                item,
                "IsMarkedDamagedByCdcUser",
                !item.IsMarkedDamagedByCdcUser
              )
            }
          />
        );
      },
    },
    {
      id: "IsMarkedWrongFrameByCdcUser",
      name: "Is Frame Wrong",
      isFilter: false,
      isSort: false,
      render(_column, item) {
        return (
          <input
            type="checkbox"
            checked={item.IsMarkedWrongFrameByCdcUser}
            name="IsMarkedWrongFrameByCdcUser"
            id="IsMarkedWrongFrameByCdcUser"
            disabled={isNotShippedAndCDC}
            onClick={() =>
              handleDetailsTableCheckboxOrInput(
                item,
                "IsMarkedWrongFrameByCdcUser",
                !item.IsMarkedWrongFrameByCdcUser
              )
            }
          />
        );
      },
    },
    {
      id: "ShouldReturnToStore",
      name: "Return To Store",
      isFilter: false,
      isSort: false,
      render(_column, item) {
        return (
          <input
            type="checkbox"
            checked={item.ShouldReturnToStore}
            name="ShouldReturnToStore"
            id="ShouldReturnToStore"
            disabled={isNotShippedAndCDC}
            onClick={() =>
              handleDetailsTableCheckboxOrInput(
                item,
                "ShouldReturnToStore",
                !item.ShouldReturnToStore
              )
            }
          />
        );
      },
    },
    {
      id: "CdcUserRemark",
      name: "CDC Remark",
      isFilter: false,
      isSort: false,
      render(column, item) {
        return (
          <textarea
            className={styles.remark}
            disabled={isNotShippedAndCDC}
            value={item.CdcUserRemark}
            onChange={(e) =>
              handleDetailsTableCheckboxOrInput(
                item,
                "CdcUserRemark",
                e.target.value
              )
            }
          />
        );
      },
    },
    {
      id: "action",
      name: "Actions",
      isFilter: false,
      isSort: false,
      type: "string",
      render(column, item) {
        return (
          <button
            className={styles.saveButton}
            onClick={() => handleSaveCDCDetails(item)}
          >
            Save
          </button>
        );
      },
    },
  ];
  const [isDetails, isViewHoldOrder, isScan] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.OPERATION_COMMAND_CENTER.HISTORY_BTN,
    })
  ) as boolean[];

  return (
    <>
      {open && data && (
        <PrimaryModal
          cstmStyle="packingSlipDetailModal"
          modalInner={
            <div
              className={styles.packingSlipDetailContainer}
              ref={componentRef}
            >
              <div className={styles.modalHeader}>
                <h4>Details</h4>
                <IconButton onClick={handleClose}>
                  <Image
                    src={CloseIcon}
                    height={14}
                    width={14}
                    alt="close-icon"
                  />
                </IconButton>
              </div>
              <Divider />
              <div className={styles.modalContent}>
                <div className={styles.scanContainer}>
                  <div className={styles.scanTop}>
                    {((isSlipActive && !cdcValue.isCDCUser) ||
                      (isSlipShipped && cdcValue.isCDCUser)) &&
                      isScan && (
                        <div>
                          <div>
                            <label htmlFor="scan" aria-label="scan">
                              Scan
                            </label>
                            <Input
                              placeholder="Scan"
                              id="scan"
                              value={scanNumber}
                              autoFocus
                              onChange={(e) => setScanNumber(e.target.value)}
                              inputRef={scanInputRef}
                              onKeyDown={(e) =>
                                e.key === "Enter" && handleScanNewOrder()
                              }
                            />
                            <span className="errorMessage">
                              {errorState.scanNumber.error &&
                                errorState.scanNumber.message}
                            </span>
                          </div>
                          <button
                            className={styles.scanButton}
                            onClick={handleScanNewOrder}
                          >
                            <Image
                              src={ScanIcon}
                              alt="scan-icon"
                              height={16}
                              width={16}
                              className={styles.scanIcon}
                            />
                            <span>Scan</span>
                          </button>
                        </div>
                      )}
                    <button onClick={handlePrint}>Print</button>
                  </div>
                  <div className={styles.scanBottom} ref={detailFirstRef}>
                    <div>
                      <span>Store</span>
                      <span>{data?.Result.StoreNumber}</span>
                    </div>
                    <div>
                      <span>Packing Slip #</span>
                      <span>{data?.Result.Id}</span>
                    </div>
                    <div>
                      <span>Status</span>
                      <span>{data?.Result.Status}</span>
                    </div>
                    <div>
                      <span>Total Count</span>
                      <span>{data?.Result.NumberOfOrders}</span>
                    </div>
                    <Barcode
                      value={data?.Result.Id!.toString() || ""}
                      width={1}
                      height={50}
                      fontSize={14}
                    />
                  </div>
                  {cdcValue.isCDCUser && (
                    <div className={styles.scanBottom} ref={detailSecondRef}>
                      <div>
                        <span>Courier Service Provider</span>
                        <span>{data?.Result.CourierServiceProvider}</span>
                      </div>
                      <div>
                        <span>Tracking Number</span>
                        <span>{data?.Result.TrackingNumber}</span>
                      </div>
                      <div>
                        <span>Shipped By</span>
                        <span>{data?.Result.ShippedByName}</span>
                      </div>
                      <div>
                        <span>Shipped Date</span>
                        <span>
                          {dayjs(data?.Result.ShippedDate).format(DATE_FORMAT)}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {!cdcValue.isCDCUser && (
                  <>
                    <div className={styles.shippingContainer}>
                      <h4>Shipping</h4>
                      <div>
                        <div>
                          <label
                            htmlFor="courierServiceProvider"
                            aria-label="Courier Service Provider input"
                          >
                            Courier Service Provider
                          </label>
                          <Select
                            options={serviceProviderOptions}
                            value={
                              isNotActiveAndStore
                                ? data?.Result?.CourierServiceProviderId
                                : serviceProvider
                            }
                            placeholder="Courier Service Provider"
                            onChange={(e) =>
                              setServiceProvider(+e.target.value)
                            }
                            disabled={isNotActiveAndStore}
                            fullWidth
                            displayEmpty
                            renderValue={(selected) => {
                              if (selected === -1) return "Select";
                              return serviceProviderOptions.find(
                                (s) => s.value === selected
                              )?.label;
                            }}
                          />
                          <span className="errorMessage">
                            {errorState.courierServiceProvider.error &&
                              errorState.courierServiceProvider.message}
                          </span>
                        </div>
                        <div>
                          <label
                            htmlFor="trackingNumber"
                            aria-label="trackingNumber"
                          >
                            Tracking Number
                          </label>
                          <Input
                            placeholder="Tracking Number"
                            id="trackingNumber"
                            value={
                              isNotActiveAndStore
                                ? data?.Result?.TrackingNumber
                                : trackingNumber
                            }
                            disabled={isNotActiveAndStore}
                            onChange={(e) => setTrackingNumber(e.target.value)}
                          />
                          <span className="errorMessage">
                            {errorState.trackingNumber.error &&
                              errorState.trackingNumber.message}
                          </span>
                        </div>
                        {!isNotActiveAndStore && (
                          <button
                            className={styles.shipButton}
                            onClick={handleShipOrder}
                          >
                            Ship
                          </button>
                        )}
                      </div>
                      <p>
                        {
                          courierData?.Result.find(
                            (s) => s.Id === serviceProvider
                          )?.Description
                        }
                      </p>
                    </div>
                    <div ref={storeTableRef}>
                      <CommonTable
                        columns={
                          isNotActiveAndStore
                            ? columns.filter((s) => s.id !== "action")
                            : columns
                        }
                        dataCount={
                          data?.Result?.PackingSlipDetails?.length || 0
                        }
                        isPaginated={false}
                        filters={filters}
                        setFilters={setFilters}
                        data={data?.Result?.PackingSlipDetails}
                        handleRequestSort={handleRequestSort}
                        page={page}
                        rowsPerPage={rowsPerPage}
                        setPage={setPage}
                        setRowsPerPage={setRowsPerPage}
                        loading={loading}
                      />
                    </div>
                  </>
                )}

                {!cdcValue.isCDCUser && isSlipActive && (
                  <div className={styles.saveAllButtonContainer}>
                    <button
                      className={styles.saveAllButton}
                      onClick={handleSaveAll}
                    >
                      Save All
                    </button>
                  </div>
                )}

                {cdcValue.isCDCUser && (
                  <>
                    {isSlipShipped && (
                      <div className={styles.receiveContainer}>
                        <h4>Receive</h4>
                        <div className={styles.receiveContent}>
                          <div className={styles.remarkInput}>
                            <p>Remark</p>
                            <div>
                              <Input
                                placeholder="Remark"
                                onChange={(e) =>
                                  setReceiveInputs({
                                    ...receiveInputs,
                                    value: e.target.value,
                                  })
                                }
                              />
                              <span className="errorMessage">
                                {receiveInputs.error && receiveInputs.message}
                              </span>
                            </div>
                          </div>
                          <button
                            className={styles.addRemarkBtn}
                            onClick={() => handleReceiveAndRemark("remark")}
                          >
                            Add Remark
                          </button>
                          <button
                            className={styles.receiveBtn}
                            onClick={() => handleReceiveAndRemark("receive")}
                          >
                            Receive
                          </button>
                        </div>
                      </div>
                    )}
                    <div ref={cdcTableRef}>
                      <CommonTable
                        columns={
                          isNotShippedAndCDC
                            ? columnsCDC.filter((s) => s.id !== "action")
                            : columnsCDC
                        }
                        dataCount={
                          data?.Result?.PackingSlipDetails?.length || 0
                        }
                        isPaginated={false}
                        filters={filters}
                        setFilters={setFilters}
                        data={data?.Result?.PackingSlipDetails}
                        handleRequestSort={handleRequestSort}
                        page={page}
                        rowsPerPage={rowsPerPage}
                        setPage={setPage}
                        setRowsPerPage={setRowsPerPage}
                        loading={loading}
                      />
                    </div>
                  </>
                )}
              </div>
              {scanModal && (
                <ScanModal
                  open={scanModal}
                  setOpen={setScanModal}
                  {...scanModalDetails}
                  fetchDetails={fetchDetails}
                  fetchGrid={fetchGrid}
                />
              )}
            </div>
          }
          modalOpen={open}
          setModalOpen={setOpen}
        />
      )}
    </>
  );
};

export default PackingSlipDetail;
