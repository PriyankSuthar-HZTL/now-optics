import React, { useEffect, useState } from "react";
import style from "./OrderStatusTableModal.module.scss";
import { Box, Button, TableSortLabel, Typography } from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";

import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "../../../../../host/src/constants/common.constants";
import {
  AlertColor,
  Table,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { OrderStatusHeader } from "@/constants/jobTracking.constants";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { OrderStatusTableDTO } from "@/types/jobTracking.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { GetOrderStatusTableApi } from "@/service/jobTracking.service";
import dayjs from "dayjs";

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
const OrderStatusTableModal = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  orderId: string;
  setOrderId: React.Dispatch<React.SetStateAction<number>>;
  orderNumber?: string;
}) => {
  const { showSnackBar } = useSnackBar();
  const handleClose = () => {
    props.setModalOpen(false);
    props.setOrderId(0);
  };
  const [dataRowCount, setDataDataRowCount] = useState<number>(0);

  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = React.useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("CreatedOn");

  const [filters, setFilter] = useState("");
  const [isReload, setIsReload] = useState(false);
  const [getTableData, setTableData] = useState<OrderStatusTableDTO[]>([]);
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(OrderStatusHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const handleSort = (fieldKey: keyof OrderStatusTableDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  useEffect(() => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetOrderStatusTableApi(props.orderId, params, filters || "")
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
  }, [props.orderId, page, rowsPerPage, order, orderBy, filters, isReload]);

  return (
    <Box className={style.addUserRoleModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          Order Status History for Order Number : {props.orderNumber}
        </Typography>
        <Button
          className={style.crossBtn}
          data-testid="add-user-role-modal-close-button"
          onClick={handleClose}
        >
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box>
        <div className="iris_table">
          <TableContainer sx={{ overflow: "auto" }}>
            <Table sx={{ minWidth: 500 }}>
              <TableHead>
                <TableRow>
                  {OrderStatusHeader.map((header, index) => (
                    <TableCell key={index} className="tableHeadContent">
                      <div className="textIconWrapper">
                        {header.isSort ? (
                          <div
                            data-testid={`sort-button-${header.id}`}
                            className="tableHeadIcons"
                            onClick={() =>
                              handleSort(header.id as keyof OrderStatusTableDTO)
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
                  getTableData?.map((row, index) => {
                    return (
                      <TableRow
                        key={index}
                        data-testid="user-setup-user-table-rows"
                      >
                        <TableCell
                          className="tableRowContent"
                          data-testid={`table-cell-Description`}
                        >
                          {row?.Description}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          data-testid={`table-cell-CreatedOn`}
                        >
                          {dayjs(row?.CreatedOn as string).format(
                            "MM/DD/YYYY hh:mm:ss A"
                          )}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          data-testid={`table-cell-CreatedBy`}
                        >
                          {row?.CreatedBy}
                        </TableCell>
                      </TableRow>
                    );
                  })
                ) : (
                  <TableRow
                    sx={{
                      "&:last-child td, &:last-child th": { border: 0 },
                    }}
                  >
                    <TableCell colSpan={3}>No Record Found</TableCell>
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

export default OrderStatusTableModal;
