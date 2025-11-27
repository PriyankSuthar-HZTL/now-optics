import { RefundHistoryCol } from "@/constants/patientOrder.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { getRefundHistory } from "@/service/patientOrder.service";
import {
  BaseAxiosErrorType,
  GetRefundHistoryResult,
} from "@/types/orderTab.types";
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  DATE_FORMAT,
  LOADING,
  NO_RECORD_FOUND,
} from "@root/host/src/constants/common.constants";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import dayjs from "dayjs";
import dynamic from "next/dynamic";
import { FC, useEffect, useState } from "react";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;
const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;
const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

type RefundHistoryProps = {
  id: number;
  setLoading?: (value: boolean) => void;
  handleShowMsg?: (msg: string, err: boolean) => void;
  enableRetryRefund?: boolean;
  seconds?: number;
};

const RefundHistory: FC<RefundHistoryProps> = ({
  id,
  setLoading,
  handleShowMsg,
  enableRetryRefund,
  seconds,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const { showSnackBar } = useSnackBar();
  const [filters, setFilter] = useState("");
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<string>("RefundDate");
  const [dataCount, setDataCount] = useState<number>(0);
  const [data, setData] = useState<GetRefundHistoryResult["Results"]>([]);

  useEffect(() => {
    setLoading && setLoading(isLoading);
  }, [isLoading]);

  const getRefundHistoryGrid = async () => {
    try {
      setIsLoading(true);
      const params = tableQueryParams(page, rowsPerPage, order, orderBy);
      const {
        data: { Result },
      } = await getRefundHistory(id, params, filters || "");
      setData(Result.Results);
      setDataCount(Result.PageCount);
      setIsLoading(false);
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

      setIsLoading(false);
    }
  };

  useEffect(() => {
    id && getRefundHistoryGrid();
  }, [id, page, rowsPerPage, order, orderBy, filters]);

  useEffect(() => {
    if (id && enableRetryRefund && seconds === 0) {
      getRefundHistoryGrid();
    }
  }, [enableRetryRefund, seconds]);

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(RefundHistoryCol, (filters) => {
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

  return (
    <div className="iris_table">
      <TableContainer sx={{ overflow: "auto" }}>
        <Table sx={{ minWidth: 500 }}>
          <TableHead>
            <TableRow>
              {RefundHistoryCol.map((header, index) => (
                <TableCell key={index} className="tableHeadContent">
                  <div className="textIconWrapper">
                    {header.isSort ? (
                      <div
                        data-testid={`sort-click-${header.id}`}
                        onClick={(e) => handleRequestSort(e, header.id)}
                      >
                        <TableSortLabel
                          active={orderBy === header.id}
                          direction={orderBy === header.id ? order! : "asc"}
                        >
                          <span className="tableHeadText">{header.name}</span>
                        </TableSortLabel>
                      </div>
                    ) : (
                      <span className="tableHeadText">{header.name}</span>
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
            {data.map((row, index) => {
              return (
                <TableRow key={index}>
                  <TableCell
                    className={`tableRowContent`}
                    data-testid={`rowData-OrderGroupId-${row?.Id}`}
                  >
                    {row.Id}
                  </TableCell>
                  <TableCell
                    className="tableRowContent"
                    data-testid={`rowData-OrderStatus-${row?.Id}`}
                  >
                    {row.RefundType}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {!!row.CloverReferenceId && row.CloverReferenceId}
                  </TableCell>
                  <TableCell
                    className="tableRowContent"
                    data-testid={`rowData-CreatedOn-${row?.Id}`}
                  >
                    {dayjs(row.RefundDate).format(DATE_FORMAT)}
                  </TableCell>
                  <TableCell
                    className="tableRowContent"
                    data-testid={`rowData-StoreNumber-${row?.Id}`}
                  >
                    ${row?.RefundAmount?.toFixed(2) ?? "0.00"}
                  </TableCell>

                  <TableCell
                    className="tableRowContent"
                    data-testid={`rowData-Payment-${row?.Id}`}
                  >
                    {row.RefundReason}
                  </TableCell>
                  <TableCell
                    className="tableRowContent"
                    data-testid={`rowData-TotalAmount-${row?.Id}`}
                  >
                    {`${row.Remark}`}
                  </TableCell>
                </TableRow>
              );
            })}
            {data.length === 0 && isLoading && (
              <LoadingScreen screenType={LOADING} />
            )}
            {!isLoading && data.length === 0 ? (
              <LoadingScreen screenType={NO_RECORD_FOUND} />
            ) : null}
          </TableBody>
        </Table>
      </TableContainer>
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
      <CustomTablePagination
        dataCount={dataCount}
        page={page}
        setPage={setPage}
        setRowsPerPage={setRowsPerPage}
        rowsPerPage={rowsPerPage}
      />
    </div>
  );
};

export default RefundHistory;
