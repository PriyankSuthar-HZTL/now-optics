import { PaymentTableCol } from "@/constants/patientOrder.constants";
import {
  collectBalance,
  getPaymentByOrderGroup,
  getPaymentDetails,
  processPayment,
} from "@/service/patientOrder.service";
import {
  BaseAxiosErrorType,
  GetPaymentByOrderGroupResult,
  GetPaymentDetailsResult,
} from "@/types/orderTab.types";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import CloseIcon from "@root/assets/Images/icons/crossIcon.svg";
import {
  DATE_FORMAT,
  LOADING,
  NO_RECORD_FOUND,
} from "@root/host/src/constants/common.constants";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import dayjs from "dayjs";
import dynamic from "next/dynamic";
import Image from "next/image";
import { FunctionComponent, useEffect, useState } from "react";
import styles from "./PaymentsModal.module.scss";
import Adjust from "./adjust";
import EditModal from "./editModal";
import Override from "./override";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/patient-permission.constant";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;
const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as FunctionComponent<CustomTablePaginationDTO>;
const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as FunctionComponent<TableFilterDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

function PaymentsModal({
  open,
  id,
  closeModal,
  setLoading,
  handleShowMsg,
}: {
  open: boolean;
  id: number;
  closeModal: () => void;
  setLoading?: (value: boolean) => void;
  handleShowMsg?: (msg: string, err: boolean) => void;
}) {
  const loading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [filters, setFilter] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState("Id");
  const [tableData, setTableData] = useState<
    GetPaymentByOrderGroupResult["Results"]
  >([]);
  const [paymentDetails, setPaymentDetails] = useState<
    GetPaymentDetailsResult[0] | null
  >(null);
  const [storeNum, setStoreNum] = useState(-1);
  const [editModal, setEditModal] = useState<{
    open: boolean;
    payload: (typeof tableData)[number] | null;
  }>({
    open: false,
    payload: null,
  });
  const [actionButton, setActionButton] = useState<"" | "Adjust" | "Override">(
    ""
  );

  const [isOverrideTerminalOnPaymentOrderGroup] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.ORDER_GROUP_PAYMENT_SCREEN,
    })
  ) as boolean[];

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(PaymentTableCol, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleActionChange = (value: typeof actionButton) => {
    if (value === actionButton) {
      setActionButton("");
      return;
    }
    setActionButton(value);
  };

  const fetchPaymentDetailTable = async () => {
    try {
      setLoading && setLoading(true);
      const queryParams = tableQueryParams(page, rowsPerPage, order, orderBy);
      const result = await getPaymentByOrderGroup(id, queryParams, filters);
      setTableData(result.data.Result.Results);
    } catch (error) {
      const err = error as BaseAxiosErrorType;
      if (handleShowMsg) {
        handleShowMsg(
          err?.response?.data?.Error?.Message ??
            ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          true
        );
      } else {
        showSnackBar(
          err?.response?.data?.Error?.Message ??
            ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          "error"
        );
      }
    } finally {
      setLoading && setLoading(false);
    }
  };

  const fetchPaymentDetails = async () => {
    try {
      setLoading && setLoading(true);
      const result = await getPaymentDetails(id);
      setPaymentDetails(result.data.Result[0]);
    } catch (error) {
      const err = error as BaseAxiosErrorType;
      if (handleShowMsg) {
        handleShowMsg(
          err?.response?.data?.Error?.Message ??
            ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          true
        );
      } else {
        showSnackBar(
          err?.response?.data?.Error?.Message ??
            ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          "error"
        );
      }
    } finally {
      setLoading && setLoading(false);
    }
  };

  const handleCollectBalance = async () => {
    try {
      setLoading && setLoading(true);
      const result = await collectBalance({
        OrderGroupId: id,
        IsPreSale: false,
        StoreId: storeNum,
      });
      if (handleShowMsg) {
        handleShowMsg(result.data?.SuccessMessage, false);
      } else {
        showSnackBar(result.data?.SuccessMessage, "success");
      }
      fetchPaymentDetails();
    } catch (error) {
      const err = error as BaseAxiosErrorType;
      if (handleShowMsg) {
        handleShowMsg(
          err?.response?.data?.Error?.Message ??
            ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          true
        );
      } else {
        showSnackBar(
          err?.response?.data?.Error?.Message ??
            ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          "error"
        );
      }
    } finally {
      setLoading && setLoading(false);
    }
  };

  const handleProcessPayment = async () => {
    try {
      setLoading && setLoading(true);
      const result = await processPayment(id);
      if (handleShowMsg) {
        handleShowMsg(result.data?.SuccessMessage, false);
      } else {
        showSnackBar(result.data?.SuccessMessage, "success");
      }
      fetchPaymentDetails();
    } catch (error) {
      const err = error as BaseAxiosErrorType;
      if (handleShowMsg) {
        handleShowMsg(
          err?.response?.data?.Error?.Message ??
            ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          true
        );
      } else {
        showSnackBar(
          err?.response?.data?.Error?.Message ??
            ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          "error"
        );
      }
    } finally {
      setLoading && setLoading(false);
    }
  };

  useEffect(() => {
    if (id !== -1) {
      fetchPaymentDetailTable();
    }
  }, [id, page, rowsPerPage, order, orderBy, filters]);

  useEffect(() => {
    if (id !== -1) {
      fetchPaymentDetails();
    }
  }, [id]);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreNum(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [typeof window !== "undefined" && localStorage.getItem("selectedStore")]);

  return (
    <PrimaryModal
      modalOpen={open}
      cstmStyle="paymentsModal"
      modalInner={
        <div className={styles.paymentsModalContainer}>
          <div className={styles.modalHeader}>
            <h4>Payments</h4>
            <IconButton onClick={closeModal}>
              <Image src={CloseIcon} alt="close icon" height={16} width={16} />
            </IconButton>
          </div>
          <div className={styles.modalContent}>
            <div className={styles.contentHeader}>
              <div className={styles.actionButtons}>
                {paymentDetails?.Balance !== 0 && (
                  <>
                    <button onClick={handleCollectBalance}>
                      Collect Balance
                    </button>
                    <button onClick={() => handleActionChange("Adjust")}>
                      Adjust Balance
                    </button>
                    {isOverrideTerminalOnPaymentOrderGroup && (
                      <button onClick={() => handleActionChange("Override")}>
                        Override Terminal
                      </button>
                    )}
                  </>
                )}
                <button onClick={handleProcessPayment}>Process Order</button>
                <div style={{ marginLeft: "auto" }}>
                  <p>
                    BALANCE: ${paymentDetails?.Balance?.toFixed(2) ?? "0.00"}
                  </p>
                  <p>
                    TOTAL WRITE OFF: $
                    {paymentDetails?.TotalWriteOff?.toFixed(2) ?? "0.00"}
                  </p>
                </div>
              </div>
            </div>

            {actionButton === "Adjust" && paymentDetails?.Balance !== 0 && (
              <Adjust
                id={id}
                fetchPaymentDetails={fetchPaymentDetails}
                handleActionChange={handleActionChange}
                balance={paymentDetails?.Balance}
                fetchPaymentDetailTable={fetchPaymentDetailTable}
                setLoading={setLoading}
                handleShowMsg={handleShowMsg}
              />
            )}
            {actionButton === "Override" && paymentDetails?.Balance !== 0 && (
              <Override
                id={id}
                fetchPaymentDetails={fetchPaymentDetails}
                handleActionChange={handleActionChange}
                balance={paymentDetails?.Balance}
                fetchPaymentDetailTable={fetchPaymentDetailTable}
                setLoading={setLoading}
                handleShowMsg={handleShowMsg}
              />
            )}

            <div className="iris_table">
              <TableContainer sx={{ overflow: "auto" }}>
                <Table sx={{ minWidth: 500 }}>
                  <TableHead>
                    <TableRow>
                      {PaymentTableCol.map((header, index) => (
                        <TableCell key={index} className="tableHeadContent">
                          <div className="textIconWrapper">
                            {header.isSort ? (
                              <div
                                data-testid={`sort-click-${header.id}`}
                                onClick={(e) => handleRequestSort(e, header.id)}
                              >
                                <TableSortLabel
                                  active={orderBy === header.id}
                                  direction={
                                    orderBy === header.id ? order! : "asc"
                                  }
                                >
                                  <span className="tableHeadText">
                                    {header.name}
                                  </span>
                                </TableSortLabel>
                              </div>
                            ) : (
                              <span className="tableHeadText">
                                {header.name}
                              </span>
                            )}
                            {header.isFilter ? (
                              <Button
                                data-testid={`filter-click-${header.id}`}
                                onClick={(e) => {
                                  methods.handleFilterClick(e, header, index);
                                }}
                              >
                                <IconSVG
                                  width="20"
                                  height="16"
                                  viewBox="0 0 20 16"
                                  fill="#7B7E7B"
                                  name="filter_solid_icon"
                                />
                              </Button>
                            ) : null}
                          </div>
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {tableData.map((row, index) => {
                      return (
                        <TableRow key={index}>
                          <TableCell className={`tableRowContent`}>
                            {row.PaymentType}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {dayjs(row.PaymentDate).format(DATE_FORMAT)}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {!!row.CloverReferenceId && row.CloverReferenceId}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {new Intl.NumberFormat("en-US", {
                              style: "currency",
                              currency: "USD",
                            }).format(row.PaidAmount)}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.Remark}
                          </TableCell>

                          <TableCell className="tableRowContent">
                            {row.IsEditAllowed && (
                              <div
                                className={`${styles.editLabelIcon} actionIconWrapper`}
                                onClick={() =>
                                  setEditModal({
                                    open: true,
                                    payload: row,
                                  })
                                }
                              >
                                Edit
                              </div>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                    {tableData.length === 0 && loading && (
                      <LoadingScreen screenType={LOADING} />
                    )}
                    {!loading && tableData.length === 0 ? (
                      <LoadingScreen screenType={NO_RECORD_FOUND} />
                    ) : null}
                  </TableBody>
                </Table>
              </TableContainer>
              <CustomTablePagination
                dataCount={tableData.length}
                page={page}
                setPage={setPage}
                setRowsPerPage={setRowsPerPage}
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
                  data-testid="table-filter"
                />
              ) : null}
            </div>
          </div>
          <div className={styles.modalFooter}></div>
          <EditModal
            id={id}
            open={editModal.open}
            payload={editModal.payload!}
            closeModal={() => setEditModal({ open: false, payload: null })}
            fetchPaymentsTable={fetchPaymentDetailTable}
            setLoading={setLoading}
            handleShowMsg={handleShowMsg}
          />
        </div>
      }
    />
  );
}

export default PaymentsModal;
