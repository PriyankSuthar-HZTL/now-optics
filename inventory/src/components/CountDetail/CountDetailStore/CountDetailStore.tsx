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
  Tooltip,
  Typography,
} from "@mui/material";
import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import { FunctionComponent } from "react";
import { BreadcrumbProps } from "../../../../../host/src/types/Breadcrumb.types";
import {
  CountDetailStoreTableHeader,
  links,
} from "@/constants/countDetail.constant";
import style from "./CountDetailStore.module.scss";
import {
  CountDetailStoreDTO,
  CountDetailHeaderDTO,
} from "@/types/countDetail.types";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import { GetCountDetailStoreGridData } from "@/service/getCountDetail.service";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import { STORE_ERROR_MESSAGE } from "../../../../../host/src/constants/store.constants";
import {
  DATE_TIME_FORMAT,
  DEBOUNCE_TIME_FOR_FUNCTION,
  LOADING_TEXT,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "../../../../../host/src/constants/common.constants";
import { CustomTablePaginationDTO } from "../../../../../host/src/types/customTablePagination.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import {
  TableFilterDTO,
} from "@root/host/src/types/TableFilter.types";
import Image from "next/image";
import printIcon from "../../../../../assets/Images/icons/printIcon.svg";
import ViewCountDetail from "../ViewCountDetail/ViewCountDetail";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import dayjs from "dayjs";
import { AxiosError } from "axios";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import Permissions from "@/constants/inventory-permission.constant";
import { useAppSelector } from "@root/host/src/store/useStore";
import usePermission from "@root/host/src/hooks/usePermission";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import useDebounceFunction from "@root/host/src/hooks/useDebounceFunction";

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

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

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

function CountDetailStore() {
  const [countDetailStoreData, setCountDetailStoreData] = useState([]);
  const [page, setPage] = useState<number>(0);
  const [countDetailStoreDataRowCount, setCountDetailStoreDataRowCount] =
    useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const { showSnackBar } = useSnackBar();
  const [viewModalOpen, setViewModalOpen] = useState<boolean>(false);
  const [cycleCountStoreId, setCycleCountStoreId] = useState<number>(0);
  const storeId =
    typeof window !== "undefined"
      ? JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      : "";

  const isLoading = useAxiosLoader();

  const [isInventoryCountStoreViewPermission] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [Permissions.INVENTORY_COUNT_STORE.VIEW],
    })
  ) as boolean[];

  usePermission({
    PAGE: Permissions.INVENTORY_COUNT_STORE.PAGE,
    TABS: [],
  });

  const [filters, setFilter] = React.useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(CountDetailStoreTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getCountDetailStoreGrid = async () => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetCountDetailStoreGridData(storeId, params, filters)
      .then((res) => {
        setCountDetailStoreData(res.data.Result.Results);
        setCountDetailStoreDataRowCount(res.data.Result.RowCount);
      })
      .catch((err) => {
        if (err?.response?.status === 404) {
          setCountDetailStoreData([]);
          setCountDetailStoreDataRowCount(0);
        } else {
          const errorMessage = (err as AxiosError).message
            ? (err as AxiosError).message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        }
      });
  };

  const getCountDetailStoreGridDebounced = useDebounceFunction(() => {
    getCountDetailStoreGrid();
  }, DEBOUNCE_TIME_FOR_FUNCTION);

  const handleSort = (fieldKey: keyof CountDetailStoreDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const handleOpenViewModal = (cycleCountStoreId: number) => {
    setCycleCountStoreId(cycleCountStoreId);
    setViewModalOpen(true);
  };

  useEffect(() => {
    getCountDetailStoreGridDebounced();
  }, [page, rowsPerPage, order, orderBy, filters]);

  useEffect(() => {
    getCountDetailStoreGridDebounced();
  }, [storeId]);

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
      getCountDetailStoreGridDebounced();
    }
  };

  return (
    <Box>
      <Breadcrumb links={links} />
      <PrimaryModal
        cstmStyle={"inventoryCountDetailViewModal"}
        modalOpen={viewModalOpen}
        setModalOpen={setViewModalOpen}
        modalInner={
          <ViewCountDetail
            getCountDetailStoreGrid={getCountDetailStoreGrid}
            setModalOpen={setViewModalOpen}
            cycleCountStoreId={cycleCountStoreId}
          />
        }
      />
      <Box className={style.countDetailStoreWrapper}>
        <Box className={`cardSection ${style.countDetailStoreContainer}`}>
          <Box className={style.countDetailStoreHeader}>
            <Typography
              variant="h1"
              className={`${style.countDetailStoreHeading} iris_table_heading`}
            >
              Inventory Count
              <Button
                className={`${style.reloadButton} reloadButton`}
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
          </Box>
          <Box className={`${style.countDetailStoreBody} iris_table`}>
            <TableContainer sx={{ overflow: "auto" }}>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {CountDetailStoreTableHeader?.map(
                      (header: CountDetailHeaderDTO, index: number) =>
                        header.name !== "Action" ? (
                          <TableCell key={index} className="tableHeadContent">
                            <div className={`textIconWrapper`}>
                              {header.isSort ? (
                                <Box
                                  className={`tableHeadIcons`}
                                  onClick={() =>
                                    handleSort(
                                      header.id as keyof CountDetailStoreDTO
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
                                </Box>
                              ) : (
                                <span className="tableHeadText">
                                  {header.name}
                                </span>
                              )}
                              {header.isFilter ? (
                                <Box
                                  onClick={(e) =>
                                    methods?.handleFilterClick(e, header, index)
                                  }
                                  className={`${style.filterIcon} tableHeadIcons`}
                                  aria-label="Filter icon"
                                >
                                  <IconSVG
                                    width="20"
                                    height="16"
                                    viewBox="0 0 20 16"
                                    fill="#7B7E7B"
                                    name="filter_solid_icon"
                                  />
                                </Box>
                              ) : null}
                            </div>
                          </TableCell>
                        ) : (
                          isInventoryCountStoreViewPermission && (
                            <TableCell key={index} className="tableHeadContent">
                              <div className={`textIconWrapper`}>
                                {header.isSort ? (
                                  <Box
                                    className={`tableHeadIcons`}
                                    onClick={() =>
                                      handleSort(
                                        header.id as keyof CountDetailStoreDTO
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
                                  </Box>
                                ) : (
                                  <span className="tableHeadText">
                                    {header.name}
                                  </span>
                                )}
                                {header.isFilter ? (
                                  <Box
                                    onClick={(e) =>
                                      methods?.handleFilterClick(
                                        e,
                                        header,
                                        index
                                      )
                                    }
                                    className={`${style.filterIcon} tableHeadIcons`}
                                    aria-label="Filter icon"
                                  >
                                    <IconSVG
                                      width="20"
                                      height="16"
                                      viewBox="0 0 20 16"
                                      fill="#7B7E7B"
                                      name="filter_solid_icon"
                                    />
                                  </Box>
                                ) : null}
                              </div>
                            </TableCell>
                          )
                        )
                    )}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {countDetailStoreData.map(
                    (row: CountDetailStoreDTO, index: number) => {
                      return (
                        <TableRow key={index}>
                          <TableCell className="tableRowContent">
                            {row.Id}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.CycleCountType}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {dayjs(new Date(row.RequestedStartDate)).format(
                              DATE_TIME_FORMAT
                            )}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {dayjs(new Date(row.RequestedEndDate)).format(
                              DATE_TIME_FORMAT
                            )}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.IsPartial ? "Partial" : "Full"}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.Status}
                          </TableCell>
                          {isInventoryCountStoreViewPermission && (
                            <TableCell className="tableRowContent">
                              <Tooltip title="View details">
                                <Button
                                  aria-label="view details"
                                  data-testid={`view-details-button`}
                                  onClick={() => handleOpenViewModal(row.Id)}
                                >
                                  <Image
                                    src={printIcon}
                                    width={19}
                                    height={20}
                                    alt={"view details"}
                                  />
                                </Button>
                              </Tooltip>
                            </TableCell>
                          )}
                        </TableRow>
                      );
                    }
                  )}
                  {isLoading && countDetailStoreData.length === 0 && (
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
                  {!isLoading && countDetailStoreData.length === 0 && (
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
              dataCount={countDetailStoreDataRowCount}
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
                setFilterStateValues={methods?.setFilterStateValue}
                handleFilterClear={methods.handleFilterClear}
              />
            ) : null}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default CountDetailStore;
