import {
  AlertColor,
  Box,
  Button,
  Checkbox,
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
import React, { ChangeEvent, useEffect, useState } from "react";
import { FunctionComponent } from "react";
import { BreadcrumbProps } from "../../../../../host/src/types/Breadcrumb.types";
import {
  CommonConstants,
  CountDetail,
  CountDetailDCTableHeader,
  links,
} from "@/constants/countDetail.constant";
import style from "./CountDetailDC.module.scss";
import {
  CountDetailDCDTO,
  CountDetailHeaderDTO,
} from "@/types/countDetail.types";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import {
  BulkCancel,
  GetCountDetailDCGridData,
  UpdateCycleCountCancel,
} from "@/service/getCountDetail.service";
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
import { PrimaryModalDTO } from "../../../../../host/src/types/PrimaryModal.types";
import AddCountDetailForm from "../AddCountDetailForm/AddCountDetailForm";
import { tableQueryParams } from "../../../../../host/src/utils/getTableQueryParams";
import {
  TableFilterDTO,
} from "@root/host/src/types/TableFilter.types";
import Image from "next/image";
import EditIcon from "@root/assets/Images/icons/editIcon.svg";
import printIcon from "../../../../../assets/Images/icons/printIcon.svg";
import ViewCountDetailDC from "../ViewCountDetailDC/ViewCountDetailDC";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import dayjs from "dayjs";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { useAppSelector } from "@root/host/src/store/useStore";
import Permissions from "@/constants/inventory-permission.constant";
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

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const ConfirmationModal = dynamic(
  () => import("host/ConfirmationModal"),
  {
    ssr: false,
  }
) as React.FunctionComponent<ConfirmationModalProps>;

function CountDetailDC() {
  const [countDetailDCData, setCountDetailDCData] = useState([]);
  const [page, setPage] = useState<number>(0);
  const [countDetailDCDataRowCount, setCountDetailDCDataRowCount] =
    useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [addNewModalOpen, setAddNewModalOpen] = useState<boolean>(false);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const { showSnackBar } = useSnackBar();
  const [filters, setFilter] = React.useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(CountDetailDCTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const [viewModalOpen, setViewModalOpen] = useState<boolean>(false);
  const [cycleCountStoreId, setCycleCountStoreId] = useState<number>(0);
  const [deleteConfirmModalOpen, setDeleteConfirmModalOpen] =
    useState<boolean>(false);
  const [enableBulkCancel, setEnableBulkCancel] = useState(false);
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [bulkCancelConfirmModalOpen, setBulkCancelConfirmModalOpen] =
    useState<boolean>(false);
  const [allSelected, setAllSelected] = useState(false);

  const isLoading = useAxiosLoader();

  const [
    isInventoryCountDCAddPermission,
    isInventoryCountDCViewPermission,
    isInventoryCountDCDeletePermission,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permissions.INVENTORY_COUNT_DC.ADD,
        Permissions.INVENTORY_COUNT_DC.VIEW,
        Permissions.INVENTORY_COUNT_DC.DELETE,
      ],
    })
  ) as boolean[];

  usePermission({
    PAGE: Permissions.INVENTORY_COUNT_DC.PAGE,
    TABS: [],
  });

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleOpenAddNewModal = () => {
    setAddNewModalOpen(true);
  };

  const resetAllSelections = () => {
    setSelectedRows([]);
    setAllSelected(false);
  };

  const getCountDetailDCGrid = async () => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetCountDetailDCGridData(params, filters)
      .then((res) => {
        setCountDetailDCData(res.data.Result.Results);
        setCountDetailDCDataRowCount(res.data.Result.RowCount);
        resetAllSelections();
      })
      .catch((err) => {
        const errorMessage = err.response
          ? err?.response?.data?.Error?.Message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const getCountDetailDCGridDebounced = useDebounceFunction(() => {
    getCountDetailDCGrid();
  }, DEBOUNCE_TIME_FOR_FUNCTION);

  const handleDeleteYesClick = () => {
    UpdateCycleCountCancel(cycleCountStoreId)
      .then((res) => {
        showSnackBar(
          res.data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setDeleteConfirmModalOpen(false);
        getCountDetailDCGrid();
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleSort = (fieldKey: keyof CountDetailDCDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const handleOpenViewModal = (cycleCountStoreId: number) => {
    setCycleCountStoreId(cycleCountStoreId);
    setViewModalOpen(true);
  };

  const handleDeleteClick = (cycleCountStoreId: number) => {
    setCycleCountStoreId(cycleCountStoreId);
    setDeleteConfirmModalOpen(true);
  };

  useEffect(() => {
    getCountDetailDCGridDebounced();
  }, [page, rowsPerPage, order, orderBy, filters]);

  const handleSelectAll = () => {
    const totalCount = countDetailDCData.filter(
      (data: CountDetailDCDTO) =>
        data.Status === CommonConstants.NEW ||
        data.Status === CommonConstants.IN_PROGRESS
    ).length;
    if (selectedRows.length === totalCount) {
      resetAllSelections();
    } else if (totalCount !== 0) {
      const newSelectedRows: number[] = [];
      countDetailDCData.forEach(
        (data: CountDetailDCDTO) =>
          (data.Status === CommonConstants.NEW ||
            data.Status === CommonConstants.IN_PROGRESS) &&
          newSelectedRows.push(data.Id)
      );
      setSelectedRows(newSelectedRows);
      setAllSelected(true);
    }
  };

  const handleRowSelection = (e: ChangeEvent<HTMLInputElement>, id: number) => {
    const idx = selectedRows.indexOf(id);
    const newSelectedRows = [...selectedRows];
    if (e.target.checked) newSelectedRows.push(id);
    else newSelectedRows.splice(idx, 1);

    const totalCount = countDetailDCData.filter(
      (data: CountDetailDCDTO) =>
        data.Status === CommonConstants.NEW ||
        data.Status === CommonConstants.IN_PROGRESS
    ).length;
    if (selectedRows.length === totalCount) setAllSelected(false);
    if (selectedRows.length === totalCount - 1 && e.target.checked)
      setAllSelected(true);

    setSelectedRows(newSelectedRows);
  };

  const handleBulkCancel = () => {
    BulkCancel(selectedRows.join(","))
      .then((res) => {
        showSnackBar(
          res.data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        resetAllSelections();
        setEnableBulkCancel(false);
        getCountDetailDCGrid();
        setBulkCancelConfirmModalOpen(false);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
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
      getCountDetailDCGridDebounced();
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
          <ViewCountDetailDC
            getCountDetailDCGrid={getCountDetailDCGrid}
            setModalOpen={setViewModalOpen}
            cycleCountStoreId={cycleCountStoreId}
          />
        }
      />
      <ConfirmationModal
        content={CountDetail.ConfirmationMessages.CANCEL}
        open={deleteConfirmModalOpen}
        handleClose={() => setDeleteConfirmModalOpen(false)}
        performAction={handleDeleteYesClick}
        Id={1}
        btnOneText="Yes"
        btnTwoText="No"
        reverseBtns={true}
      />
      <ConfirmationModal
        content={CountDetail.ConfirmationMessages.BULK_CANCEL}
        open={bulkCancelConfirmModalOpen}
        handleClose={() => setBulkCancelConfirmModalOpen(false)}
        performAction={handleBulkCancel}
        Id={2}
        btnOneText="Yes"
        btnTwoText="No"
        reverseBtns={true}
      />
      <Box className={style.countDetailDCWrapper}>
        <Box className={`cardSection ${style.countDetailDCContainer}`}>
          <Box className={style.countDetailDCHeader}>
            <Box className={style.countDetailDCHeaderLeft}>
              <Typography variant="h1" className="iris_table_heading">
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
            <Box className={style.countDetailDCHeaderRight}>
              {!enableBulkCancel && (
                <Button
                  className={style.enableBulkCancelButton}
                  onClick={() => setEnableBulkCancel(true)}
                >
                  Enable Bulk Cancel
                </Button>
              )}
              {enableBulkCancel && selectedRows.length > 0 && (
                <Button
                  className={style.addButton}
                  onClick={() => {
                    setBulkCancelConfirmModalOpen(true);
                  }}
                >
                  Bulk Cancel
                </Button>
              )}
              {enableBulkCancel && (
                <Button
                  className={style.enableBulkCancelButton}
                  onClick={() => {
                    setEnableBulkCancel(false);
                    resetAllSelections();
                  }}
                >
                  Disable Bulk Cancel
                </Button>
              )}
              {isInventoryCountDCAddPermission && (
                <Button
                  className={style.addButton}
                  onClick={handleOpenAddNewModal}
                >
                  Add New
                </Button>
              )}
              <PrimaryModal
                cstmStyle={"inventoryCountDetailModal"}
                modalOpen={addNewModalOpen}
                setModalOpen={setAddNewModalOpen}
                modalInner={
                  <AddCountDetailForm
                    getCountDetailDCGrid={getCountDetailDCGrid}
                    setModalOpen={setAddNewModalOpen}
                  />
                }
              />
            </Box>
          </Box>
          <Box className={`${style.countDetailDCBody} iris_table`}>
            <TableContainer sx={{ overflow: "auto" }}>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {CountDetailDCTableHeader?.map(
                      (header: CountDetailHeaderDTO, index: number) =>
                        header.name !== "Action" ? (
                          header.name !== "Select" ? (
                            <TableCell key={index} className="tableHeadContent">
                              <div className={`textIconWrapper`}>
                                {header.isSort ? (
                                  <Box
                                    className={`tableHeadIcons`}
                                    onClick={() =>
                                      handleSort(
                                        header.id as keyof CountDetailDCDTO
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
                          ) : (
                            enableBulkCancel && (
                              <TableCell
                                key={index}
                                className="tableHeadContent"
                              >
                                <div className={`textIconWrapper`}>
                                  <span
                                    style={{ marginRight: "-20px" }}
                                    className="tableHeadText"
                                  >
                                    {header.name}
                                  </span>
                                  <Box onClick={handleSelectAll}>
                                    <Checkbox
                                      sx={{
                                        padding: "5px",
                                        transform: "scale(.8)",
                                      }}
                                      checked={allSelected}
                                      onChange={handleSelectAll}
                                    />
                                  </Box>
                                </div>
                              </TableCell>
                            )
                          )
                        ) : (
                          (isInventoryCountDCViewPermission ||
                            isInventoryCountDCDeletePermission) && (
                            <TableCell key={index} className="tableHeadContent">
                              <div className={`textIconWrapper`}>
                                {header.isSort ? (
                                  <Box
                                    className={`tableHeadIcons`}
                                    onClick={() =>
                                      handleSort(
                                        header.id as keyof CountDetailDCDTO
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
                  {countDetailDCData.map(
                    (row: CountDetailDCDTO, index: number) => {
                      return (
                        <TableRow key={index}>
                          {enableBulkCancel && (
                            <TableCell
                              className={`tableRowContent ${style.selectCell}`}
                            >
                              {row.Status === CommonConstants.NEW ||
                              row.Status === CommonConstants.IN_PROGRESS ? (
                                <Checkbox
                                  sx={{ padding: "5px" }}
                                  checked={selectedRows.includes(row.Id)}
                                  onChange={(e) =>
                                    handleRowSelection(e, row.Id)
                                  }
                                  disabled={
                                    row.Status !== CommonConstants.NEW &&
                                    row.Status !== CommonConstants.IN_PROGRESS
                                  }
                                />
                              ) : (
                                <Box sx={{ padding: "14px" }} />
                              )}
                            </TableCell>
                          )}
                          <TableCell className="tableRowContent">
                            {row.Id}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.StoreNumber}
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
                          {(isInventoryCountDCViewPermission ||
                            isInventoryCountDCDeletePermission) && (
                            <TableCell className="tableRowContent">
                              {isInventoryCountDCViewPermission && (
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
                              )}
                              {isInventoryCountDCDeletePermission &&
                                (row.Status === CommonConstants.NEW ||
                                  row.Status ===
                                    CommonConstants.IN_PROGRESS) && (
                                  <Tooltip title="Cancel">
                                    <Button
                                      data-testid={`delete-button`}
                                      aria-label="delete"
                                      onClick={() => handleDeleteClick(row.Id)}
                                    >
                                      <Image
                                        src={EditIcon}
                                        width={19}
                                        height={20}
                                        alt={"cancel"}
                                      />
                                    </Button>
                                  </Tooltip>
                                )}
                            </TableCell>
                          )}
                        </TableRow>
                      );
                    }
                  )}
                  {isLoading && countDetailDCData.length === 0 && (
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
                  {!isLoading && countDetailDCData.length === 0 && (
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
              dataCount={countDetailDCDataRowCount}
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

export default CountDetailDC;
