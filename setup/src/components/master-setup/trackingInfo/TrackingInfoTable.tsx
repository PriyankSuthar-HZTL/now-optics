import dynamic from "next/dynamic";
import React, { FunctionComponent, useState, useEffect, FC } from "react";
import dayjs from "dayjs";
import { DATE_FORMAT } from "../../../../../host/src/constants/common.constants";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  Button,
  Typography,
  AlertColor,
  TableSortLabel,
  FormControl,
  MenuItem,
  Select,
} from "@mui/material";

import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";

import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";

import { Order } from "@/types/BaseInput.types";

import { IconDTO } from "@root/host/src/types/IconSVG.types";

import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

import style from "../MasterSetup.module.scss";
import { DropdownDTO, TrackingInfoDTO } from "@/types/masterSetup.types";
import {
  DescriptionFilterDropdown,
  GetAllTrackingInfo,
} from "@/service/masterSetup.service";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as FunctionComponent<TableFilterDTO>;

const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as FunctionComponent<CustomTablePaginationDTO>;

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as FunctionComponent<LoadingScreenPropsDTO>;

const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const TrackingInfoTable: FC<{ tab: string; tabHeader: any }> = ({
  tab,
  tabHeader,
}) => {

  const isLoading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [filters, setFilters] = useState("");
  const [selectedVendor, setSelectedVendor] = useState("-1");
  const [order, setOrder] = useState<Order>("desc");
  const [page, setPage] = useState<number>(0);
  const [orderBy, setOrderBy] = useState<string>("id");
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [trackingInfoTable, setTrackingInfoTable] = useState<TrackingInfoDTO[]>([]);
  const [descriptionList, setDescriptionList] = useState<DropdownDTO[]>([]);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [totalTrackingInfoCount, setTotalTrackingInfoCount] = useState<number>(0);
  const [dropdownFilters, setDropdownFilters] = useState<string>("");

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

  const getTrackingInfoTableData = (dropdownFilters = "") => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetAllTrackingInfo(`${filters},${dropdownFilters}` || "", params)
      .then((res) => {
        const data = res?.data?.Result;
        setTrackingInfoTable(data?.Results);
        setTotalTrackingInfoCount(Number(data?.RowCount));
        setReloadButtonDisabled(false);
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
    DescriptionFilterDropdown()
      .then((data) => {
        setDescriptionList(data.data.Result);
      })
      .catch((err) => {
       showSnackBar(
         err?.response
           ? err?.response?.data?.Error?.Message
           : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
         SNACKBAR_COLOR_TYPE.ERROR as AlertColor
       );
      });
   
  }, []);

  useEffect(() => {
    getTrackingInfoTableData(dropdownFilters);
  }, [page, rowsPerPage, order, orderBy, filters]);

  useNonInitialEffect(() => {
    if (filters) {
      methods.reset();
    } else {
      if (page === 0) {
        getTrackingInfoTableData();
      } else {
        setPage(0);
      }
    }
  }, []);

  const handleDropdownChange = (isVendor: boolean, value: string) => {
    let newDropdownFilter = "";
    if (value !== "-1") newDropdownFilter += `EntityTypeId:eq:${value},`;

    if (page === 0) getTrackingInfoTableData(newDropdownFilter);
    setDropdownFilters(newDropdownFilter);
    setPage(0);
  };

  const handleReload = () => {
    getTrackingInfoTableData();
  };


  return (
    <>
      <BackdropLoader openLoader={isLoading} />
      <div>
        <Box className={style.tableHeader}>
          <Box className={style.headerLeft}>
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
        </Box>
        <Box className={style.controls}>
          <Box className={style.selectOptionBox}>
            <label className={style.formLabel}>Select Description</label>
            <FormControl className={style.selectSection}>
              <Select
                value={selectedVendor}
                className={style.selectBox}
                onChange={(e) => {
                  setSelectedVendor(e.target.value);
                  handleDropdownChange(true, e.target.value);
                }}
              >
                <MenuItem classes={{ root: style.option }} value={"-1"}>
                  Select Description
                </MenuItem>
                {descriptionList.map((vendor, index) => (
                  <MenuItem
                    key={index}
                    value={vendor.Id}
                    classes={{ root: style.option }}
                  >
                    {vendor.Description}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </Box>
        <Box sx={{ maxWidth: 1620, overflow: "hidden" }}>
          <div className="iris_table">
            <TableContainer sx={{ overflow: "auto" }}>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {tabHeader.map((header: any, index: number) => {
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
                                    orderBy === header?.id ? order! : "asc"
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
                  {trackingInfoTable.map((row, index) => {
                    return (
                      <>
                        <TableRow key={index}>
                          <TableCell className="tableRowContent">
                            {row?.EntityTypeDescription}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.EntityId}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.TrackingNumber}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.IsDelivered ? "Yes" : "No"}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.DeliveryDate &&
                              dayjs(new Date(row.DeliveryDate)).format(
                                DATE_FORMAT
                              )}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.ApproxDeliveryDate &&
                              dayjs(new Date(row.ApproxDeliveryDate)).format(
                                DATE_FORMAT
                              )}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.CreatedOn &&
                              dayjs(new Date(row.CreatedOn)).format(
                                DATE_FORMAT
                              )}
                          </TableCell>
                        </TableRow>
                      </>
                    );
                  })}
                  {trackingInfoTable.length === 0 && isLoading && (
                    <LoadingScreen screenType={LOADING} />
                  )}
                  {!isLoading && trackingInfoTable.length === 0 ? (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  ) : null}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={totalTrackingInfoCount}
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
      </div>
    </>
  );
};

export default TrackingInfoTable;
