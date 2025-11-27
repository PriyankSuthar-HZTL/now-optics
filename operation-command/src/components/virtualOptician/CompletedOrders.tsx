import Image from "next/image";
import dynamic from "next/dynamic";
import React, { FunctionComponent, useState, useEffect, FC } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  Typography,
  AlertColor,
  Button,
  TableSortLabel,
} from "@mui/material";

import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";

import EditIcon from "@root/assets/Images/icons/editIcon.svg";
import PrintIcon from "@root/assets/Images/icons/printIcon.svg";

import style from "./VerificationCommon.module.scss";

import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  DATE_FORMAT,
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";

import { Order } from "@/types/baseInput.types";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  VOCompletedOrderDTO,
} from "@/types/virtualOptician.types";

import {
  TableFilterDTO,
} from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

import {
  getCompletedOrdersTableData,
} from "@/service/virtualOptician.service";

import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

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
}) as React.FunctionComponent<PrimaryModalDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

type Props = {
  tab: string;
  tabHeader: any;
};

import VerificationModalContent from "./VerificationModal";
import dayjs from "dayjs";
import usePermission from "@root/host/src/hooks/usePermission";
import { Permission } from "@/constants/virtulaOptician-permission.constants";
import RxInfoViewDetails from "./viewDetails/RxInfoViewDetails";

const CompletedOrders: FC<Props> = ({ tab, tabHeader }) => {
  usePermission({
    PAGE: [Permission.VirtualOptician_GetAllCompleteVtoOrders],
    TABS: [],
  });

  const [getVoOrderDetails] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [Permission.VirtualOptician_GetVtoDetails],
    })
  ) as boolean[];

  const isLoading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [filters, setFilters] = useState("");
  const [order, setOrder] = useState<Order>("desc");
  const [page, setPage] = useState<number>(0);
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [modalOpen, setModalOpen] = useState(false);
  const [rxInfoModalOpen, setRxInfoModalOpen] = useState(false);

  const [rowsPerPage, setRowsPerPage] = useState<number>(10);

  const [completedOrdersData, setCompletedOrdersData] = useState<
    VOCompletedOrderDTO[]
  >([]);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [selectedOrderNumber, setSelectedOrderNumber] = useState<number | null>(
    null
  );
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null);

  const [totalTableDataCount, setTotalTableDataCount] = useState<number>(0);

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(tabHeader, (filterText) => {
      setPage(0);
      setFilters(filterText);
    });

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

  const handleOpenOrderDetails = (orderId: number) => {
    if (orderId) {
      setSelectedOrderId(orderId);
      setModalOpen(true);
    }
  };

  const handleOpenRxInfoDetails = (orderNumber: number) => {
    if (orderNumber) {
      setSelectedOrderNumber(orderNumber);
      setRxInfoModalOpen(true);
    }
  };

  const getCompletedVerOrdersData = () => {
    const userId = localStorage?.getItem("userId");
    if (userId) {
      setReloadButtonDisabled(true);
      const params = tableQueryParams(page, rowsPerPage, order, orderBy);
      if (filters) {
        params.filters = filters;
      } else {
        delete params.filters;
      }

      getCompletedOrdersTableData(Number(userId), params)
        .then((res) => {
          const data = res?.data?.Result;
          setCompletedOrdersData(data?.Results);
          setTotalTableDataCount(Number(data?.RowCount));
          setReloadButtonDisabled(false);
        })
        .catch((err) => {
          setCompletedOrdersData([]);
          setTotalTableDataCount(0);
          showSnackBar(
            err?.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
          setReloadButtonDisabled(false);
        });
    }
  };

  useEffect(() => {
    getCompletedVerOrdersData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, rowsPerPage, order, orderBy, filters]);

  // Filter table header based on permission
  const headers = () => {
    return tabHeader.filter((header: any) => {
      if (header.id !== "action") {
        return header;
      } else if (header.id === "action") {
        return header;
      }
    });
  };

  return (
    <>
      <BackdropLoader openLoader={isLoading} />
      <div className={style.mainBox}>
        <Box className={style.storeHeader}>
          <Box className={style.headerLeft}>
            <Typography className="iris_table_heading">{tab}</Typography>
            <Button
              className={`${style.reloadButton} reloadButton`}
              disabled={reloadButtonDisabled}
              data-testid="reload-button"
              onClick={() => {
                if (filters) {
                  methods.reset();
                } else {
                  getCompletedVerOrdersData();
                }
              }}
            >
              <IconSVG
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="#7B7E7B"
                name="refresh_button"
              />
            </Button>
          </Box>
        </Box>
        <Box sx={{ maxWidth: 1620, overflow: "hidden" }}>
          <div className="iris_table">
            <TableContainer sx={{ overflow: "auto" }}>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {headers().map((header: any, index: number) => {
                      return (
                        <TableCell
                          sx={{ width: header.width }}
                          key={header.id}
                          className="tableHeadContent"
                        >
                          <div className="textIconWrapper">
                            {header.isSort ? (
                              <div
                                className="tableHeadIcons"
                                data-testid="sort-click"
                                onClick={(e) => handleRequestSort(e, header.id)}
                              >
                                <TableSortLabel
                                  active={orderBy === header.id}
                                  direction={
                                    orderBy === header.id ? order : "asc"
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
                              <div
                                className="tableHeadIcons"
                                data-testid="filter-click"
                                onClick={(e) =>
                                  methods.handleFilterClick(e, header, index)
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
                      );
                    })}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {completedOrdersData.map((row, index) => {
                    return (
                      <TableRow key={index}>
                        <TableCell
                          className="tableRowContent"
                          style={
                            row.NeedsRowColor
                              ? { background: `${row.RowColor}` }
                              : {}
                          }
                        >
                          {row.PatientId}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          style={
                            row.NeedsRowColor
                              ? { background: `${row.RowColor}` }
                              : {}
                          }
                        >
                          {row.OrderNumber}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          style={
                            row.NeedsRowColor
                              ? { background: `${row.RowColor}` }
                              : {}
                          }
                        >
                          {row.StoreNumber}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          style={
                            row.NeedsRowColor
                              ? { background: `${row.RowColor}` }
                              : {}
                          }
                        >
                          {row.OrderType}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          style={
                            row.NeedsRowColor
                              ? { background: `${row.RowColor}` }
                              : {}
                          }
                        >
                          {row.OrderStatus}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          style={
                            row.NeedsRowColor
                              ? { background: `${row.RowColor}` }
                              : {}
                          }
                        >
                          {row.ApprovedBy ? row.ApprovedBy : ""}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          style={
                            row.NeedsRowColor
                              ? { background: `${row.RowColor}` }
                              : {}
                          }
                        >
                          {row.VerifiedBy ? row.VerifiedBy : ""}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          style={
                            row.NeedsRowColor
                              ? { background: `${row.RowColor}` }
                              : {}
                          }
                        >
                          {!!row.CreatedOn &&
                            dayjs(row.CreatedOn).format(DATE_FORMAT)}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          style={
                            row.NeedsRowColor
                              ? { background: `${row.RowColor}` }
                              : {}
                          }
                          id={style.actionBtnContainer}
                        >
                          {getVoOrderDetails && (
                            <Box className={style.actionWrapper}>
                              <Image
                                src={EditIcon}
                                width={24}
                                height={20}
                                alt="edit icon"
                                data-testid="edit icon"
                                onClick={() => handleOpenOrderDetails(row.Id)}
                              />
                              <Image
                                src={PrintIcon}
                                width={24}
                                height={20}
                                alt="edit icon"
                                data-testid="edit icon"
                                onClick={() =>
                                  handleOpenRxInfoDetails(
                                    Number(row.OrderNumber)
                                  )
                                }
                              />
                            </Box>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                  {completedOrdersData.length === 0 && isLoading && (
                    <LoadingScreen screenType={LOADING} />
                  )}
                  {!isLoading && completedOrdersData.length === 0 ? (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  ) : null}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={totalTableDataCount}
              page={page}
              setPage={setPage}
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
                data-testid="table-filter"
              />
            ) : null}

            <PrimaryModal
              modalOpen={modalOpen}
              setModalOpen={setModalOpen}
              modalInner={
                <VerificationModalContent
                  modalHeading={tab}
                  usedInComp="CompletedVer"
                  handleClose={() => setModalOpen(false)}
                  orderId={Number(selectedOrderId)}
                />
              }
              cstmStyle={"voVerificationModal"}
            />
            <PrimaryModal
              modalOpen={rxInfoModalOpen}
              setModalOpen={setRxInfoModalOpen}
              modalInner={
                <RxInfoViewDetails
                  handleClose={() => setRxInfoModalOpen(false)}
                  orderId={Number(selectedOrderNumber)}
                />
              }
              cstmStyle={"patientAddNewPrescriptionModal"}
            />
          </div>
        </Box>
      </div>
    </>
  );
};

export default CompletedOrders;
