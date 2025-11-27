import dynamic from "next/dynamic";
import React from "react";
import useTableUtilities from "@/hooks/useTableUtilities";
import {
  getOrderGroup,
  getOrderGroupReceipt,
} from "@/service/patientOrder.service";
import { OrderGroupDTO } from "@/types/orderTab.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  AlertColor,
  Tooltip,
  TableSortLabel,
  Box,
} from "@mui/material";
import { OrderGroupCol } from "@/constants/patientOrder.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dayjs from "dayjs";
import {
  DATE_FORMAT,
  LOADING,
  SNACKBAR_COLOR_TYPE,
  NO_RECORD_FOUND,
  DEBOUNCE_TIME_FOR_FUNCTION,
} from "@root/host/src/constants/common.constants";
import style from "../PatientOrder.module.scss";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import PrinterIcon from "@root/assets/Images/icons/printerIcon.svg";
import Dollar from "@root/assets/Images/icons/usdollarIcon.svg";
import RefundIcon from "@root/assets/Images/icons/refund.svg";
import Image from "next/image";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { orderReceiptDTO } from "@/types/MyAccount.types";
import OrderHistoryReceipt from "@/components/account/myAccountOrderHistory/OrderHistoryReceipt";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import IconWarranty from "@root/assets/Images/icons/icon-warranty.svg";
import IconSpectable from "@root/assets/Images/icons/icon-spectable.svg";
import IconContacts from "@root/assets/Images/icons/icon-contacts.svg";
import IconExam from "@root/assets/Images/icons/icon-exam.svg";
import IconOTC from "@root/assets/Images/icons/icon-otc.svg";
import IconLC from "@root/assets/Images/icons/icon-lc.svg";
import RefundModal from "@/components/refundModal";
import PaymentsModal from "@/components/paymentsModal";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/patient-permission.constant";
import { TableHeaderOptions } from "@/types/BaseInput.types";
import useDebounceFunction from "@root/host/src/hooks/useDebounceFunction";

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

function OrderGroup(props: OrderGroupDTO) {
  const { patientId, refreshControl } = props;
  const loading = useAxiosLoader();
  const {
    data,
    setData,
    page,
    setPage,
    rowsPerPage,
    setRowsPerPage,
    dataCount,
    setDataCount,
    orderBy,
    setOrderBy,
    order,
    setOrder,
  } = useTableUtilities([], 0, 5, 0, "Id", "desc");
  const [isCDCUser, setIsCDCUser] = React.useState(false);
  const [filters, setFilter] = React.useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(OrderGroupCol, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const { showSnackBar } = useSnackBar();
  const [viewReceipt, setViewReceipt] = React.useState(false);
  const [userOrderData, setUserOrderData] =
    React.useState<orderReceiptDTO | null>(null);
  const [refundModal, setRefundModal] = React.useState({
    open: false,
    id: -1,
  });
  const [paymentsModal, setPaymentsModal] = React.useState({
    open: false,
    id: -1,
  });

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const fetchData = () => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getOrderGroup(patientId, params, filters || "")
      .then((response) => {
        setData(response.data.Result.Results);
        setPage(response.data?.Result?.CurrentPage - 1);
        setDataCount(response.data?.Result?.RowCount);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const fetchDataDebounced = useDebounceFunction(() => {
    if (patientId) {
      fetchData();
    }
  }, DEBOUNCE_TIME_FOR_FUNCTION);

  const handlePrintReceipt = (id: number | string) => {
    getOrderGroupReceipt(id.toString())
      .then((response) => {
        setViewReceipt(true);
        setUserOrderData(response.data.Result);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  React.useEffect(() => {
    fetchDataDebounced();
  }, [page, rowsPerPage, orderBy, order, filters, patientId]);

  const handleRefresh = () => {
    if (
      page !== 0 ||
      order !== "desc" ||
      orderBy !== "Id" ||
      rowsPerPage !== 5 ||
      filters !== ""
    ) {
      methods.reset();
      setOrder("desc");
      setOrderBy("Id");
      setRowsPerPage(5);
      setPage(0);
    } else {
      fetchDataDebounced();
    }
  };

  React.useEffect(() => {
    props.handleRefresh(handleRefresh);
  }, [refreshControl]);

  React.useEffect(() => {
    setIsCDCUser(
      typeof window !== "undefined" && localStorage.getItem("isCDCUser") === "1"
    );
  }, [typeof window !== "undefined" && localStorage.getItem("isCDCUser")]);

  const [
    isRefundPermission,
    isReceiptPermission,
    paymentOrderGroup,
    paymentDetails,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.ORDER_GROUP,
    })
  ) as boolean[];

  const showActionColumn = () => {
    if (
      (isRefundPermission ||
        isReceiptPermission ||
        paymentOrderGroup ||
        paymentDetails) &&
      !isCDCUser
    ) {
      return true;
    } else {
      return false;
    }
  };
  const headers = () => {
    return OrderGroupCol.filter((header: TableHeaderOptions) => {
      if (header.name !== "Action") {
        return header;
      } else if (header.name === "Action" && showActionColumn()) {
        return header;
      }
    });
  };
  return (
    <>
      <div className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {headers().map((header, index) => (
                  <TableCell key={index} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          data-testid={`sort-click-${header.id}`}
                          onClick={(e) => handleRequestSort(e, header.id)}
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header?.id ? order! : "asc"}
                          >
                            <span className="tableHeadText">{header.name}</span>
                          </TableSortLabel>
                        </div>
                      ) : (
                        <span className="tableHeadText">{header.name}</span>
                      )}
                      {header.isFilter ? (
                        <Box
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
                        </Box>
                      ) : null}
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((row, index) => {
                const orderGroupIds = row?.OrderType;
                return (
                  <TableRow key={index}>
                    <TableCell
                      className={`tableRowContent`}
                      data-testid={`rowData-OrderGroupId-${row?.Id}`}
                    >
                      {row.OrderGroupId}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`rowData-CreatedOn-${row?.Id}`}
                    >
                      {dayjs(row.CreatedOn).format(DATE_FORMAT)}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`rowData-StoreNumber-${row?.Id}`}
                    >
                      {row.StoreNumber}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      <div
                        style={{
                          display: "flex",
                          gap: "10px",
                          alignItems: "center",
                        }}
                      >
                        {orderGroupIds?.includes("Spectacle") && (
                          <Image
                            src={IconSpectable}
                            alt="icon-spectable"
                            height={24}
                            width={24}
                          />
                        )}
                        {orderGroupIds?.includes("Contact Lens") && (
                          <Image
                            src={IconContacts}
                            alt="icon-contacts"
                            height={24}
                            width={24}
                          />
                        )}
                        {orderGroupIds?.includes("Exam") && (
                          <Image
                            src={IconExam}
                            alt="icon-exam"
                            height={24}
                            width={24}
                          />
                        )}
                        {orderGroupIds?.includes("Loyalty Club") && (
                          <Image
                            src={IconLC}
                            alt="icon-lc"
                            height={24}
                            width={24}
                          />
                        )}
                        {orderGroupIds?.includes("OTC") && (
                          <Image
                            src={IconOTC}
                            alt="icon-otc"
                            height={24}
                            width={24}
                          />
                        )}
                        {orderGroupIds?.includes("Warranty") && (
                          <Image
                            src={IconWarranty}
                            alt="icon-warranty"
                            height={24}
                            width={24}
                          />
                        )}
                      </div>
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`rowData-OrderStatus-${row?.Id}`}
                    >
                      {row.OrderStatus}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`rowData-Payment-${row?.Id}`}
                    >
                      {row.Payment}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`rowData-TotalAmount-${row?.Id}`}
                    >
                      {`$${row.TotalAmount?.toFixed(2)}`}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`rowData-PaidAmount-${row?.Id}`}
                    >
                      {`$${row.PaidAmount?.toFixed(2)}`}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`rowData-RefundAmount-${row?.Id}`}
                    >
                      {`$${row.RefundAmount?.toFixed(2)}`}
                    </TableCell>

                    {showActionColumn() && (
                      <TableCell className="tableRowContent">
                        <div className="actionIconWrapper">
                          <>
                            {paymentOrderGroup && paymentDetails && (
                              <Tooltip title="Payments">
                                <Image
                                  src={Dollar}
                                  alt="printer"
                                  height={24}
                                  width={24}
                                  className={style.viewImageStyle}
                                  onClick={() =>
                                    setPaymentsModal({
                                      open: true,
                                      id: row?.OrderGroupId,
                                    })
                                  }
                                />
                              </Tooltip>
                            )}
                            {isRefundPermission && (
                              <Tooltip title="Refund">
                                <Image
                                  src={RefundIcon}
                                  alt="refund"
                                  height={24}
                                  width={24}
                                  onClick={() =>
                                    setRefundModal({
                                      id: row?.OrderGroupId,
                                      open: true,
                                    })
                                  }
                                  className={`${style.viewImageStyle} ${style.refundIcon}`}
                                />
                              </Tooltip>
                            )}

                            {isReceiptPermission && (
                              <Tooltip title="Print">
                                <Image
                                  src={PrinterIcon}
                                  alt="printer"
                                  height={24}
                                  width={24}
                                  className={style.viewImageStyle}
                                  onClick={() =>
                                    handlePrintReceipt(row?.OrderGroupId)
                                  }
                                />
                              </Tooltip>
                            )}
                          </>
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
              {data.length === 0 && loading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!loading && data.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
        <CustomTablePagination
          dataCount={dataCount}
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
      {viewReceipt && userOrderData && (
        <PrimaryModal
          modalOpen={viewReceipt}
          modalInner={
            <OrderHistoryReceipt
              setViewReceipt={setViewReceipt}
              data={userOrderData}
            />
          }
          cstmStyle={"prescriptionPdfModal"}
        />
      )}
      {refundModal.open && (
        <RefundModal
          {...refundModal}
          closeModal={() => setRefundModal({ id: -1, open: false })}
        />
      )}
      {paymentsModal.open && (
        <PaymentsModal
          {...paymentsModal}
          closeModal={() => setPaymentsModal({ id: -1, open: false })}
        />
      )}
    </>
  );
}

export default OrderGroup;
