import React, { useState, useEffect, FunctionComponent } from "react";
import style from "./History.module.scss";
import dynamic from "next/dynamic";
import {
  Box,
  Button,
  Typography,
  Table,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  AlertColor,
  TableSortLabel,
} from "@mui/material";
import dayjs from "dayjs";
import { JobTransferHistoryTableHeader } from "@/constants/jobTracking.constants";
import { JobTransferHistoryTableDTO } from "@/types/jobTracking.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";

import { GetDCListApi, GetJobHistoryApi } from "@/service/jobTracking.service";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";

import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { useRouter } from "next/router";
import useAxiosLoader from "@/hooks/useAxiosLoader";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;
const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;
const History = () => {
  const { showSnackBar } = useSnackBar();
  const loading = useAxiosLoader();
  const router = useRouter();
  const [getDistributionCenter, setDistributionCenter] = useState<any[]>([]);
  const [getTableData, setTableData] = useState<JobTransferHistoryTableDTO[]>(
    []
  );
  useEffect(() => {
    GetDCListApi().then((res) => {
      setDistributionCenter(res.data.Result);
    });
  }, []);

  const [dataRowCount, setDataDataRowCount] = useState<number>(0);

  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = React.useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("Id");

  const [filters, setFilter] = useState("");
  const [isReload, setIsReload] = useState(false);
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(JobTransferHistoryTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const handleSort = (fieldKey: keyof JobTransferHistoryTableDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleGetJobTrackingParentTableApi = () => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    const batchId = router.query?.batchId;
    let modifiedFilters = filters;
    if (batchId) {
      modifiedFilters = `${filters},BatchId:eq:${batchId}`;
    }
    GetJobHistoryApi(params, modifiedFilters || "")
      .then((res) => {
        const data = res?.data?.Result;
        setTableData(data?.Results);
        setDataDataRowCount(data?.RowCount);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  useEffect(() => {
    handleGetJobTrackingParentTableApi();
  }, [page, rowsPerPage, order, orderBy, filters, isReload, router?.query]);

  return (
    <Box className={style.addUpdateStatusModalWrapper}>
      <BackdropLoader openLoader={loading} />
      <Box className="cardSection">
        <div className={style.headingLeft}>
          <Typography className="iris_table_heading">History</Typography>
        </div>

        <div className="iris_table">
          <TableContainer sx={{ overflow: "auto", marginTop: "3rem" }}>
            <Table sx={{ minWidth: 500 }}>
              <TableHead>
                <TableRow>
                  {JobTransferHistoryTableHeader.map((header, index) => (
                    <TableCell key={index} className="tableHeadContent">
                      <div className="textIconWrapper">
                        {header.isSort ? (
                          <div
                            data-testid={`sort-button-${header.id}`}
                            className="tableHeadIcons"
                            onClick={() =>
                              handleSort(
                                header.id as keyof JobTransferHistoryTableDTO
                              )
                            }
                          >
                            <TableSortLabel
                              active={orderBy === header.id}
                              direction={orderBy === header.id ? order : "asc"}
                            >
                              <span className="tableHeadText">
                                {header.name}
                              </span>
                            </TableSortLabel>
                          </div>
                        ) : (
                          <span className="tableHeadText">{header.name}</span>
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
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {getTableData.length !== 0 ? (
                  getTableData?.map(
                    (row: JobTransferHistoryTableDTO, index: number) => {
                      return (
                        <TableRow
                          key={index}
                          data-testid="user-setup-user-table-rows"
                          className={`${style.pointer} ${style.hoverCls}`}
                        >
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-order-number`}
                          >
                            {row?.OrderNumber}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-store-number`}
                          >
                            {row?.FromDc}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-dc`}
                          >
                            {row?.ToDc}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-dc`}
                          >
                            {row?.FromStore}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-order-datetime`}
                          >
                            {dayjs(row?.TransferDate as string).format(
                              "MM/DD/YYYY hh:mm:ss A"
                            )}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-bin`}
                          >
                            {row?.IsSuccess ? "True" : "False"}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-bin`}
                          >
                            {row?.ModeOfTransfer}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-bin`}
                          >
                            {row?.TransferReason}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-bin`}
                          >
                            {row?.Remark}
                          </TableCell>{" "}
                        </TableRow>
                      );
                    }
                  )
                ) : (
                  <TableRow
                    sx={{
                      "&:last-child td, &:last-child th": { border: 0 },
                    }}
                  >
                    <TableCell colSpan={6}>
                      <LoadingScreen screenType={NO_RECORD_FOUND} />
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <CustomTablePagination
            dataCount={dataRowCount}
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
        </div>
      </Box>
    </Box>
  );
};

export default History;

export const ModalActionButton = (props: {
  dataTestid: string;
  actionName: string;
  disabled?: boolean;
  className?: string;
}) => {
  return (
    <>
      <Button
        type="submit"
        fullWidth
        variant="contained"
        className={props.className ? props.className : style.addBtn}
        data-testid={props.dataTestid}
        disabled={props.disabled}
      >
        {props.actionName}
      </Button>
    </>
  );
};
