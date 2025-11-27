import React, { useState } from "react";
import {
  Box,
  Button,
  Table,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  Typography,
  TableBody,
  TableSortLabel,
} from "@mui/material";
import style from "./Uphold.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { UpHoldTableHeader } from "@/constants/exchangeMenu.constants";
import { Order, UpHoldTableDataResultDTO } from "@/types/exchangeMenu.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import dayjs from "dayjs";
import { DATE_FORMAT } from "@root/host/src/constants/common.constants";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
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

const Uphold = (props: {
  setUpHoldModalConfimationBox: React.Dispatch<React.SetStateAction<boolean>>;
  setUpHoldModal: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = React.useState<Order>("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("OrderNumber");
  const [filters, setFilter] = useState("");
  const [upholdData, setUpholdData] = useState<UpHoldTableDataResultDTO[]>([]);
  const [rowCount, setDataRowCount] = useState<number>(0);
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(UpHoldTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const isLoading = useAxiosLoader();
  const handleSort = (fieldKey: keyof UpHoldTableDataResultDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };
  const headers = () => {
    return UpHoldTableHeader.filter((header: any) => {
      if (header.id !== "Action") {
        return header;
      }
    });
  };
  return (
    <Box className={style.storeContainer}>
      <Box className={style.storeHeader}>
        <Box className={style.headerLeft}>
          <Typography className="iris_table_heading">Uphold</Typography>
        </Box>
        <Button
          className={style.crossBtn}
          data-testid="add-user-role-modal-close-button"
          onClick={() => props.setUpHoldModal(false)}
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
                          data-testid={`sort-button-${header.id}`}
                          className="tableHeadIcons"
                          onClick={() =>
                            handleSort(
                              header.id as keyof UpHoldTableDataResultDTO
                            )
                          }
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
              {upholdData?.length > 0 ? (
                upholdData?.map((row, index) => {
                  return (
                    <TableRow
                      key={index}
                      data-testid="user-setup-user-table-rows"
                    >
                      <TableCell
                        className="tableRowContent"
                        data-testid={`table-cell-first-name`}
                      >
                        {row?.OrderNumber}
                      </TableCell>
                      <TableCell
                        className="tableRowContent"
                        data-testid={`table-cell-last-name`}
                      >
                        {dayjs(row?.OrderDate).format(DATE_FORMAT)}
                      </TableCell>
                      <TableCell
                        className="tableRowContent"
                        data-testid={`table-cell-email`}
                      >
                        {row?.PatientID}
                      </TableCell>
                      <TableCell
                        className="tableRowContent"
                        data-testid={`table-cell-pay-roll-id`}
                      >
                        {row?.PatientName}
                      </TableCell>
                      <TableCell
                        className="tableRowContent"
                        data-testid={`table-cell-user-type`}
                      >
                        {row?.Type}
                      </TableCell>
                      <TableCell
                        className="tableRowContent"
                        data-testid={`table-cell-user-type`}
                      >
                        {row?.FrameInfo}
                      </TableCell>
                      <TableCell
                        className="tableRowContent"
                        data-testid={`table-cell-user-type`}
                      >
                        {dayjs(row?.HoldDate).format(DATE_FORMAT)}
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
                  <TableCell colSpan={7}>
                    {!isLoading && upholdData.length === 0
                      ? "No Record Found"
                      : "Loading..."}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
      <CustomTablePagination
        dataCount={rowCount}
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
      <Box className={style.floatRight}>
        <Button
          color="inherit"
          className={style.addButton}
          onClick={() => props.setUpHoldModalConfimationBox(true)}
          sx={{ mr: 1 }}
        >
          Uphold POF
        </Button>
      </Box>
    </Box>
  );
};

export default Uphold;
