import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormGroup,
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
import style from "./PromiseDay.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import Image from "next/image";
import editIcon from "@root/assets/Images/icons/editIcon.svg";
import DeleteIcon from "@root/assets/Images/icons/delete.svg";

import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import {
  getAllPromiseDayWithGrid,
  DeletePromiseDayData,
  ActivatePromiseDayData,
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
import { PromiseDayTableDataResultDTO } from "@/types/order.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { PromiseDayMessageConstants } from "@/constants/order.constants";
import AddEditPromiseDay from "./AddEditPromiseDay/AddEditPromiseDay";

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

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

type Props = {
  tab: string;
  tabHeader: any;
};

const PromiseDay: FC<Props> = ({ tab, tabHeader }) => {
  const [
    promiseDaySave,
    promiseDayUpdate,
    promiseDayDelete,
    promiseDayActivate,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.ORDER_SETUP.PROMISE_DAY,
    })
  ) as boolean[];

  const { showSnackBar } = useSnackBar();
  const [promiseDayData, setPromiseDayData] = React.useState<
    PromiseDayTableDataResultDTO[]
  >([]);
  const [rowCount, setRowCount] = useState<number>(0);
  const [deletePromiseDayModal, setDeletePromisedayModal] =
    React.useState<boolean>(false);
  const [getModalOpen, setModalOpen] = React.useState(false);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = React.useState<SortOrder>("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("Id");
  const [selectedPromiseDayData, setSelectedPromiseDayData] =
    useState<PromiseDayTableDataResultDTO | null>();
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [viewDeactivatedPromiseDay, setViewDeactivatedPromiseDay] =
    useState<boolean>(false);
  const [selectedPromiseDayId, setSelectedPromiseDayId] = useState<number>(0);
  const [selectedDeactivatedPromiseDay, setSelectedDeactivatedPromiseDay] =
    useState<PromiseDayTableDataResultDTO | null>(null);
  const [filters, setFilter] = useState("");
  const [deactivated, setDeactivated] = useState<boolean>(false);
  const isLoading = useAxiosLoader();

  const handleReload = () => {
    getAllPromiseDayWithGrid(viewDeactivatedPromiseDay);
  };

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(tabHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const handleSort = (fieldKey: keyof PromiseDayTableDataResultDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getPromiseDayTableData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getAllPromiseDayWithGrid(viewDeactivatedPromiseDay, params, filters)
      .then((res) => {
        const data = res?.data?.Result;
        setPromiseDayData(data?.Results);
        setRowCount(data?.RowCount);
        setReloadButtonDisabled(false);
        setDeactivated(viewDeactivatedPromiseDay);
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

  const handleViewDeactivatedPromiseDay = () => {
    setViewDeactivatedPromiseDay(!viewDeactivatedPromiseDay);
    setPage(0);
  };

  const handleDeletePromiseDayModalOpen = (Id: number) => {
    setSelectedPromiseDayId(Id);
    setDeletePromisedayModal(true);
  };

  const handleDelete = () => {
    if (selectedPromiseDayId) {
      DeletePromiseDayData(selectedPromiseDayId)
        .then((resp: any) => {
          const data = resp?.data;
          showSnackBar(
            data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          getPromiseDayTableData();
          setDeletePromisedayModal(false);
        })
        .catch((err: any) => {
          showSnackBar(
            err?.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const activateDeletedPromiseDay = (payload: PromiseDayTableDataResultDTO) => {
    ActivatePromiseDayData(payload.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setViewDeactivatedPromiseDay(false);
      })
      .catch((error) => {
        const errorMessage = error?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  useEffect(() => {
    getPromiseDayTableData();
  }, [viewDeactivatedPromiseDay, page, rowsPerPage, order, orderBy, filters]);

  const resetEditFormData = () => {
    setIsEditMode(false);
  };

  const showActionColumn = () => {
    if ((promiseDayDelete || promiseDayUpdate) && !deactivated) {
      return true;
    } else if (deactivated && promiseDayActivate) {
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
          {promiseDayActivate && (
            <FormControlLabel
              className={style.viewDeactivatedStoreCheckBoxLabel}
              control={
                <Checkbox
                  className={style.viewDeactivatedStoreCheckBox}
                  data-testid="view-deactivated-promise-day-checkbox"
                  checked={viewDeactivatedPromiseDay}
                  value={viewDeactivatedPromiseDay}
                  onChange={handleViewDeactivatedPromiseDay}
                />
              }
              label={
                <span className={style.viewDeactivatedStoreCheckBoxLabelText}>
                  View Deactivated
                </span>
              }
            />
          )}
          {promiseDaySave && (
            <Button
              className={style.addButton}
              data-testid="add-new-rule-modal-open-button"
              onClick={() => {
                resetEditFormData();
                setModalOpen(true);
              }}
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
                {headers().map((header: any, index: number) => (
                  <TableCell key={index} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          className="tableHeadIcons"
                          data-testid="sort-click"
                          onClick={() =>
                            handleSort(
                              header.id as keyof PromiseDayTableDataResultDTO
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
              {promiseDayData.map((row, index) => {
                return (
                  <TableRow
                    data-testid="user-setup-user-table-rows"
                    key={index}
                  >
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-first-name`}
                    >
                      {row?.OrderType}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.Manufacturer}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.ClsubBrand}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.OrderServiceType}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.DistributionCenter}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.ProductType}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.ProductVariant}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.PromiseDays}
                    </TableCell>

                    {showActionColumn() && (
                      <TableCell
                        className="tableRowContent"
                        id={style.actionBtnContainer}
                      >
                        {!viewDeactivatedPromiseDay ? (
                          <div className="actionIconWrapper">
                            {promiseDayUpdate && (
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
                                      setSelectedPromiseDayData(row);
                                    }}
                                  />
                                </IconButton>
                              </Tooltip>
                            )}
                            {promiseDayDelete && (
                              <Tooltip
                                title={`${ACTION_TOOLTIP_LABEL.DEACTIVATE}`}
                                style={{ paddingLeft: "0px" }}
                                arrow
                              >
                                <IconButton>
                                  <Image
                                    height={23}
                                    width={24}
                                    src={DeleteIcon}
                                    alt="delete-icon"
                                    onClick={() => {
                                      handleDeletePromiseDayModalOpen(row?.Id);
                                    }}
                                  />
                                </IconButton>
                              </Tooltip>
                            )}
                          </div>
                        ) : (
                          <div className={style.switchWrapper}>
                            <FormGroup>
                              <FormControlLabel
                                control={
                                  <Switch
                                    className="switchMuiRootStyle"
                                    classes={{
                                      track: "trackColor",
                                      thumb: "thumbColor",
                                    }}
                                    checked={
                                      selectedDeactivatedPromiseDay?.Id ===
                                      row.Id
                                    }
                                    onChange={(event) =>
                                      setSelectedDeactivatedPromiseDay(row)
                                    }
                                  />
                                }
                                label={null}
                              />
                            </FormGroup>
                          </div>
                        )}
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
              {promiseDayData.length === 0 && isLoading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!isLoading && promiseDayData.length === 0 ? (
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
          <AddEditPromiseDay
            setModalOpen={setModalOpen}
            isEditMode={isEditMode}
            setIsEditMode={setIsEditMode}
            selectedPromiseData={selectedPromiseDayData}
            getPromiseDayTableData={getPromiseDayTableData}
          />
        }
        cstmStyle={"addJobHubRuleModal"}
      />
      {deletePromiseDayModal && (
        <ConfirmationModal
          content={PromiseDayMessageConstants.MESSAGE.DELETE_PROMISE_DAY}
          open={deletePromiseDayModal}
          handleClose={() => {
            setDeletePromisedayModal(false);
            setSelectedPromiseDayId(0);
          }}
          performAction={handleDelete}
          Id={selectedPromiseDayId && (selectedPromiseDayId as number)}
          btnOneText="CANCEL"
          btnTwoText="DELETE"
        />
      )}
      {selectedDeactivatedPromiseDay && (
        <ConfirmationModal
          content={PromiseDayMessageConstants.MESSAGE.REACTIVATE_PROMISE_DAY}
          open={selectedDeactivatedPromiseDay ? true : false}
          handleClose={() => {
            setSelectedDeactivatedPromiseDay(null);
          }}
          performAction={() => {
            activateDeletedPromiseDay(selectedDeactivatedPromiseDay!);
            setSelectedDeactivatedPromiseDay(null);
          }}
          Id={
            selectedDeactivatedPromiseDay!.Id && (selectedDeactivatedPromiseDay!.Id as number)
          }
          btnOneText={"CANCEL"}
          btnTwoText={"YES"}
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
        dataCount={rowCount}
        page={page}
        setPage={setPage}
        setRowsPerPage={rowsPerPageChange}
        rowsPerPage={rowsPerPage}
      />
    </Box>
  );
};

export default PromiseDay;
