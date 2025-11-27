import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import dynamic from "next/dynamic";
import React, { FunctionComponent, MouseEvent, useEffect, useState } from "react";
import {
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  Tooltip,
  Button,
  AlertColor,
  Typography,
} from "@mui/material";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import {
  RXILogsHeader,
  RXI_BREADCRUMB,
  RXI_FROM_JOB_HISTORY_BREADCRUMB,
  RXI_SUCCESS_MESSAGE,
} from "@/constants/rxiLogs.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import TableSortLabel from "@mui/material/TableSortLabel";

import style from "./RxiLogs.module.scss";
import { RXIOrderDTO } from "@/types/rxiLogs.types";
import { DownloadFile } from "@root/host/src/utils/common.utils";
import { AddNewRXILog, DownLoadRXILog, DownLoadTraceFile, GetRXILogsData } from "@/service/rxilogs.service";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { DATE_TIME_FORMAT, SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/context/SnackbarContext";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { RXI_Permission } from "@/constants/rxiLogs.permission";
import dayjs from "dayjs";
import AddRxiRetry from "./modal/AddRxiRetry";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import Image from "next/image";
import RXIIcon from "@root/assets/Images/icons/rx-i.svg";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import { useRouter } from "next/router";

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as FunctionComponent<TableFilterDTO>;

const CustomTablePagination = dynamic(() => import("host/CustomTablePagination"), {
  ssr: false,
}) as FunctionComponent<CustomTablePaginationDTO>;

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

dayjs.extend(utc);
dayjs.extend(timezone);

export const UtcToEstConverter = (utcTime: string) => {
  // Converting UTC time to EST (accounting for daylight saving time)
  const estTime = dayjs.utc(utcTime).tz("America/New_York");

  return estTime;
};

const RXILogsTable = () => {
  const { showSnackBar } = useSnackBar();
  const [pageNo, setPageNo] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(15);
  const [filters, setFilters] = useState("");
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const [gridCount, setGridCount] = useState<number>(0);
  const [gridData, setGridData] = useState<RXIOrderDTO[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [selectedData, setSelectedData] = useState<RXIOrderDTO | null>(null);
  const [openAddRxiRetry, setOpenAddRxiRetry] = useState(false);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [isShowRXIAdd, isShowDownloadTrace, isShowDownloadRXI] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: RXI_Permission.RXI_GRID_ACTION_BTN,
    })
  ) as boolean[];

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPageNo(0);
    setRowsPerPage(rowsPerPage);
  };
  const handleRequestSort = (event: MouseEvent<unknown>, property: string) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } = useTableFilter(RXILogsHeader, (filterText) => {
    setPageNo(0);
    setFilters(filterText);
  });
  const handleDownLoadRXI = (orderId: string) => {
    setLoading(true);
    DownLoadRXILog(orderId)
      .then((res) => {
        const data = res?.data?.Result;
        DownloadFile(data);
      })
      .catch((err) => {
        showSnackBar(
          err.response.data.Error.Message ? err.response.data.Error.Message : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };
  const handleDownLoadTraceFile = (orderId: string) => {
    setLoading(true);
    DownLoadTraceFile(orderId)
      .then((res) => {
        const data = res?.data?.Result;
        DownloadFile(data);
      })
      .catch((err) => {
        showSnackBar(
          err.response.data.Error.Message ? err.response.data.Error.Message : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };
  const handleAddRXI = (orderId: number) => {
    setLoading(true);
    AddNewRXILog({
      orderId,
    })
      .then((res) => {
        getRXILogsTableData();
        showSnackBar(
          res.data?.SuccessMessage ? res.data?.SuccessMessage : RXI_SUCCESS_MESSAGE.RXI_ADD_NEW_ORDER_SUCCESS,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response.data.Error.Message ? err.response.data.Error.Message : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleReload = () => {
    getRXILogsTableData();
  };

  const getRXILogsTableData = async () => {
    setLoading(true);
    setReloadButtonDisabled(true);
    const params = tableQueryParams(pageNo, rowsPerPage, order, orderBy);
    GetRXILogsData(filters || "", params)
      .then((res) => {
        setReloadButtonDisabled(false);
        const data = res?.data?.Result;
        setGridData(data?.Results);
        setGridCount(Number(data?.RowCount));
      })
      .catch((error) => {
        setReloadButtonDisabled(false)
        showSnackBar(
          error.response ? error.response.data.Error?.Message : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    getRXILogsTableData();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageNo, rowsPerPage, filters, order, orderBy]);

  const router = useRouter();

  return (
    <div className={style.rxiWrapper}>
      <Box ml={-1.5}>
        <Breadcrumb links={router.query?.referer === "job-history" ? RXI_FROM_JOB_HISTORY_BREADCRUMB : RXI_BREADCRUMB} />
      </Box>
      <div className="cardSection">
        <Box className={style.rxiHeader}>
          <Box className={style.headerLeft}>
            <Typography
              className="iris_table_heading"
              data-testid="dc-heading"
            >
              RXI Logs
            </Typography>
            <Button
              className={`${style.reloadButton} reloadButton`}
              disabled={reloadButtonDisabled}
              data-testid="reload-button"
              onClick={() => {
                if (filters) {
                  methods.reset();
                } else {
                  getRXILogsTableData();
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
        <div className="iris_table">
          <TableContainer sx={{ overflow: "auto" }}>
            <Table sx={{ minWidth: 500 }}>
              <TableHead>
                <TableRow>
                  {RXILogsHeader.map((header, index) => (
                    <TableCell sx={{ width: header.width }} key={index} className="tableHeadContent">
                      <div className="textIconWrapper">
                        {header.isSort ? (
                          <div
                            className="tableHeadIcons"
                            data-testid="sort-click"
                            onClick={(e) => handleRequestSort(e, header.id)}
                          >
                            <TableSortLabel active={orderBy === header.id} direction={orderBy === header.id ? order : "asc"}>
                              <span className="tableHeadText">{header.name}</span>
                            </TableSortLabel>
                          </div>
                        ) : (
                          <span className="tableHeadText">{header.name}</span>
                        )}
                        {header.isFilter ? (
                          <div
                            onClick={(e) => methods.handleFilterClick(e, header, index, header.defaultFilterOption)}
                            className={style.headerIcon}
                            data-testid={`filter-icon-${header.id}`}
                          >
                            <IconSVG width="20" height="16" viewBox="0 0 20 16" fill="#7B7E7B" name="filter_solid_icon" />
                          </div>
                        ) : null}
                      </div>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              {gridData && gridData.length ? (
                <TableBody>
                  {gridData.map((row, index) => {
                    const ProcessRxidate = row.ProcessRxidate
                      ? dayjs(UtcToEstConverter(row.ProcessRxidate)).format(DATE_TIME_FORMAT)
                      : "NA";
                    const SendRxiactualDate = row.SendRxiactualDate
                      ? dayjs(UtcToEstConverter(row.SendRxiactualDate)).format(DATE_TIME_FORMAT)
                      : "NA";
                    const SendRxiapproxDate = row.SendRxiapproxDate
                      ? dayjs(UtcToEstConverter(row.SendRxiapproxDate)).format(DATE_TIME_FORMAT)
                      : "NA";
                    return (
                      <TableRow key={index}>
                        <TableCell className="tableRowContent">{row.OrderNumber}</TableCell>
                        <TableCell className="tableRowContent">{ProcessRxidate}</TableCell>
                        <TableCell className="tableRowContent">{row.LocationName || "NA"}</TableCell>
                        <TableCell className="tableRowContent">{row.IsPofHold ? "Yes" : "No"}</TableCell>
                        <TableCell className="tableRowContent">{row.IsTraceDataPending ? "Yes" : "No"}</TableCell>
                        <TableCell className="tableRowContent">{SendRxiactualDate}</TableCell>
                        <TableCell className="tableRowContent">{SendRxiapproxDate}</TableCell>
                        <TableCell className="tableRowContent">{row.CreatedByStoreNumber}</TableCell>
                        <TableCell className="tableRowContent">{row.CurrentOrderStatus}</TableCell>
                        <TableCell className="tableRowContent">{row.Remark || "NA"}</TableCell>
                        <TableCell className="tableRowContent">
                          <div
                            className="actionIconWrapper"
                            style={{
                              alignItems: "center",
                              width: "100%",
                              justifyContent: "space-around",
                            }}
                          >
                            <div
                              style={{
                                width: "33%",
                              }}
                            >
                              {isShowRXIAdd ? (
                                <Tooltip title="Add RXI Retry" arrow>
                                  <IconButton
                                    onClick={() => {
                                      setOpenAddRxiRetry(true);
                                      setSelectedData(row);
                                    }}
                                  >
                                    <IconSVG width="24" height="24" viewBox="0 0 576 512" fill="#7B7E7B" name="share_icon" />
                                  </IconButton>
                                </Tooltip>
                              ) : null}
                            </div>

                            <div
                              style={{
                                width: "33%",
                              }}
                            >
                              {isShowDownloadRXI ? (
                                <Tooltip title="Download RXI Log" arrow>
                                  <IconButton onClick={() => handleDownLoadRXI(row.Id.toString())}>
                                    <Image src={RXIIcon} alt="view" height={28} width={28} className={style.viewImageStyle} />
                                  </IconButton>
                                </Tooltip>
                              ) : null}
                            </div>

                            <div
                              style={{
                                width: "33%",
                              }}
                            >
                              {isShowDownloadTrace ? (
                                <Tooltip title="Download Trace File" arrow>
                                  <IconButton onClick={() => handleDownLoadTraceFile(row.Id.toString())}>
                                    <IconSVG
                                      width="24"
                                      height="24"
                                      viewBox="0 0 512 512"
                                      fill="#7B7E7B"
                                      name="file_download_icon"
                                    />
                                  </IconButton>
                                </Tooltip>
                              ) : null}
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              ) : (
                <TableBody>
                  {" "}
                  <TableRow
                    sx={{
                      "&:last-child td, &:last-child th": { border: 0 },
                    }}
                  >
                    <TableCell colSpan={6}>
                      <Box component="text" className="noRecordFoundTxt">
                        {loading ? "Loading..." : "No record found"}
                      </Box>
                    </TableCell>
                  </TableRow>
                </TableBody>
              )}
            </Table>
          </TableContainer>

          <PrimaryModal
            cstmStyle="operationCommandDamageLensModal"
            modalOpen={openAddRxiRetry}
            setModalOpen={setOpenAddRxiRetry}
            modalInner={
              <AddRxiRetry
                handleOpen={() => setOpenAddRxiRetry(false)}
                handleLoading={(loading: boolean) => {
                  setLoading(loading);
                }}
                selectedOrder={selectedData}
                handleReload={handleReload}
              />
            }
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
        </div>
      </div>
      <BackdropLoader openLoader={loading} />
    </div>
  );
};

export default RXILogsTable;
