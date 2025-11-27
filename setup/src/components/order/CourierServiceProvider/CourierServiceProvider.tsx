import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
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
import React, { FC, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import style from "./CourierServiceProvider.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import Image from "next/image";
import editIcon from "../../../../../assets/Images/icons/editIcon.svg";
import deleteIcon from "../../../../../assets/Images/icons/deleteIcon.svg";

import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import {
  ActivateCourierServiceProviderType,
  deleteCourierServiceProvider,
  getAllCourierServiceProviderDataWithGrid,
} from "@/service/orderSetup.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  ACTION_TOOLTIP_LABEL,
} from "@root/host/src/constants/common.constants";
import { SortOrder } from "@/types/BaseInput.types";
import {
  CourierServiceProviderTableDataResultDTO,
  FormDataCourierServiceProviderSetupDTO,
} from "@/types/order.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import AddCourierServiceProvider from "./AddCourierServiceProvider/AddCourierServiceProvider";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

type Props = {
  tab: string;
  tabHeader: any;
};

const CourierServiceProvider: FC<Props> = ({ tab, tabHeader }) => {
  const [
    courierServiceProviderSave,
    courierServiceProviderUpdate,
    courierServiceProviderDelete,
    courierServiceProviderActivate,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.ORDER_SETUP.COURIER_SERVICE_PROVIDER,
    })
  ) as boolean[];

  const { showSnackBar } = useSnackBar();
  const [courierServiceProviderData, setCourierServiceProviderData] = useState<
    CourierServiceProviderTableDataResultDTO[]
  >([]);
  const [courierServiceProviderRowCount, setCourierServiceProviderRowCount] =
    useState<number>(0);
  const [
    deleteCourierServiceProviderTypeModal,
    setDeleteCourierServiceProviderModal,
  ] = React.useState<boolean>(false);
  const [getModalOpen, setModalOpen] = React.useState(false);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = React.useState<SortOrder>("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("Code");
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [
    selectedCourierServiceProviderId,
    setSelectedCourierServiceProviderId,
  ] = useState<number>(0);
  const [
    selectedCourierServiceProviderData,
    setSelectedCourierServiceProviderData,
  ] = useState<FormDataCourierServiceProviderSetupDTO>();
  const [
    viewDeactivatedCourierServiceProvider,
    setViewDeactivatedCourierServiceProvider,
  ] = useState<boolean>(false);
  const [
    selectedDeactivatedCourierServiceProvider,
    setSelectedDeactivatedCourierServiceProvider,
  ] = useState<CourierServiceProviderTableDataResultDTO | null>(null);
  const [filters, setFilter] = useState("");
  const [deactivated, setDeactivated] = useState<boolean>(false);
  const isLoading = useAxiosLoader();

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(tabHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const handleReload = () => {
    getAllCourierServiceProviderDataWithGrid(
      viewDeactivatedCourierServiceProvider
    );
  };

  const handleSort = (
    fieldKey: keyof CourierServiceProviderTableDataResultDTO
  ) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getCourierServiceProviderTableData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getAllCourierServiceProviderDataWithGrid(
      viewDeactivatedCourierServiceProvider,
      params,
      filters
    )
      .then((res) => {
        const data = res?.data?.Result;
        setCourierServiceProviderData(data?.Results);
        setCourierServiceProviderRowCount(data?.RowCount);
        setReloadButtonDisabled(false);
        setDeactivated(viewDeactivatedCourierServiceProvider);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setDeactivated(false);
      });
  };

  const handleDeleteCourierServiceProviderModalOpen = (Id: number) => {
    setSelectedCourierServiceProviderId(Id);
    setDeleteCourierServiceProviderModal(true);
  };
  const deleteCourierServiceProviderType = () => {
    if (selectedCourierServiceProviderId) {
      deleteCourierServiceProvider(selectedCourierServiceProviderId)
        .then((res) => {
          const data = res?.data;
          showSnackBar(
            data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          getCourierServiceProviderTableData();
          setDeleteCourierServiceProviderModal(false);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const handleViewDeactivatedCourierServiceProviderChange = () => {
    setViewDeactivatedCourierServiceProvider(
      !viewDeactivatedCourierServiceProvider
    );
    setPage(0);
  };

  useEffect(() => {
    getCourierServiceProviderTableData();
  }, [
    viewDeactivatedCourierServiceProvider,
    page,
    rowsPerPage,
    order,
    orderBy,
    filters,
  ]);

  const activateCourierServiceProviderType = (
    row: CourierServiceProviderTableDataResultDTO
  ) => {
    ActivateCourierServiceProviderType(row.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setViewDeactivatedCourierServiceProvider(false);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const showActionColumn = () => {
    if (
      (courierServiceProviderDelete || courierServiceProviderUpdate) &&
      !deactivated
    ) {
      return true;
    } else if (deactivated && courierServiceProviderActivate) {
      return true;
    } else {
      return false;
    }
  };

  const headers = () => {
    return tabHeader.filter((header: any) => {
      if (header.id !== "Action") {
        return header;
      } else if (header.id === "Action" && showActionColumn()) {
        return header;
      }
    });
  };

  return (
    <Box className={style.storeContainer}>
      <Box className={style.storeHeader}>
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
        <Box className={style.headerRight}>
          {courierServiceProviderActivate && (
            <FormControlLabel
              className={style.viewDeactivatedStoreCheckBoxLabel}
              control={
                <Checkbox
                  className={style.viewDeactivatedStoreCheckBox}
                  data-testid="view-deactivated-courier-checkbox"
                  checked={viewDeactivatedCourierServiceProvider}
                  value={viewDeactivatedCourierServiceProvider}
                  onChange={handleViewDeactivatedCourierServiceProviderChange}
                />
              }
              label={
                <span className={style.viewDeactivatedStoreCheckBoxLabelText}>
                  View Deactivated
                </span>
              }
            />
          )}
          {courierServiceProviderSave && (
            <Button
              className={style.addButton}
              data-testid="add-new-rule-modal-open-button"
              onClick={() => {
                setIsEditMode(false);
                setModalOpen(true);
              }}
            >
              ADD NEW
            </Button>
          )}
        </Box>
      </Box>
      <div className="iris_table">
        {selectedDeactivatedCourierServiceProvider && (
          <ConfirmationModal
            content={
              "Are you sure you want to reactivate this courier service provider?"
            }
            open={selectedDeactivatedCourierServiceProvider ? true : false}
            handleClose={() => {
              setSelectedDeactivatedCourierServiceProvider(null);
            }}
            performAction={() => {
              activateCourierServiceProviderType(
                selectedDeactivatedCourierServiceProvider!
              );
              setSelectedDeactivatedCourierServiceProvider(null);
            }}
            Id={
              selectedDeactivatedCourierServiceProvider!.Id &&
              (selectedDeactivatedCourierServiceProvider!.Id as number)
            }
            btnOneText={"CANCEL"}
            btnTwoText={"YES"}
          />
        )}
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {headers().map((header: any, index: number) => (
                  <TableCell key={index} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          data-testid={`sort-button-${header.id}`}
                          className="tableHeadIcons"
                          onClick={() =>
                            handleSort(
                              header.id as keyof CourierServiceProviderTableDataResultDTO
                            )
                          }
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header.id ? order : "asc"}
                          >
                            <span className="tableHeadText">
                              {header.name === "Action" && deactivated
                                ? "Reactivate"
                                : header.name}
                            </span>
                          </TableSortLabel>
                        </div>
                      ) : (
                        <span className="tableHeadText">
                          {header.name === "Action" && deactivated
                            ? "Reactivate"
                            : header.name}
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
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {courierServiceProviderData.map((row, index) => {
                return (
                  <TableRow
                    data-testid="user-setup-user-table-rows"
                    key={index}
                  >
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-first-name`}
                    >
                      {row?.Code}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.Description}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.TrackingNumberMinLength}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.TrackingNumberMaxLength}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.TrackingNumberMask}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.Remark}
                    </TableCell>

                    {showActionColumn() && (
                      <TableCell
                        className="tableRowContent"
                        id={style.actionBtnContainer}
                      >
                        {viewDeactivatedCourierServiceProvider ? (
                          <Switch
                            className="switchMuiRootStyle"
                            classes={{
                              track: "trackColor",
                              thumb: "thumbColor",
                            }}
                            checked={
                              selectedDeactivatedCourierServiceProvider?.Id ===
                              row.Id
                            }
                            onChange={(event) =>
                              setSelectedDeactivatedCourierServiceProvider(row)
                            }
                          />
                        ) : (
                          <div className="actionIconWrapper">
                            {courierServiceProviderUpdate && (
                              <Tooltip title="Edit" placement="top">
                                <IconButton>
                                  <Image
                                    src={editIcon}
                                    height={26}
                                    width={28}
                                    id={style.editIcon}
                                    alt="edit icon"
                                    data-testid={"edit-button"}
                                    onClick={() => {
                                      setModalOpen(true);
                                      setIsEditMode(true);
                                      setSelectedCourierServiceProviderData(
                                        row
                                      );
                                    }}
                                  />
                                </IconButton>
                              </Tooltip>
                            )}
                            {courierServiceProviderDelete && (
                              <Tooltip
                                title={`${ACTION_TOOLTIP_LABEL.DEACTIVATE}`}
                                placement="top"
                              >
                                <IconButton>
                                  <Image
                                    src={deleteIcon}
                                    height={23}
                                    width={24}
                                    id={style.deleteIcon}
                                    alt="delete icon"
                                    data-testid={"delete-button"}
                                    onClick={() => {
                                      handleDeleteCourierServiceProviderModalOpen(
                                        row?.Id
                                      );
                                    }}
                                  />
                                </IconButton>
                              </Tooltip>
                            )}
                          </div>
                        )}
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
              {courierServiceProviderData.length === 0 && isLoading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!isLoading && courierServiceProviderData.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
      <PrimaryModal
        modalOpen={getModalOpen}
        setModalOpen={setModalOpen}
        modalInner={
          <AddCourierServiceProvider
            setModalOpen={setModalOpen}
            isEditMode={isEditMode}
            setIsEditMode={setIsEditMode}
            selectedCourierServiceProviderData={
              selectedCourierServiceProviderData
            }
            getCourierServiceProviderTableData={
              getCourierServiceProviderTableData
            }
          />
        }
        cstmStyle={"addLabTypeStatusModal"}
      />
      {deleteCourierServiceProviderTypeModal && (
        <ConfirmationModal
          content="Are you sure you want to delete this courier service provider?"
          open={deleteCourierServiceProviderTypeModal}
          handleClose={() => {
            setDeleteCourierServiceProviderModal(false);
            setSelectedCourierServiceProviderId(0);
          }}
          performAction={deleteCourierServiceProviderType}
          Id={
            selectedCourierServiceProviderId &&
            (selectedCourierServiceProviderId as number)
          }
          btnOneText="CANCEL"
          btnTwoText="DELETE"
        />
      )}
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
      <CustomTablePagination
        dataCount={courierServiceProviderRowCount}
        page={page}
        setPage={setPage}
        setRowsPerPage={rowsPerPageChange}
        rowsPerPage={rowsPerPage}
      />
    </Box>
  );
};

export default CourierServiceProvider;
