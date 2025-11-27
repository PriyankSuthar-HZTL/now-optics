import dayjs from "dayjs";
import Image from "next/image";
import dynamic from "next/dynamic";
import React, { FunctionComponent, useEffect } from "react";

import IconView from "@root/assets/Images/icons/icon-view.svg";
import PrinterIcon from "@root/assets/Images/icons/printerIcon.svg";
import IconSpectable from "@root/assets/Images/icons/icon-spectable.svg";
import IconContacts from "@root/assets/Images/icons/icon-contacts.svg";
import IconExam from "@root/assets/Images/icons/icon-exam.svg";
import IconOTC from "@root/assets/Images/icons/icon-otc.svg";
import IconLC from "@root/assets/Images/icons/icon-lc.svg";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { Order } from "@/types/MyAccount.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { ReceiptType } from "@/types/receipt.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { GetQueryParamsType } from "@/types/common.types";
import { ReceiptTableHeader } from "@/constants/patientReceipt.constants";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import {
  DATE_TIME_FORMAT,
  LOADING,
  NO_RECORD_FOUND,
  ORDER_TYPE_CODE,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  emailReceipt,
  getAllReceipts,
  getReceiptByStoreId,
} from "@/service/receipt.service";
import {
  AlertColor,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  TableSortLabel,
} from "@mui/material";

import style from "./PatientReceipt.module.scss";
import commonStyle from "../../styles/Patient.module.scss";
import OrderHistoryReceipt from "../account/myAccountOrderHistory/OrderHistoryReceipt";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/patient-permission.constant";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const PatientReceipt = (props: { patientId: string }) => {
  const loading = useAxiosLoader();
  const [canViewReceipt, canPrintReceipt, canSendEmail] = useAppSelector(
    (state) =>
      GetPermissionConfig({
        ...state,
        permissionName: Permission.RECEIPTS,
      })
  ) as boolean[];
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const [receipts, setReceipts] = React.useState<ReceiptType[]>([]);
  const [receiptsCount, setReceiptsCount] = React.useState<number>(0);
  const [viewReceipt, setViewReceipt] = React.useState(false);
  const [showPrintButton, setShowPrintButton] = React.useState(false);
  const [orderReceiptData, setOrderReceiptData] = React.useState<any>({});
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [order, setOrder] = React.useState<Order>("desc");
  const [orderBy, setOrderBy] = React.useState<string>("LastPaymentDate");
  const [storeId, setStoreId] = React.useState<string | null>(null);
  const [filters, setFilter] = React.useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(ReceiptTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const patientId = props?.patientId;
  const { showSnackBar } = useSnackBar();

  const getReceipts = async () => {
    const params: GetQueryParamsType = {
      pageNumber: page + 1,
      pageSize: rowsPerPage,
    };

    if (orderBy) {
      const sortDescending = order === "desc";
      params.sortField = orderBy;
      params.sortDescending = sortDescending;
    } else {
      delete params.sortField;
      delete params.sortDescending;
    }

    if (filters) {
      params.filters = filters;
    } else {
      delete params.filters;
    }

    getAllReceipts(parseInt(patientId), params)
      .then((response) => {
        if (response?.status === 200) {
          setReceipts(response?.data?.Result?.Results);
          setReceiptsCount(response?.data?.Result?.RowCount);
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

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [typeof window !== "undefined" && localStorage]);

  useEffect(() => {
    patientId && getReceipts();
  }, [patientId, page, rowsPerPage, order, orderBy, filters]);

  const onEmailReceipt = async (orderGroupId: number) => {
    const payload = {
      orderGroupId: orderGroupId,
      storeId: storeId,
    };

    emailReceipt(payload)
      .then((response) => {
        if (response?.status === 200) {
          showSnackBar(
            response?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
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

  const onViewReceipt = async (
    orderGroupId: number,
    showPrintButton: boolean
  ) => {
    getReceiptByStoreId(orderGroupId)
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

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  /**
   * Filter table header based on permission
   * @returns
   */
  const headers = () => {
    return ReceiptTableHeader.filter((header: any) => {
      if (header.id !== "Action") {
        return header;
      } else if (
        header.id === "Action" &&
        (canViewReceipt || canPrintReceipt || (!isCDC && canSendEmail))
      ) {
        return header;
      }
    });
  };

  return (
    <div
      className={`cardSection ${commonStyle.patientPageContainer} ${style.receiptContainer}`}
    >
      <div className={style.pageHeadingSection}>
        <h1 className="iris_table_heading">Receipts</h1>
        <div className={style.headingIcon} onClick={getReceipts}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="#7B7E7B"
            name="refresh_button"
          />
        </div>
      </div>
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
                        <div
                          onClick={(e) =>
                            methods?.handleFilterClick(e, header, index)
                          }
                        >
                          <IconSVG
                            width="20"
                            height="16"
                            viewBox="0 0 20 16"
                            fill="#7B7E7B"
                            name="filter_solid_icon"
                          />
                        </div>
                      ) : null}
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {receipts.map((row, index) => {
                return (
                  <TableRow key={index}>
                    <TableCell className="tableRowContent">{row?.Id}</TableCell>
                    <TableCell className="tableRowContent">
                      {row?.LastPaymentDate &&
                        dayjs(row?.LastPaymentDate).format(DATE_TIME_FORMAT)}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row?.Store}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      <div className={style.actionIconWrapper}>
                        {row?.OrderType.includes(ORDER_TYPE_CODE.SPECTACLE.code) && (
                          <Image
                            src={IconSpectable}
                            alt="icon-spectable"
                            height={18}
                            width={58}
                          />
                        )}
                        {row?.OrderType.includes(ORDER_TYPE_CODE.CONTACT.code) && (
                          <Image
                            src={IconContacts}
                            alt="icon-contacts"
                            height={18}
                            width={58}
                          />
                        )}
                        {row?.OrderType.includes(ORDER_TYPE_CODE.EXAM.code) && (
                          <Image
                            src={IconExam}
                            alt="icon-exam"
                            height={18}
                            width={58}
                          />
                        )}
                        {row?.OrderType.includes(ORDER_TYPE_CODE.LOYALTY_CLUB.code) && (
                          <Image
                            src={IconLC}
                            alt="icon-lc"
                            height={18}
                            width={58}
                          />
                        )}
                        {row?.OrderType.includes(ORDER_TYPE_CODE.OTC.code) && (
                          <Image
                            src={IconOTC}
                            alt="icon-otc"
                            height={18}
                            width={58}
                          />
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row?.PrepaidOrProcessed}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {`$${row?.OrderAmount?.toFixed(2) ?? "0.00"}`}
                    </TableCell>
                    {(canViewReceipt ||
                      canPrintReceipt ||
                      (!isCDC && canSendEmail)) && (
                      <TableCell className="tableRowContent">
                        <div className={style.actionIconWrapper}>
                          {canViewReceipt && (
                            <Tooltip title="View" arrow>
                              <div
                                onClick={() =>
                                  onViewReceipt(row?.OrderGroupId, false)
                                }
                              >
                                <Image
                                  src={IconView}
                                  alt="view"
                                  height={24}
                                  width={24}
                                  className={style.viewImageStyle}
                                />
                              </div>
                            </Tooltip>
                          )}
                          {canPrintReceipt && (
                            <Tooltip title="Print" arrow>
                              <div
                                onClick={() =>
                                  onViewReceipt(row?.OrderGroupId, true)
                                }
                              >
                                <Image
                                  src={PrinterIcon}
                                  alt="printer"
                                  height={24}
                                  width={24}
                                  className={style.imageStyle}
                                />
                              </div>
                            </Tooltip>
                          )}
                          {canSendEmail && !isCDC && (
                            <Tooltip title="Email" arrow>
                              <div
                                onClick={() =>
                                  onEmailReceipt(row?.OrderGroupId)
                                }
                              >
                                <IconSVG
                                  width="24"
                                  height="24"
                                  viewBox="0 0 24 24"
                                  fill="#7B7E7B"
                                  name="email_icon"
                                  className={style.imageStyle}
                                />
                              </div>
                            </Tooltip>
                          )}
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
              {receipts.length === 0 && loading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!loading && receipts.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
        <CustomTablePagination
          dataCount={receiptsCount}
          page={page}
          setPage={setPage}
          setRowsPerPage={rowsPerPageChange}
          rowsPerPage={rowsPerPage}
        />
      </div>
      {anchorEl ? (
        <TableFilter
          open={filterOpen}
          anchorEl={anchorEl}
          handleClose={methods?.handleFilterClose}
          options={filterOptions}
          filterStateValues={activeFilter}
          setFilterStateValues={methods.setFilterStateValue}
          handleFilterClear={methods.handleFilterClear}
        />
      ) : null}
      {viewReceipt && (
        <PrimaryModal
          modalOpen={viewReceipt}
          modalInner={
            <OrderHistoryReceipt
              setViewReceipt={setViewReceipt}
              data={orderReceiptData}
              showPrintButton={showPrintButton}
              showPrintJobSheetButton={true}
            />
          }
          cstmStyle={"orderReceiptPdf"}
        />
      )}
    </div>
  );
};

export default PatientReceipt;
