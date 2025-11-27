import { CLOSING_TABLE_HEADER_CONSTANT } from "@/constants/Closing.constants";
import { Permission } from "@/constants/operationCommand-permission.constant";
import { useSnackBar } from "@/context/SnackbarContext";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import {
  getClosingMrsCartCountWithoutPayment,
  getClosingTableData,
  saveClosingTableData,
} from "@/service/closing.service";
import { getClosingDetails } from "@/service/closingHistory.service";
import { Order } from "@/types/baseInput.types";
import {
  ClosingDataDTO,
  ClosingDetailsDTO,
  ClosingTablePropsDTO,
} from "@/types/closing.types";
import {
  Alert,
  AlertColor,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TextField,
  Tooltip
} from "@mui/material";
import Checkbox from "@mui/material/Checkbox";
import PrinterIcon from "../../../../assets/Images/icons/printerIcon.svg";
import IconView from "@root/assets/Images/icons/printIcon.svg";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  COMMON_DATE_FORMAT,
  DATE_FORMAT,
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE
} from "@root/host/src/constants/common.constants";
import { useAppSelector } from "@root/host/src/store/useStore";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import dayjs from "dayjs";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/router";
import {
  ChangeEvent,
  FunctionComponent,
  useEffect,
  useRef,
  useState,
} from "react";
import { useReactToPrint } from "react-to-print";
import style from "./ClosingTable.module.scss";
import { PaymentTable } from "./PaymentsTable";

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

export const ClosingTable = ({
  viewMode,
  store,
  closedBy,
  closingId,
  storeWebDescription,
  closingDate,
  setModal,
}: ClosingTablePropsDTO) => {
  const [canSeePayment, canUpdate] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [Permission.CLOSING.PAYMENT, Permission.CLOSING.UPDATE],
    })
  ) as boolean[];
  const [closingTableData, setClosingTableData] =
    useState<ClosingDataDTO | null>(null);

  const isLoading = useAxiosLoader();

  const [mrscartCount, setMrsCartCount] = useState<number>(0);
  const [order, setOrder] = useState<Order | null>("desc");
  const [continueWithoutPayment, setContinueWithoutPayment] =
    useState<boolean>(false);
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [paymentType, setPaymentType] = useState<string>("");
  const [storeId, setStoreId] = useState<string>("");
  const [storeName, setStoreName] = useState<string>(storeWebDescription || "");
  const [tenderTypeId, setTenderTypeId] = useState<string>("");
  const [storeNumber, setStoreNumber] = useState<string>("");
  const [remarks, setRemarks] = useState<string>("");
  const [isRemarksError, setIsRemarksError] = useState<boolean>(false);
  const [viewTransactionTableModal, setViewTransactionTableModal] =
    useState<boolean>(false);
  const [viewPaymentTableModal, setViewPaymentTableModal] =
    useState<boolean>(false);
  const { showSnackBar } = useSnackBar();

  const handleTableSort = (orderBy: string) => {
    const isAsc = orderBy === orderBy && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(orderBy);
  };
  const router = useRouter();
  const componentRef = useRef(null);
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const getClosingDetailsByClosingId = (closingId: string) => {
    getClosingDetails(closingId)
      .then((res) => {
        const result = res.data?.Result;
        const tableDetails = result?.ClosingDetails?.map(
          (item: ClosingDetailsDTO) => {
            return {
              ...item,
              Variance: item.CalculatedAmount - (item.ActualAmount as number),
            };
          }
        );
        setClosingTableData({
          ...result,
          ClosingDetails: tableDetails,
        });
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    if (closingTableData) {
      const sortedData = [...closingTableData.ClosingDetails];

      sortedData.sort((a, b) => {
        const valA =
          typeof a[orderBy] === "string"
            ? a[orderBy].toLowerCase()
            : a[orderBy];
        const valB =
          typeof b[orderBy] === "string"
            ? b[orderBy].toLowerCase()
            : b[orderBy];

        let comparison = 0;

        if (valA > valB) {
          comparison = 1;
        } else if (valA < valB) {
          comparison = -1;
        }

        return order === "desc" ? comparison * -1 : comparison;
      });

      setClosingTableData({
        ...closingTableData,
        ClosingDetails: sortedData,
      });
    }
  }, [order, orderBy]);

  const getClosing = (storeId: string) => {
    getClosingTableData(storeId)
      .then((res) => {
        const result = res.data?.Result;
        const tableDetails = result?.ClosingDetails?.map(
          (item: ClosingDetailsDTO) => {
            return {
              ...item,
              Variance: (
                item.CalculatedAmount - (item.ActualAmount as number)
              ).toFixed(2),
              ActualAmount: (item.ActualAmount as number).toFixed(2),
            };
          }
        );
        setClosingTableData({
          ...result,
          ClosingDetails: tableDetails,
        });
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getMrsCartCount = (storeId: string) => {
    getClosingMrsCartCountWithoutPayment(storeId)
      .then((res) => {
        const result = res?.data?.Result;
        setMrsCartCount(result);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    if (storeId && !viewMode) {
      getClosing(storeId);
    }
  }, [storeId]);

  useEffect(() => {
    if (closingId && viewMode) {
      getClosingDetailsByClosingId(closingId);
    }
  }, [closingId]);

  useEffect(() => {
    if (storeId && !viewMode) {
      getMrsCartCount(storeId);
    }
  }, [storeId]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (JSON.parse(localStorage.getItem("selectedStore") as string)?.Id)
        setStoreId(
          JSON.parse(localStorage.getItem("selectedStore") as string)?.Id
        );
      JSON.parse(localStorage.getItem("selectedStore") as string)
        ?.WebDescription
        ? setStoreName(
          JSON.parse(localStorage.getItem("selectedStore") as string)
            ?.WebDescription
        )
        : setStoreName("");
      JSON.parse(localStorage.getItem("selectedStore") as string)
        ?.StoreNumber
        ? setStoreNumber(
          JSON.parse(localStorage.getItem("selectedStore") as string)
            ?.StoreNumber
        )
        : setStoreNumber("");

    }
  }, [typeof window !== "undefined" && localStorage.getItem("selectedStore")]);

  function handleTerminalCollected(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    row: ClosingDetailsDTO
  ): void {
    if (/^(-?\d*\.?\d{0,2})$/.test(e.target.value)) {
      setClosingTableData((prevState) => {
        if (prevState) {
          const closingDetails = prevState.ClosingDetails;
          const index = closingDetails.findIndex(
            (data) => data.TenderTypeId === row.TenderTypeId
          );
          if (index !== -1) {
            closingDetails[index].ActualAmount = e.target.value
              ? Number(e.target.value)
              : "";
          }
          return {
            ...prevState,
            ClosingDetails: closingDetails.map((item) => ({
              ...item,
              Variance: item.CalculatedAmount - (item.ActualAmount as number),
            })),
          };
        }
        return prevState;
      });
    }
  }
  function handleRemarkChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void {
    setClosingTableData((prevState) => {
      if (prevState) {
        return {
          ...prevState,
          ClosingNote: e.target.value,
        };
      }
      return prevState;
    });
  }

  function handleClosing(): void {
    const err = closingTableData?.ClosingDetails?.some(
      (item) => item.ActualAmount === ""
    );
    const varianceErr = closingTableData?.ClosingDetails?.some(
      (item) => item.Variance !== "0.00" && item.Variance !== 0
    );
    if (varianceErr && !closingTableData?.ClosingNote) {
      setIsRemarksError(true);
    }
    if (!err && !(varianceErr && !closingTableData?.ClosingNote)) {
      if (closingTableData) {
        saveClosingTableData(closingTableData)
          .then((res) => {
            showSnackBar(
              res.data?.SuccessMessage
                ? res.data?.SuccessMessage
                : "Closing Done for the day",
              SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
            );

            if (storeId && !viewMode) {
              getClosing(storeId);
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
    }
  }

  const headers = () => {
    return CLOSING_TABLE_HEADER_CONSTANT.filter((header) => {
      if (header.id !== "PaidAmount") {
        return header;
      } else if (header.id === "PaidAmount" && canSeePayment) {
        return header;
      }
    });
  };

  useEffect(() => {
    const varianceErr = closingTableData?.ClosingDetails?.some(
      (item) => item.Variance !== "0.00" && item.Variance !== 0
    );
    if (varianceErr && !closingTableData?.ClosingNote) {
      setIsRemarksError(true);
    } else {
      setIsRemarksError(false);
    }
  }, [closingTableData]);

  return (
    <div
      className={`cardSection ${style.tableWrapper} ${viewMode ? style.noBorderClosing : ""
        }`}
      ref={componentRef}
    >
      {viewMode && (
        <div
          onClick={() => setModal && setModal(false)}
          className={style.closeIcon}
        >
          <IconSVG
            width="12"
            height="12"
            viewBox="0 0 15 15"
            fill="#4d4d4d"
            name="modal_cross"
            className={style.crossIcon}
          />
        </div>
      )}
      <div className={`${style.tableHeader} `}>
        <h5 className={`${style.heading}`}>
          {`Closing Date | ${dayjs(closingTableData?.ClosingDate).format(
            DATE_FORMAT
          )}`}{" "}
        </h5>
        {closedBy && (
          <h5 className={`${style.heading}`}>{`Closed By | ${closedBy}`}</h5>
        )}
        <h5 className={`${style.heading} ${style.store}`}>
          {`Store | ${storeNumber} - ${storeName}`}
        </h5>
        <Tooltip title="Print" arrow>
          <div>
            <Image
              src={PrinterIcon}
              alt="printer"
              height={24}
              width={24}
              className={style.imageStyle}
              onClick={() => handlePrint()}
            />
          </div>
        </Tooltip>
      </div>
      {mrscartCount > 0 && !viewMode && (
        <div className={style.mrsCheckBox}>
          <Alert severity="warning" icon={false} className={style.alert}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <div className={style.checkBox}>
                <Checkbox
                  checked={continueWithoutPayment}
                  onChange={(e) => setContinueWithoutPayment(e.target.checked)}
                  sx={{ padding: 0 }}
                />
                <p>
                  There are {mrscartCount} pending Exam Order(s) without
                  payment. Check to continue closing and process as balance due.
                </p>
              </div>
              <Button
                onClick={() => router.push("/pending-cart")}
                className={style.closingRedirectButton}
              >
                Pending Cart
              </Button>
            </div>
          </Alert>
        </div>
      )}
      <div className="iris_table">
        <TableContainer sx={{ overflowX: "auto" }} className={style.table}>
          <Table>
            <TableHead>
              <TableRow>
                {headers().map((header, index) => (
                  <TableCell
                    key={header.id}
                    className={`tableHeadContent ${header.id === "Action" && style.hideOnPrint
                      }`}
                  >
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          data-testid={`sort-click`}
                          onClick={(e) => handleTableSort(header.id)}
                        >
                          {header.isSort ? (
                            <TableSortLabel
                              active={orderBy === header.id}
                              direction={
                                orderBy === header?.id ? order! : "asc"
                              }
                            >
                              <span className="tableHeadText">
                                {header.name}
                              </span>
                            </TableSortLabel>
                          ) : (
                            <span className="tableHeadText">{header.name}</span>
                          )}
                        </div>
                      ) : null}
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {closingTableData &&
                closingTableData?.ClosingDetails?.length > 0 &&
                closingTableData.ClosingDetails.map(
                  (row: ClosingDetailsDTO, index: number) => (
                    <TableRow key={row.TenderTypeId}>
                      <TableCell className="tableRowContent">
                        {row.TenderType}
                      </TableCell>
                      {canSeePayment && (
                        <TableCell className="tableRowContent">
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <p>${row.PaidAmount?.toFixed(2)}</p>
                            {row.PaidAmount > 0 && (
                              <Tooltip title="View" arrow>
                                <Image
                                  src={IconView}
                                  alt="View"
                                  height={24}
                                  width={24}
                                  onClick={() => {
                                    setViewPaymentTableModal(true);
                                    setPaymentType("payment");
                                    setTenderTypeId(
                                      row.TenderTypeId.toString()
                                    );
                                  }}
                                  style={{ cursor: "pointer" }}
                                />
                              </Tooltip>
                            )}{" "}
                          </div>
                        </TableCell>
                      )}
                      <TableCell className="tableRowContent">
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <p>${row.RefundAmount?.toFixed(2)}</p>
                          {row.RefundAmount > 0 && (
                            <Tooltip title="View" arrow>
                              <Image
                                src={IconView}
                                alt="View"
                                height={24}
                                width={24}
                                style={{ cursor: "pointer" }}
                                onClick={() => {
                                  setViewPaymentTableModal(true);
                                  setPaymentType("refund");
                                  setTenderTypeId(row.TenderTypeId.toString());
                                }}
                              />
                            </Tooltip>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="tableRowContent">
                        <p>${row.CalculatedAmount?.toFixed(2)}</p>
                      </TableCell>
                      <TableCell className="tableRowContent">
                        <div className={style.terminalDiv}>
                          $
                          <TextField
                            disabled={viewMode}
                            value={row.ActualAmount as number}
                            onChange={(e) => handleTerminalCollected(e, row)}
                            error={row.ActualAmount === ""}
                            className={style.terminalCollectedInput}
                            type="number"
                            inputProps={{
                              step: "0.01",
                              onWheel: (e: any) => {
                                e.target.blur();
                              },
                            }}
                          />
                        </div>
                      </TableCell>
                      <TableCell
                        className={`tableRowContent ${row.CalculatedAmount -
                          (row.ActualAmount as number) !==
                          0 && style.varianceColor
                          }`}
                      >
                        ${" "}
                        {(
                          row.CalculatedAmount - (row.ActualAmount as number)
                        ).toFixed(2)}
                      </TableCell>
                    </TableRow>
                  )
                )}
              {closingTableData?.ClosingDetails?.length === 0 && isLoading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!isLoading && closingTableData?.ClosingDetails?.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
        {canUpdate && (
          <div className={style.remarkContainer}>
            <div className={style.remark}>
              <p className={style.remarkLabel}> Remark</p>
              <TextField
                multiline
                disabled={viewMode}
                rows={3}
                variant="outlined"
                placeholder="Enter Remark"
                className={style.remarkInput}
                onChange={(e) => handleRemarkChange(e)}
                value={
                  closingTableData?.ClosingNote
                    ? closingTableData?.ClosingNote
                    : ""
                }
                error={isRemarksError && !closingTableData?.ClosingNote}
                helperText={
                  isRemarksError &&
                  !closingTableData?.ClosingNote &&
                  "Please enter remarks"
                }
              />
            </div>
            {!viewMode && (
              <div>
                <Button
                  className={style.closingButton}
                  onClick={() => handleClosing()}
                  disabled={mrscartCount > 0 ? !continueWithoutPayment : false}
                >
                  Complete Closing
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      {viewPaymentTableModal && (
        <PrimaryModal
          modalOpen={viewPaymentTableModal}
          modalInner={
            <PaymentTable
              setModal={setViewPaymentTableModal}
              store={storeId}
              paymentType={paymentType}
              tenderTypeId={tenderTypeId}
              closingDate={
                dayjs(closingDate).format(COMMON_DATE_FORMAT) as string
              }
              viewMode={viewMode}
            />
          }
          cstmStyle={"prescriptionPdfModal"}
        />
      )}
    </div>
  );
};
