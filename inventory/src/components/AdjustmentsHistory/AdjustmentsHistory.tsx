/* eslint-disable react-hooks/exhaustive-deps */
import {
  AlertColor,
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
import dynamic from "next/dynamic";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import React, { useEffect, useState } from "react";
import { FunctionComponent } from "react";
import { BreadcrumbProps } from "../../../../host/src/types/Breadcrumb.types";
import styles from "./AdjustmentsHistory.module.scss";
import { useSnackBar } from "../../contexts/Snackbar/SnackbarContext";
import { CustomTablePaginationDTO } from "../../../../host/src/types/customTablePagination.types";
import { PrimaryModalDTO } from "../../../../host/src/types/PrimaryModal.types";
import { AdjustmentsHistoryTableDTO } from "@/types/adjustmentsStore.types";
import {
  AdjustmentsHistoryTableHeader,
  links,
} from "@/constants/adjustmentsHistory.constants";
import {
  getAdjustmentHistoryGrid,
  getAdjustmentHistoryStoreGrid,
} from "@/service/adjustments.service";
import { AxiosError } from "axios";
import { STORE_ERROR_MESSAGE } from "../../../../host/src/constants/store.constants";
import {
  DEBOUNCE_TIME_FOR_FUNCTION,
  LOADING_TEXT,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "../../../../host/src/constants/common.constants";
import { TableFilterDTO } from "../../../../host/src/types/TableFilter.types";
import { tableQueryParams } from "../../../../host/src/utils/getTableQueryParams";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import AdjustmentsModalBody from "../AdjustmentsModalBody/AdjustmentsModalBody";
import { IconDTO } from "../../../../host/src/types/IconSVG.types";
import dayjs from "dayjs";
import { DATE_TIME_FORMAT } from "../../../../host/src/constants/common.constants";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import Permissions from "@/constants/inventory-permission.constant";
import usePermission from "../../../../host/src/hooks/usePermission";
import { useAppSelector } from "@root/host/src/store/useStore";
import useDebounceFunction from "@root/host/src/hooks/useDebounceFunction";

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;
const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AdjustmentsHistory = () => {
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const [filters, setFilters] = useState("");
  const [adjustMentsStoreData, setAdjustMentsStoreData] = useState<
    AdjustmentsHistoryTableDTO[] | []
  >([]);
  const [adjustMentsStoreDataRowCount, setAdjustMentsStoreDataRowCount] =
    useState<number>(0);
  const [showInventoryAdjustmentModal, setShowInventoryAdjustmentModal] =
    useState(false);
  const cdc =
    typeof window !== "undefined"
      ? localStorage?.getItem("isCDCUser") === "1"
      : false;
  const [cdcView, setCdcView] = useState(cdc);
  const [hydrationLoading, setHydrationLoading] = useState(true);
  const storeId =
    typeof window !== "undefined"
      ? JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      : "";

  const [isInventoryAdjustmentAddPermission] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [Permissions.INVENTORY_ADJUSTMENT.ADD],
    })
  ) as boolean[];

  usePermission({
    PAGE: Permissions.INVENTORY_ADJUSTMENT.PAGE,
    TABS: [],
  });

  const { showSnackBar } = useSnackBar();
  const isLoading = useAxiosLoader();

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(AdjustmentsHistoryTableHeader, (filterText) => {
      setPage(0);
      setFilters(filterText);
    });

  const adjustmentHistoryGrid = () => {
    if (cdcView) {
      const params = tableQueryParams(page, rowsPerPage, order, orderBy);
      getAdjustmentHistoryGrid(filters || "", params)
        .then((data) => {
          setAdjustMentsStoreData(data.data.Result.Results);
          setAdjustMentsStoreDataRowCount(data.data.Result.RowCount);
        })
        .catch((err) => {
          if (err?.response?.status === 404) {
            setAdjustMentsStoreData([]);
          } else {
            const errorMessage = (err as AxiosError).message
              ? (err as AxiosError).message
              : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
            showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
          }
        });
    } else {
      const params = tableQueryParams(page, rowsPerPage, order, orderBy);
      getAdjustmentHistoryStoreGrid(storeId, filters || "", params)
        .then((data) => {
          setAdjustMentsStoreData(data.data.Result.Results);
          setAdjustMentsStoreDataRowCount(data.data.Result.RowCount);
        })
        .catch((err) => {
          if (err?.response?.status === 404) {
            setAdjustMentsStoreData([]);
            setAdjustMentsStoreDataRowCount(0);
          } else {
            const errorMessage = (err as AxiosError).message
              ? (err as AxiosError).message
              : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
            showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
          }
        });
    }
  };

  const adjustmentHistoryGridDebounced = useDebounceFunction(() => {
    adjustmentHistoryGrid();
  }, DEBOUNCE_TIME_FOR_FUNCTION);

  useEffect(() => {
    setCdcView(localStorage?.getItem("isCDCUser") === "1");
  }, [cdc]);

  useEffect(() => {
    setHydrationLoading(false);
  }, []);

  useEffect(() => {
    adjustmentHistoryGridDebounced();
  }, [page, rowsPerPage, order, orderBy, filters, cdcView]);

  useEffect(() => {
    adjustmentHistoryGridDebounced();
  }, [storeId]);

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleSort = (fieldKey: keyof AdjustmentsHistoryTableDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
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
      adjustmentHistoryGridDebounced();
    }
  };

  return (
    <>
      <Box>
        <Box>
          <Breadcrumb links={links} />
        </Box>
        <Box className={styles.adjustmentsHistoryWrapper}>
          <Box className={`cardSection ${styles.container}`}>
            <Box className={styles.header}>
              <Typography variant="h1" className="iris_table_heading">
                Inventory Adjustment History
                <Button
                  className={styles.reloadButton}
                  onClick={handleReload}
                  data-testid="reload-button"
                  aria-labelledby="refresh_button"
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
              {isInventoryAdjustmentAddPermission &&
                !hydrationLoading &&
                !cdcView && (
                  <Button
                    onClick={() => setShowInventoryAdjustmentModal(true)}
                    className={styles.historyButton}
                    variant="outlined"
                  >
                    Add New
                  </Button>
                )}
            </Box>
            <Box className="iris_table">
              <TableContainer sx={{ overflow: "auto" }}>
                <Table sx={{ minWidth: 500 }}>
                  <TableHead>
                    <TableRow>
                      {AdjustmentsHistoryTableHeader.map((header, index) => {
                        if (
                          !hydrationLoading &&
                          !cdcView &&
                          header.name === "Store"
                        )
                          return <></>;
                        return (
                          <TableCell
                            width={header.width ?? header.width}
                            key={index}
                            className="tableHeadContent"
                          >
                            <div
                              className={`${styles.claimsTableTextIconWrapper} textIconWrapper`}
                            >
                              {header.sorting ? (
                                <div
                                  className={`${styles.claimsTableHeadIcon} tableHeadIcons`}
                                  data-testid={`sort-click-${header.name}`}
                                  onClick={() =>
                                    handleSort(
                                      header.id as keyof AdjustmentsHistoryTableDTO
                                    )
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
                              ) : (
                                <span className="tableHeadText">
                                  {header.name}
                                </span>
                              )}
                              {header.isFilter ? (
                                <div
                                  onClick={(e) =>
                                    methods.handleFilterClick(e, header, index)
                                  }
                                  className={`${styles.filterIcon} tableHeadIcons`}
                                  aria-label="Filter icon"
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
                    {adjustMentsStoreData.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell className="tableRowContent">
                          {row.Id}
                        </TableCell>
                        {!hydrationLoading && cdcView && (
                          <TableCell className="tableRowContent">
                            {row.StoreNumber}
                          </TableCell>
                        )}
                        <TableCell className="tableRowContent">
                          {row.ProductCode}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.ProductName}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.ProductType}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {dayjs(new Date(row.CreatedOn)).format(
                            DATE_TIME_FORMAT
                          )}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.CreatedBy}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.Quantity}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.AdjustmentReason}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.AdjustmentType}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.Remarks}
                        </TableCell>
                      </TableRow>
                    ))}
                    {adjustMentsStoreData.length === 0 && isLoading && (
                      <TableRow>
                        <TableCell sx={{ border: "none", padding: "7.5px" }}>
                          <Typography
                            variant="body1"
                            component="p"
                            className={styles.statusText}
                          >
                            {LOADING_TEXT}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    )}
                    {!isLoading && adjustMentsStoreData.length === 0 ? (
                      <TableRow>
                        <TableCell sx={{ border: "none", padding: "7.5px" }}>
                          <Typography
                            variant="body1"
                            component="p"
                            className={styles.statusText}
                          >
                            {NO_RECORD_FOUND}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ) : null}
                  </TableBody>
                </Table>
              </TableContainer>
              <CustomTablePagination
                dataCount={adjustMentsStoreDataRowCount}
                page={page}
                setPage={setPage}
                setRowsPerPage={rowsPerPageChange}
                rowsPerPage={rowsPerPage}
              />
              {anchorEl ? (
                <>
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
                </>
              ) : null}
            </Box>
          </Box>
        </Box>
      </Box>
      <PrimaryModal
        modalOpen={showInventoryAdjustmentModal}
        setModalOpen={setShowInventoryAdjustmentModal}
        modalInner={
          <AdjustmentsModalBody
            getAdjustmentHistoryGrid={adjustmentHistoryGrid}
            closeModal={() => setShowInventoryAdjustmentModal(false)}
          />
        }
        cstmStyle="inventoryAdjustmentModal"
      />
    </>
  );
};

export default AdjustmentsHistory;
