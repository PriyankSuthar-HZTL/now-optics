import dynamic from "next/dynamic";
import React, { FC, FunctionComponent, useEffect, useState } from "react";

import {
  Box,
  Button,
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

import style from "./ByOrder.module.scss";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";

import useAxiosLoader from "@/hooks/useAxiosLoader";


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

const ByOrderTable: FC<{ tab: string; tabHeader: any }> = ({
  tab,
  tabHeader,
}) => {
  const loading = useAxiosLoader();
  const [filters, setFilters] = useState("");
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState<number>(0);
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [viewDeactivatedCounties, setViewDeactivatedCounties] =
    useState<boolean>(false);
  const [totalCountyCount, setTotalCountyCount] = useState<number>(0);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);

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

  useEffect(() => {
    // getCountyTableData();
  }, [viewDeactivatedCounties, page, rowsPerPage, order, orderBy, filters]);

  const handleReload = () => {
    // getCountyTableData();
  };

  return (
    <div>
      <BackdropLoader openLoader={loading} />
      <>
        <Box className={style.tableWrapper}>
          <Box className={style.tableHeader}>
            <Typography className="iris_table_heading">{tab}</Typography>
            <Button
              className={`${style.reloadButton} reloadButton`}
              onClick={() => {
                if (filters) {
                  methods.reset();
                } else {
                  handleReload();
                }
              }}
              disabled={reloadButtonDisabled}
              data-testid="reload-button"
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
          <Box sx={{ maxWidth: 1620, overflow: "hidden" }}>
            <div className="iris_table">
              <TableContainer sx={{ overflow: "auto" }}>
                <Table sx={{ minWidth: 500 }}>
                  <TableHead>
                    <TableRow>
                      {tabHeader?.map((header: any, index: number) => {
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
                      })}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {[]?.length > 0 ? (
                      [].map((row, index) => {
                        return (
                          <TableRow key={index}>
                            <TableCell className="tableRowContent">
                              {row}
                            </TableCell>
                            <TableCell className="tableRowContent">
                              {row}
                            </TableCell>
                            <TableCell className="tableRowContent">
                              {row}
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
                        <TableCell colSpan={6}>No Record Found</TableCell>
                      </TableRow>
                    )}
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
      </>
    </div>
  );
};

export default ByOrderTable;
