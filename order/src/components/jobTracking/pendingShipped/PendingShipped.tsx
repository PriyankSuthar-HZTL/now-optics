import dynamic from "next/dynamic";
import React, { FC, FunctionComponent, useEffect, useState } from "react";

import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Typography,
} from "@mui/material";

import useTableFilter from "@root/host/src/hooks/useTableFilter";

import style from "./PendingShipped.module.scss";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";

import { PendingShippedHeader } from "@/constants/jobTracking.constants";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import ApplyFilter from "./ApplyFilter";

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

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

const PendingShipped: FC = () => {
  const loading = useAxiosLoader();
  const [filters, setFilters] = useState("");
  const [order, setOrder] = useState<"desc" | "asc">("desc");
  const [page, setPage] = useState<number>(0);
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [totalCountyCount, setTotalCountyCount] = useState<number>(0);
  const [getCheckCDCView, setCheckCDCView] = useState<boolean>(false);

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(PendingShippedHeader, (filterText) => {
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

  useEffect(() => {
    setCheckCDCView(true);
  }, []);

  return (
    <div>
      <BackdropLoader openLoader={loading} />
      {getCheckCDCView && (
        <Box className={style.mainWrapper}>
          <Box className={style.headerLeft}>
            <Typography className="iris_table_heading">
              Pending Shipped
            </Typography>
          </Box>
          <ApplyFilter />
          <Box sx={{ overflow: "hidden" }}>
            <div className="iris_table">
              <TableContainer sx={{ overflow: "auto" }}>
                <Table sx={{ minWidth: 500 }}>
                  <TableHead>
                    <TableRow>
                      {PendingShippedHeader?.map(
                        (header: any, index: number) => {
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
                                      onClick={(e) =>
                                        handleRequestSort(e, header.id)
                                      }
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
                                  ) : <span className="tableHeadText">
                                        {header.name}
                                      </span>}
                                  {header.isFilter ? (
                                    <div
                                      className="tableHeadIcons"
                                      data-testid="filter-click"
                                      onClick={(e) =>
                                        methods.handleFilterClick(
                                          e,
                                          header,
                                          index
                                        )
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
                        }
                      )}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow
                      sx={{
                        "&:last-child td, &:last-child th": { border: 0 },
                      }}
                    >
                      <TableCell colSpan={6}>No Record Found</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
              <CustomTablePagination
                dataCount={totalCountyCount}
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
      )}
    </div>
  );
};

export default PendingShipped;
