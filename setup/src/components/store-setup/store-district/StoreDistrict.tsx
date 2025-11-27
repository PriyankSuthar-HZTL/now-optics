import React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";

import { StoreDistrictDmaHeader } from "@/constants/storeDistrict.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  ACTION_TOOLTIP_LABEL,
} from "@root/host/src/constants/common.constants";

import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Switch,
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
import style from "./StoreDistrict.module.scss";
import editIcon from "../../../../../assets/Images/icons/editIcon.svg";
import deleteIcon from "../../../../../assets/Images/icons/deleteIcon.svg";

import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";

import { SortOrder } from "@/types/BaseInput.types";

import {
  DeleteStoreDistrict,
  GetAllStoreDistrictWithGrid,
  RestoreStoreDistrict,
} from "@/service/storedistrict.service";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { StoreDistrictMockDTO } from "@/types/storeDistrict.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import AddNewStoreDistrict from "./AddNewStoreDistrict/AddNewStoreDistrict";
import { MESSAGES } from "@/constants/store.constants";
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const StoreDistrict = () => {
  const [canRemove, canAdd, canEdit, canActivate] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.STORE_SETUP.STORE_DISTRICT,
    })
  ) as boolean[];
  const { showSnackBar } = useSnackBar();
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [storeDistrictData, setStoreDistrictData] = React.useState<
    StoreDistrictMockDTO[]
  >([]);
  const [storeDistrictDataRowCount, setStoreDistrictDataRowCount] =
    React.useState<number>(0);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    React.useState<boolean>(false);
  const [viewDeactivatedRecords, setViewDeactivatedRecords] =
    React.useState<boolean>(false);
  const [addNewStoreDistrictModalOpen, setAddNewStoreDistrictModalOpen] =
    React.useState(false);
  const [editStoreDistrictId, setEditStoreDistrictId] =
    React.useState<number>(0);
  const [isStoreDistrictEditMode, setIsStoreDistrictEditMode] =
    React.useState<boolean>(false);
  const [filters, setFilters] = React.useState("");
  const [selectedDeletedStoreDistrict, setSelectedDeletedStoreDistrict] =
    React.useState<StoreDistrictMockDTO | null>(null);
  const [selectedStoreDistrict, setSelectedStoreDistrict] =
    React.useState<StoreDistrictMockDTO | null>(null);
  const [deleteStoreDistrict, setDeleteStoreDistrict] =
    React.useState<boolean>(false);
  const [order, setOrder] = React.useState<SortOrder>("desc");
  const [orderBy, setOrderBy] = React.useState<string>("Id");

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(StoreDistrictDmaHeader, (filters) => {
      setPage(0);
      setFilters(filters);
    });

  const isLoading = useAxiosLoader();

  const handleReload = () => {
    if (filters) {
      methods.reset();
    }
    getStoreDistrictData();
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getStoreDistrictData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);

    GetAllStoreDistrictWithGrid(viewDeactivatedRecords, params, filters || "")
      .then((res) => {
        const data = res?.data?.Result;
        setStoreDistrictData(data?.Results);
        setStoreDistrictDataRowCount(data?.RowCount);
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

  const handleViewDeactivatedRecordsChange = () => {
    setViewDeactivatedRecords(!viewDeactivatedRecords);
  };

  const removeStoreDistrict = (storeDistrict: StoreDistrictMockDTO) => {
    DeleteStoreDistrict(storeDistrict.Id)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getStoreDistrictData();
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleAddNewStoreDistrictModalOpen = () => {
    setAddNewStoreDistrictModalOpen(true);
    setIsStoreDistrictEditMode(false);
  };

  const handleStoreDistrictEdit = (id: number) => {
    setAddNewStoreDistrictModalOpen(true);
    setEditStoreDistrictId(id);
    setIsStoreDistrictEditMode(true);
  };

  const restoreStoreDistrict = (storeDistrict: StoreDistrictMockDTO) => {
    RestoreStoreDistrict(storeDistrict.Id)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setViewDeactivatedRecords(false);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleRestoreDeactivatedRecords = (
    event: React.ChangeEvent<HTMLInputElement>,
    id: number
  ) => {
    if (event.target.checked) {
      setSelectedDeletedStoreDistrict(
        storeDistrictData.find((storeDistrict) => storeDistrict.Id === id) ||
          null
      );
      setViewDeactivatedRecords(true);
    }
  };

  const handleDeleteStoreDistrict = (id: number) => {
    setDeleteStoreDistrict(true);
    setSelectedStoreDistrict(
      storeDistrictData.find((storeDistrict) => storeDistrict.Id === id) || null
    );
  };

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  useNonInitialEffect(() => {
    if (filters) {
      methods.reset();
    } else {
      if (page === 0) {
        getStoreDistrictData();
      } else {
        setPage(0);
      }
    }
  }, [viewDeactivatedRecords]);

  React.useEffect(() => {
    getStoreDistrictData();
  }, [page, rowsPerPage, order, orderBy, filters]);

  /**
   * hide or un hide action column based on permission
   * @returns
   */
  const showActionColumn = () => {
    if ((canRemove || canEdit) && !viewDeactivatedRecords) {
      return true;
    } else if (canActivate && viewDeactivatedRecords) {
      return true;
    } else {
      return false;
    }
  };
  /**
   * Filter table header based on permission
   * @returns
   */
  const headers = () => {
    return StoreDistrictDmaHeader.filter((header: any) => {
      if (header.id !== "action") {
        return header;
      } else if (header.id === "action" && showActionColumn()) {
        return header;
      }
    });
  };

  return (
    <Box className={style.storeDistrictContainer}>
      <Box className={style.storeDistrictHeader}>
        <Box className={style.headerLeft}>
          <Typography component={"h2"} className="iris_table_heading">
            Store District
          </Typography>
          <Button
            className={`${style.reloadButton} reloadButton`}
            onClick={handleReload}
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
        <Box className={style.headerRight}>
          {canActivate && (
            <FormControlLabel
              className={style.viewDeactivatedRecordsCheckBoxLabel}
              control={
                <Checkbox
                  value={viewDeactivatedRecords}
                  checked={viewDeactivatedRecords}
                  className={style.viewDeactivatedRecordsCheckBox}
                  onChange={handleViewDeactivatedRecordsChange}
                  data-testid="view-deactivated-records-checkbox"
                />
              }
              label={
                <span className={style.viewDeactivatedRecordsCheckBoxLabelText}>
                  View Deactivated
                </span>
              }
            />
          )}
          {canAdd && (
            <Button
              className={style.addButton}
              data-testid="add-new-store-modal-open-button"
              onClick={handleAddNewStoreDistrictModalOpen}
            >
              ADD NEW
            </Button>
          )}
        </Box>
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
                          className="tableHeadIcons"
                          data-testid="sort-click"
                          onClick={(e) => handleRequestSort(e, header.id)}
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header.id ? order : "asc"}
                          >
                            <span className="tableHeadText">{header.name}</span>
                          </TableSortLabel>
                        </div>
                      ) : (
                        <span className="tableHeadText">{header.name}</span>
                      )}
                      {header.isFilter ? (
                        <div
                          onClick={(e) =>
                            methods.handleFilterClick(e, header, index)
                          }
                          className={style.headerIcon}
                          data-testid={`filter-icon-${header.id}`}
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
              {storeDistrictData.map((row, index) => {
                return (
                  <TableRow key={index} data-testid="store-table-rows">
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-store-district-description`}
                    >
                      {row?.Description}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-store-district-number`}
                    >
                      {row?.DistrictNumber}
                    </TableCell>
                    {showActionColumn() && (
                      <TableCell
                        className="tableRowContent"
                        id={style.actionBtnContainer}
                      >
                        <Box className={style.actionCell}>
                          {viewDeactivatedRecords ? (
                            <Switch
                              name="isViewDeactivated"
                              classes={{
                                track: "trackColor",
                                thumb: "thumbColor",
                              }}
                              className="switchMuiRootStyle"
                              data-testid="toggle-switch"
                              checked={
                                selectedDeletedStoreDistrict?.Id === row.Id
                              }
                              onChange={(event) =>
                                handleRestoreDeactivatedRecords(event, row.Id)
                              }
                            />
                          ) : (
                            <>
                              {canEdit && (
                                <Tooltip title="Edit" placement="top">
                                  <Image
                                    src={editIcon}
                                    width={24}
                                    height={20}
                                    alt="edit icon"
                                    onClick={() =>
                                      handleStoreDistrictEdit(row.Id)
                                    }
                                  />
                                </Tooltip>
                              )}
                              {canRemove && (
                                <Tooltip
                                  title={`${ACTION_TOOLTIP_LABEL.DEACTIVATE}`}
                                  placement="top"
                                >
                                  <Image
                                    src={deleteIcon}
                                    width={16}
                                    height={20}
                                    alt="delete icon"
                                    onClick={() =>
                                      handleDeleteStoreDistrict(row.Id)
                                    }
                                    data-testid={`delete-button`}
                                  />
                                </Tooltip>
                              )}
                            </>
                          )}
                        </Box>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
              {storeDistrictData.length === 0 && isLoading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!isLoading && storeDistrictData.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
        <CustomTablePagination
          dataCount={storeDistrictDataRowCount}
          page={page}
          setPage={setPage}
          setRowsPerPage={rowsPerPageChange}
          rowsPerPage={rowsPerPage}
          data-testid="store-table-pagination"
        />
      </div>
      <PrimaryModal
        cstmStyle={"marketingDmaAddModal"}
        modalOpen={addNewStoreDistrictModalOpen}
        setModalOpen={setAddNewStoreDistrictModalOpen}
        modalInner={
          <AddNewStoreDistrict
            setModalOpen={setAddNewStoreDistrictModalOpen}
            getStoreDistrictData={getStoreDistrictData}
            editStoreDistrictId={editStoreDistrictId}
            isStoreDistrictEditMode={isStoreDistrictEditMode}
          />
        }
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
        />
      ) : null}
      {deleteStoreDistrict && (
        <ConfirmationModal
          content={MESSAGES.DELETE_STORE_DISTRICT}
          open={deleteStoreDistrict}
          handleClose={() => {
            setDeleteStoreDistrict(false);
            setSelectedStoreDistrict(null);
          }}
          performAction={() => {
            removeStoreDistrict(selectedStoreDistrict!);
            setDeleteStoreDistrict(false);
            setSelectedStoreDistrict(null);
          }}
          Id={
            selectedStoreDistrict!.Id && (selectedStoreDistrict!.Id as number)
          }
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}
      {selectedDeletedStoreDistrict && (
        <ConfirmationModal
          content={MESSAGES.ARCHIVE_STORE_DISTRICT}
          open={selectedDeletedStoreDistrict ? true : false}
          handleClose={() => {
            setSelectedDeletedStoreDistrict(null);
          }}
          performAction={() => {
            restoreStoreDistrict(selectedDeletedStoreDistrict);
            setSelectedDeletedStoreDistrict(null);
          }}
          Id={
            selectedDeletedStoreDistrict!.Id &&
            (selectedDeletedStoreDistrict!.Id as number)
          }
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}
    </Box>
  );
};

export default StoreDistrict;
