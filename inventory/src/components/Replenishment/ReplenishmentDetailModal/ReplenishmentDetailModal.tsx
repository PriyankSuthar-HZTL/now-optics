import { Box, Button, Grid, AlertColor } from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, {
  useState,
  useEffect,
  FC,
  useRef,
  useMemo,
  useCallback,
} from "react";
import style from "./ReplenishmentDetailModal.module.scss";
import {
  cancelReplenishmentRequest,
  getReplenishmentDetailsById,
  getReplenishmentDetailsGridById,
  requeueReplenishment,
  updateReceivedQuantity,
} from "@/service/replenishment.service";
import {
  ReplenishmentDetailDTO,
  ReplenishmentDetailsTableDTO,
} from "@/types/replenishment.types";
import { STORE_ERROR_MESSAGE } from "@root/host/src/constants/store.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import ReplenishmentDetailTable from "../ReplenishmentDetailTable/ReplenishmentDetailTable";
import dayjs from "dayjs";
import { DATE_TIME_FORMAT } from "../../../../../host/src/constants/common.constants";
import { useReactToPrint } from "react-to-print";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { useAppSelector } from "@root/host/src/store/useStore";
import Permissions from "@/constants/inventory-permission.constant";
import ReplenishmentDetailPrintTable from "../ReplenishmentDetailTable/ReplenishmentDetailPrintTable";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { AxiosError } from "axios";
import {
  LUNA_CODE,
  SHIPPED_STATUS,
  ON_ORDER_STATUS,
  ORDER_PENDING_STATUS,
  ORDER_VALIDATION_STATUS,
  HILCO_CODE,
} from "@/constants/replenishment.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

interface ReplenishmentDetailModalProps {
  selectedId: number;
  getReplenishmentTableData: (
    dropdownFilters?: string,
    orderNumber?: string
  ) => void;
  handleCloseModal: () => void;
  dropdownFilters: string;
  orderNumberText: string;
}

const ReplenishmentDetailModal: FC<ReplenishmentDetailModalProps> = ({
  selectedId,
  handleCloseModal,
  getReplenishmentTableData,
  dropdownFilters,
  orderNumberText,
}) => {
  const [replenishmentDetails, setReplenishmentDetails] =
    useState<ReplenishmentDetailDTO | null>(null);
  const [hilcoRequestedQtyId, sethilcoRequestedQtyId] = useState(0);

  const detailsComponentRef = useRef<HTMLDivElement>(null);
  const headerComponentRef = useRef<HTMLDivElement>(null);
  const tableComponentRef = useRef<HTMLDivElement>(null);
  const [showCancelConfirmationModal, setShowCancelConfirmationModal] =
    useState(false);
  const [
    showReceiveShippedQtyConfirmationModal,
    setShowReceiveShippedQtyConfirmationModal,
  ] = useState(false);
  const cdc =
    typeof window !== "undefined"
      ? localStorage?.getItem("isCDCUser") === "1"
      : false;
  const [cdcView, setCdcView] = useState(cdc);
  const [totalRowCount, setTotalRowCount] = useState(0);
  const [replenishmentDetailsPrintData, setReplenishmentDetailsPrintData] =
    useState<ReplenishmentDetailsTableDTO[]>([]);
  const [isPrinting, setIsPrinting] = useState(false);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [filters, setFilters] = useState("");
  const [replenishmentDetailsData, setReplenishmentDetailsData] = useState<
    ReplenishmentDetailsTableDTO[]
  >([]);
  const [
    replenishmentDetailsDataRowCount,
    setReplenishmentDetailsDataRowCount,
  ] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [order, setOrder] = useState<"asc" | "desc">("asc");
  const [orderBy, setOrderBy] = useState<string | null>("Item");

  const [
    isInventoryReplenishmentCancelPermission,
    isInventoryReplenishmentShippedPermission,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permissions.INVENTORY_REPLENISHMENT.CANCEL,
        Permissions.INVENTORY_REPLENISHMENT.SHIPPED_TO_RECEIVED,
      ],
    })
  ) as boolean[];

  const { showSnackBar } = useSnackBar();

  const getReplenishmentDetails = () => {
    getReplenishmentDetailsById(selectedId)
      .then((res) => {
        const replenishmentDetails: ReplenishmentDetailDTO = res?.data?.Result;
        setReplenishmentDetails(replenishmentDetails);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const getReplenishmentDetailsTableData = () => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getReplenishmentDetailsGridById(selectedId, params)
      .then((data) => {
        setReplenishmentDetailsData([...data.data.Result.Results]);
        setReplenishmentDetailsDataRowCount(data.data.Result.RowCount);
        setTotalRowCount(data.data.Result.RowCount);
      })
      .catch((err) => {
        if (err?.response?.status === 404) {
          setReplenishmentDetailsData([]);
          setReplenishmentDetailsDataRowCount(0);
        } else {
          const errorMessage = (err as AxiosError).message
            ? (err as AxiosError).message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        }
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    getReplenishmentDetails();
  }, []);

  useEffect(() => {
    getReplenishmentDetailsTableData();
  }, [page, rowsPerPage, order, orderBy, filters]);

  const handleReceive = () => {
    updateReceivedQuantity(selectedId)
      .then((res) => {
        getReplenishmentDetails();
        getReplenishmentTableData(dropdownFilters, orderNumberText);
        getReplenishmentDetailsTableData();
        setShowReceiveShippedQtyConfirmationModal(false);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const handleCancel = () => {
    cancelReplenishmentRequest(selectedId)
      .then((res) => {
        getReplenishmentDetails();
        getReplenishmentTableData(dropdownFilters, orderNumberText);
        getReplenishmentDetailsTableData();
        setShowCancelConfirmationModal(false);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const handlePrint = useReactToPrint({
    content: () => {
      const headerNode = headerComponentRef.current?.cloneNode(true);
      const headerElement = headerNode as HTMLDivElement;
      headerElement.style.margin = "30px";
      headerElement.style.fontSize = "20px";
      const detailsNode = detailsComponentRef.current?.cloneNode(true);
      const detailsElement = detailsNode as HTMLDivElement;
      detailsElement.style.margin = "30px";
      detailsElement.style.marginTop = "0px";
      const tableElement = tableComponentRef.current?.cloneNode(
        true
      ) as HTMLDivElement;
      const printElement = document.createElement("div");
      printElement.appendChild(headerElement as Node);
      printElement.appendChild(detailsElement as Node);
      printElement.appendChild(tableElement as Node);
      return printElement;
    },
  });

  const getPrintTableData = () => {
    setIsPrinting(false);
    const params = tableQueryParams(0, totalRowCount, order, orderBy);
    getReplenishmentDetailsGridById(selectedId, params)
      .then((data) => {
        setReplenishmentDetailsPrintData([...data.data.Result.Results]);
        setIsPrinting(true);
      })
      .catch((err) => {
        if (err?.response?.status === 404) {
          setReplenishmentDetailsPrintData([]);
        } else {
          const errorMessage = (err as AxiosError).message
            ? (err as AxiosError).message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        }
      });
  };

  useEffect(() => {
    if (isPrinting) handlePrint();
  }, [isPrinting]);

  const handleRequeue = useCallback((isLuna?: boolean) => {
    sethilcoRequestedQtyId(0);
    requeueReplenishment(selectedId)
      .then(() => {
        getReplenishmentDetails();
        getReplenishmentTableData(dropdownFilters, orderNumberText);
        getReplenishmentDetailsTableData();
      })
      .catch((err) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  }, []);

  const renderedButtons = useMemo(() => {
    switch (replenishmentDetails?.Status) {
      case SHIPPED_STATUS: {
        return isInventoryReplenishmentShippedPermission ? (
          <Button
            onClick={() => setShowReceiveShippedQtyConfirmationModal(true)}
            className={style.secondaryButton}
            variant="outlined"
          >
            Receive all shipped quantity
          </Button>
        ) : (
          <></>
        );
      }
      case ON_ORDER_STATUS:
      case ORDER_PENDING_STATUS: {
        return cdcView && isInventoryReplenishmentCancelPermission ? (
          <Button
            onClick={() => setShowCancelConfirmationModal(true)}
            className={style.secondaryButton}
            variant="outlined"
          >
            Cancel
          </Button>
        ) : (
          <></>
        );
      }
      case ORDER_VALIDATION_STATUS: {
        return (replenishmentDetails?.VendorCode === LUNA_CODE ||
          replenishmentDetails?.VendorCode === HILCO_CODE) &&
          cdcView ? (
          <Button
            onClick={() =>
              handleRequeue(
                replenishmentDetails?.VendorCode === LUNA_CODE ? true : false
              )
            }
            className={style.secondaryButton}
            variant="outlined"
          >
            Requeue
          </Button>
        ) : (
          <></>
        );
      }
      default: {
        return <></>;
      }
    }
  }, [
    replenishmentDetails,
    cdcView,
    isInventoryReplenishmentCancelPermission,
    isInventoryReplenishmentShippedPermission,
    handleRequeue,
  ]);

  return (
    <>
      <Box className={style.modalWrapper}>
        <Box className={style.modalHeader}>
          <Box ref={headerComponentRef} className={style.modalTitle}>
            Replenishment Details - {selectedId}
          </Box>
          <Box>
            <Button sx={{ minWidth: "0px" }} onClick={handleCloseModal}>
              <IconSVG
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="var(--black)"
                name="modal_cross"
              />
            </Button>
          </Box>
        </Box>
        <Box
          ref={detailsComponentRef}
          sx={{ width: "75vw" }}
          className={style.modalBody}
        >
          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <Box className={style.itemWrapper}>
                <Box component="span" style={{ marginRight: "10px" }}>
                  Location
                </Box>
                <Box component="span" className={style.itemValue}>
                  {replenishmentDetails &&
                    (replenishmentDetails.DCNumber
                      ? replenishmentDetails?.LocationName
                      : `${
                          replenishmentDetails.StoreNumber !== null
                            ? replenishmentDetails.StoreNumber
                            : ""
                        } ${
                          replenishmentDetails.StoreName !== null
                            ? replenishmentDetails.StoreName
                            : ""
                        }`)}
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Box className={style.itemWrapper}>
                <Box component="span" style={{ marginRight: "10px" }}>
                  Ordered Date
                </Box>
                {replenishmentDetails?.CreatedOn && (
                  <Box component="span" className={style.itemValue}>
                    {dayjs(new Date(replenishmentDetails.CreatedOn)).format(
                      DATE_TIME_FORMAT
                    )}
                  </Box>
                )}
              </Box>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Box className={style.itemWrapper}>
                <Box component="span" style={{ marginRight: "10px" }}>
                  Ordered Qty
                </Box>
                <Box component="span" className={style.itemValue}>
                  {replenishmentDetails?.RequestedQuantity}
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Box className={style.itemWrapper}>
                <Box component="span" style={{ marginRight: "10px" }}>
                  Confirmation Number
                </Box>
                <Box component="span" className={style.itemValue}>
                  {replenishmentDetails?.ConfirmationNumber}
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Box className={style.itemWrapper}>
                <Box component="span" style={{ marginRight: "10px" }}>
                  Received Date
                </Box>
                {replenishmentDetails?.ReceivedDate && (
                  <Box component="span" className={style.itemValue}>
                    {dayjs(new Date(replenishmentDetails.ReceivedDate)).format(
                      DATE_TIME_FORMAT
                    )}
                  </Box>
                )}
              </Box>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Box className={style.itemWrapper}>
                <Box component="span" style={{ marginRight: "10px" }}>
                  Shipped Qty
                </Box>
                <Box component="span" className={style.itemValue}>
                  {replenishmentDetails?.ShippedQuantity}
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Box className={style.itemWrapper}>
                <Box component="span" style={{ marginRight: "10px" }}>
                  Status
                </Box>
                <Box component="span" className={style.itemValue}>
                  {replenishmentDetails?.Status}
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Box className={style.itemWrapper}>
                <Box component="span" style={{ marginRight: "10px" }}>
                  Purchase Order
                </Box>
                {replenishmentDetails?.D365PurchaseOrderNumber && (
                  <Box component="span" className={style.itemValue}>
                    {replenishmentDetails.D365PurchaseOrderNumber}
                  </Box>
                )}
              </Box>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Box className={style.itemWrapper}>
                <Box component="span" style={{ marginRight: "10px" }}>
                  Received Qty
                </Box>
                <Box component="span" className={style.itemValue}>
                  {replenishmentDetails?.ReceivedQuantity}
                </Box>
              </Box>
            </Grid>
            {replenishmentDetails?.VendorCode === LUNA_CODE && (
              <Grid item xs={12} sm={4}>
                <Box className={style.itemWrapper}>
                  <Box component="span" style={{ marginRight: "10px" }}>
                    Remarks
                  </Box>
                  <Box component="span" className={style.itemValue}>
                    {replenishmentDetails?.Remark}
                  </Box>
                </Box>
              </Grid>
            )}
          </Grid>
        </Box>
        <Box className={style.buttonsBox}>
          <Button
            onClick={() => {
              getPrintTableData();
            }}
            className={style.primaryButton}
            variant="outlined"
          >
            Print
          </Button>
          {renderedButtons}
        </Box>
        <Box style={{ marginTop: "15px" }}>
          <ReplenishmentDetailTable
            order={order}
            orderBy={orderBy}
            setOrder={setOrder}
            setOrderBy={setOrderBy}
            isLoading={isLoading}
            page={page}
            replenishmentDetailsData={replenishmentDetailsData}
            replenishmentDetailsDataRowCount={replenishmentDetailsDataRowCount}
            rowsPerPage={rowsPerPage}
            setFilters={setFilters}
            setPage={setPage}
            setRowsPerPage={setRowsPerPage}
            id={selectedId}
            getReplenishmentDetailsTableData={getReplenishmentDetailsTableData}
            isLunaAndOrderValidating={
              replenishmentDetails?.VendorCode === LUNA_CODE &&
              replenishmentDetails?.Status === ORDER_VALIDATION_STATUS &&
              cdcView
            }
            isHilcoOrderValidating={
              replenishmentDetails?.VendorCode === HILCO_CODE &&
              replenishmentDetails?.Status === ORDER_VALIDATION_STATUS &&
              cdcView
            }
            hilcoRequestedQtyId={hilcoRequestedQtyId}
            setHilcoRequestedQtyId={sethilcoRequestedQtyId}
          />
          <ReplenishmentDetailPrintTable
            tableComponentRef={tableComponentRef}
            replenishmentDetailsData={replenishmentDetailsPrintData}
          />
        </Box>
      </Box>
      <ConfirmationModal
        content="Do you want to cancel the replenishment?"
        open={showCancelConfirmationModal}
        handleClose={() => setShowCancelConfirmationModal(false)}
        performAction={handleCancel}
        Id={2}
        btnOneText="Yes"
        btnTwoText="No"
        reverseBtns={true}
      />
      <ConfirmationModal
        content="Do you want to receive all shipped quantities?"
        open={showReceiveShippedQtyConfirmationModal}
        handleClose={() => setShowReceiveShippedQtyConfirmationModal(false)}
        performAction={handleReceive}
        Id={2}
        btnOneText="Yes"
        btnTwoText="No"
        reverseBtns={true}
      />
    </>
  );
};

export default ReplenishmentDetailModal;
