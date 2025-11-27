/* eslint-disable react-hooks/exhaustive-deps */
import {
  AlertColor,
  Box,
  Button,
  FormControl,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { ReplenishmentTableHeader } from "@/constants/replenishment.constants";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import { CustomTablePaginationDTO } from "../../../../../host/src/types/customTablePagination.types";
import {
  getReplenishmentGrid,
  getStatusDropdownList,
  getVendorDropdownList,
} from "@/service/replenishment.service";
import { tableQueryParams } from "../../../../../host/src/utils/getTableQueryParams";
import { AxiosError } from "axios";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import { STORE_ERROR_MESSAGE } from "../../../../../host/src/constants/store.constants";
import {
  DEBOUNCE_TIME_FOR_FUNCTION,
  LOADING_TEXT,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "../../../../../host/src/constants/common.constants";
import {
  DropdownDTO,
  ReplenishmentTableDTO,
} from "@/types/replenishment.types";
import dayjs from "dayjs";
import { DATE_FORMAT } from "../../../../../host/src/constants/common.constants";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { TableFilterDTO } from "../../../../../host/src/types/TableFilter.types";
import ReplenishmentDetailModal from "../ReplenishmentDetailModal/ReplenishmentDetailModal";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import style from "./ReplenishmentTable.module.scss";
import Image from "next/image";
import printIcon from "../../../../../assets/Images/icons/printIcon.svg";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { useAppSelector } from "@root/host/src/store/useStore";
import Permissions from "@/constants/inventory-permission.constant";
import useDebounceFunction from "@root/host/src/hooks/useDebounceFunction";

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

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

const ReplenishmentTable = ({
  ReplenishmentFrequencyButton,
}: {
  ReplenishmentFrequencyButton: React.ReactNode;
}) => {
  const [vendorsList, setVendorsList] = useState<DropdownDTO[]>([]);
  const [selectedVendor, setSelectedVendor] = useState("-1");
  const [statusList, setStatusList] = useState<DropdownDTO[]>([]);
  const [selectedStatus, setSelectedStatus] = useState("-1");
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const [filters, setFilters] = useState("");
  const [replenishmentData, setReplenishmentData] = useState<
    ReplenishmentTableDTO[]
  >([]);
  const [replenishmentDataRowCount, setReplenishmentDataRowCount] = useState(0);
  const [selectedReplenishmentId, setSelectedReplenishmentId] = useState(0);
  const [showReplenishmentDetailModal, setShowReplenishmentDetailModal] =
    useState(false);
  const [dropdownFilters, setDropdownFilters] = useState<string>("");
  const [orderNumberText, setOrderNumberText] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const [isInventoryReplenishmentViewDetailsPermission] = useAppSelector(
    (state) =>
      GetPermissionConfig({
        ...state,
        permissionName: [Permissions.INVENTORY_REPLENISHMENT.VIEW_DETAILS],
      })
  ) as boolean[];

  const { showSnackBar } = useSnackBar();

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(ReplenishmentTableHeader, (filterText) => {
      setPage(0);
      setFilters(filterText);
    });

  const getReplenishmentTableData = (
    dropdownFilters = "",
    orderNumber = ""
  ) => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getReplenishmentGrid(
      `${filters},${dropdownFilters}` || "",
      params,
      orderNumber
    )
      .then((data) => {
        setReplenishmentData(data.data.Result.Results);
        setReplenishmentDataRowCount(data.data.Result.RowCount);
      })
      .catch((err) => {
        if (err?.response?.status === 404) {
          setReplenishmentData([]);
          setReplenishmentDataRowCount(0);
        } else {
          const errorMessage = (err as AxiosError).message
            ? (err as AxiosError).message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        }
      })
      .finally(() => setIsLoading(false));
  };

  const getReplenishmentDataDebounced = useDebounceFunction(() => {
    getReplenishmentTableData(dropdownFilters, orderNumberText);
  }, DEBOUNCE_TIME_FOR_FUNCTION);

  useEffect(() => {
    getVendorDropdownList()
      .then((data) => {
        setVendorsList(data.data.Result);
      })
      .catch((err) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
    getStatusDropdownList()
      .then((data) => {
        setStatusList(data.data.Result);
      })
      .catch((err) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  }, []);

  useEffect(() => {
    getReplenishmentDataDebounced();
  }, [page, rowsPerPage, order, orderBy, filters]);

  const handleDropdownChange = (isVendor: boolean, value: string) => {
    let newDropdownFilter = "";
    if (isVendor) {
      if (selectedStatus !== "-1")
        newDropdownFilter += `Status:eq:${selectedStatus},`;
      if (value !== "-1") newDropdownFilter += `Vendor:eq:${value},`;
    } else {
      if (value !== "-1") newDropdownFilter += `Status:eq:${value},`;
      if (selectedVendor !== "-1")
        newDropdownFilter += `Vendor:eq:${selectedVendor},`;
    }

    if (page === 0) getReplenishmentTableData(newDropdownFilter);
    setDropdownFilters(newDropdownFilter);
    setPage(0);
  };

  const handleView = (id: number) => {
    setSelectedReplenishmentId(id);
    setShowReplenishmentDetailModal(true);
  };

  const handleSearch = () => {
    if (page === 0) getReplenishmentTableData(dropdownFilters, orderNumberText);
    setPage(0);
  };

  const handleReload = () => {
    if (
      page !== 0 ||
      order !== "desc" ||
      orderBy !== "Id" ||
      rowsPerPage !== 10 ||
      filters !== ""
    ) {
      methods.reset();
      setOrder("desc");
      setOrderBy("Id");
      setRowsPerPage(10);
      setPage(0);
    } else {
      getReplenishmentDataDebounced();
    }
  };

  return (
    <Box className={style.container}>
      <Box className={style.header}>
        <Typography
          sx={{ display: "flex", alignItems: "center" }}
          variant="h1"
          className="iris_table_heading"
        >
          Inventory Replenishment
          <Button
            className={`${style.reloadButton} reloadButton`}
            onClick={handleReload}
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
        </Typography>
        {ReplenishmentFrequencyButton}
      </Box>
      <Box className={style.wrapper}>
        <Box className={style.controls}>
          <Box className={style.selectOptionBox}>
            <label className={style.formLabel}>Select Vendor</label>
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
                  Select Vendor
                </MenuItem>
                {vendorsList.map((vendor, index) => (
                  <MenuItem
                    key={index}
                    value={vendor.Description}
                    classes={{ root: style.option }}
                  >
                    {vendor.Description}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
          <Box className={style.selectOptionBox}>
            <label className={style.formLabel}>Select Status</label>
            <FormControl className={style.selectSection}>
              <Select
                value={selectedStatus}
                className={style.selectBox}
                onChange={(e) => {
                  setSelectedStatus(e.target.value);
                  handleDropdownChange(false, e.target.value);
                }}
              >
                <MenuItem classes={{ root: style.option }} value={"-1"}>
                  Select Status
                </MenuItem>
                {statusList.map((status, index) => (
                  <MenuItem
                    key={index}
                    value={status.Description}
                    classes={{ root: style.option }}
                  >
                    {status.Description}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch();
            }}
            className={style.searchBox}
          >
            <TextField
              margin="normal"
              placeholder="Enter Order Number to Search"
              fullWidth
              value={orderNumberText}
              onChange={(e) => setOrderNumberText(e.target.value)}
              className={style.textInput}
            />
            <Box className={style.buttonsBox}>
              <Button
                type="submit"
                className={`${style.primaryButton} ${style.searchButton}`}
                variant="outlined"
              >
                Search
              </Button>
              <Button
                className={`${style.secondaryButton} ${style.searchButton}`}
                variant="outlined"
                onClick={() => {
                  setSelectedVendor("-1");
                  setSelectedStatus("-1");
                  setOrderNumberText("");
                  setDropdownFilters("");
                  setPage(0);
                  getReplenishmentTableData();
                }}
              >
                Clear
              </Button>
            </Box>
          </form>
        </Box>
        <Box className="iris_table">
          <TableContainer sx={{ overflow: "auto" }}>
            <Table sx={{ minWidth: 500 }}>
              <TableHead>
                <TableRow>
                  {ReplenishmentTableHeader.map((header, index) =>
                    header.name !== "Action" ? (
                      <TableCell key={index} className="tableHeadContent">
                        <div className="textIconWrapper">
                          {header.isSort ? (
                            <div
                              className="tableHeadIcons"
                              data-testid={`sort-click-${header.name}`}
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
                            <span className="tableHeadText">{header.name}</span>
                          )}
                          {header.isFilter ? (
                            <div
                              className="tableHeadIcons"
                              aria-label="Filter icon"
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
                    ) : (
                      isInventoryReplenishmentViewDetailsPermission && (
                        <TableCell key={index} className="tableHeadContent">
                          <div className="textIconWrapper">
                            {header.isSort ? (
                              <div
                                className="tableHeadIcons"
                                data-testid={`sort-click-${header.name}`}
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
                                aria-label="Filter icon"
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
                      )
                    )
                  )}
                </TableRow>
              </TableHead>
              <TableBody>
                {replenishmentData.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell className="tableRowContent">{row.Id}</TableCell>
                    <TableCell className="tableRowContent">
                      {row.LocationName}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.Vendor}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.Status}
                    </TableCell>
                    <TableCell width="150" className="tableRowContent">
                      {row.Tracking?.split(",").map((trackingNo, idx) => {
                        return (
                          <>
                            {idx !== 0 && ", "}
                            <a
                              key={trackingNo}
                              href={`https://www.ups.com/track?loc=&tracknum=${trackingNo}&requester=WT/trackdetails`}
                              rel="noreferrer"
                              target="_blank"
                              style={{ textDecoration: "underline" }}
                            >
                              {trackingNo}
                            </a>
                          </>
                        );
                      })}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.ConfirmationNumber}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.CreatedOn &&
                        dayjs(new Date(row.CreatedOn)).format(DATE_FORMAT)}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.ReceivedDate &&
                        dayjs(new Date(row.ReceivedDate)).format(DATE_FORMAT)}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.RequestedQuantity}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.ShippedQuantity}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.ReceivedQuantity}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.D365PurchaseOrderNumber}
                    </TableCell>
                    {isInventoryReplenishmentViewDetailsPermission && (
                      <TableCell className="tableRowContent">
                        <Button
                          aria-label="view details"
                          data-testid={`view-details-button`}
                          onClick={() => handleView(row.Id)}
                        >
                          <Image
                            src={printIcon}
                            width={19}
                            height={20}
                            alt={"view details"}
                          />
                        </Button>
                      </TableCell>
                    )}
                  </TableRow>
                ))}
                {isLoading && replenishmentData.length === 0 && (
                  <TableRow>
                    <Typography
                      className={style.noDataFoundText}
                      variant="body1"
                      component="p"
                    >
                      {LOADING_TEXT}
                    </Typography>
                  </TableRow>
                )}
                {!isLoading && replenishmentData.length === 0 && (
                  <TableRow>
                    <Typography
                      className={style.noDataFoundText}
                      variant="body1"
                      component="p"
                    >
                      {NO_RECORD_FOUND}
                    </Typography>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <CustomTablePagination
            dataCount={replenishmentDataRowCount}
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
        </Box>
      </Box>
      <PrimaryModal
        modalOpen={showReplenishmentDetailModal}
        setModalOpen={() => {
          setShowReplenishmentDetailModal(true);
        }}
        modalInner={
          <ReplenishmentDetailModal
            getReplenishmentTableData={getReplenishmentTableData}
            selectedId={selectedReplenishmentId}
            handleCloseModal={() => {
              setShowReplenishmentDetailModal(false);
            }}
            dropdownFilters={dropdownFilters}
            orderNumberText={orderNumberText}
          />
        }
        cstmStyle={"replenishmentDetailModal"}
      />
    </Box>
  );
};

export default ReplenishmentTable;
