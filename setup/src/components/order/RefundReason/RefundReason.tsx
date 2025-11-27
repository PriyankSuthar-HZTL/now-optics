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
import React, { FC, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import style from "./RefundReason.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import Image from "next/image";
import tableActionIcon from "../../../../../assets/Images/icons/tableActionIcon.svg";
import deleteIcon from "../../../../../assets/Images/icons/deleteIcon.svg";

import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import {
  ActivateRefundReason,
  deleteRefundReasonById,
  getAllRefundReasonDataWithGrid,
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
import { RefundReasonTableDataResultDTO } from "@/types/order.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import AddRefundReason from "./AddRefundReason/AddRefundReason";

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

const RefundReason: FC<Props> = ({ tab, tabHeader }) => {
  const [
    refundReasonSave,
    refundReasonUpdate,
    refundReasonDelete,
    refundReasonActivate,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.ORDER_SETUP.REFUND_REASON,
    })
  ) as boolean[];

  const { showSnackBar } = useSnackBar();
  const [refundReasonData, setRefundReasonData] = useState<
    RefundReasonTableDataResultDTO[]
  >([]);
  const [refundReasonRowCount, setRefundReasonRowCount] = useState<number>(0);
  const [deleteRefundReasonModal, setDeleteRefundReasonModal] =
    React.useState<boolean>(false);
  const [getModalOpen, setModalOpen] = React.useState(false);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = React.useState<SortOrder>("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("Code");
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [selectedRefundReasonId, setSelectedRefundReasonId] =
    useState<number>(0);
  const [viewDeactivatedRecords, setViewDeactivatedRecords] =
    useState<boolean>(false);
  const [selectedDeactivatedRefundReason, setSelectedDeactivatedRefundReason] =
    useState<RefundReasonTableDataResultDTO | null>(null);
  const [filters, setFilter] = useState("");
  const [deactivated, setDeactivated] = useState<boolean>(false);
  const isLoading = useAxiosLoader();

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(tabHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const handleReload = () => {
    getRefundReasonTableData();
  };

  const handleSort = (fieldKey: keyof RefundReasonTableDataResultDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getRefundReasonTableData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getAllRefundReasonDataWithGrid(viewDeactivatedRecords, params, filters)
      .then((res) => {
        const data = res?.data?.Result;
        setRefundReasonData(data?.Results);
        setRefundReasonRowCount(data?.RowCount);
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

  const handleDeleteRefundReasonModalOpen = (Id: number) => {
    setSelectedRefundReasonId(Id);
    setDeleteRefundReasonModal(true);
  };
  const deleteRefundReason = () => {
    if (selectedRefundReasonId) {
      deleteRefundReasonById(selectedRefundReasonId)
        .then((res) => {
          const data = res?.data;
          showSnackBar(
            data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          getRefundReasonTableData();
          setDeleteRefundReasonModal(false);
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

  const handleViewDeactivatedRecordsChange = () => {
    setRefundReasonData([]);
    setRefundReasonRowCount(0);
    setPage(0);
    setViewDeactivatedRecords(!viewDeactivatedRecords);
  };

  useEffect(() => {
    getRefundReasonTableData();
  }, [viewDeactivatedRecords, page, rowsPerPage, order, orderBy, filters]);

  const activateRefundReason = (row: RefundReasonTableDataResultDTO) => {
    ActivateRefundReason(row.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getRefundReasonTableData();
        setSelectedDeactivatedRefundReason(null);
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
    if ((refundReasonDelete || refundReasonUpdate) && !deactivated) {
      return true;
    } else if (deactivated && refundReasonActivate) {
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
          {refundReasonActivate && (
            <FormControlLabel
              className={style.viewDeactivatedStoreCheckBoxLabel}
              control={
                <Checkbox
                  className={style.viewDeactivatedStoreCheckBox}
                  data-testid="view-deactivated-refund-types-checkbox"
                  checked={viewDeactivatedRecords}
                  value={viewDeactivatedRecords}
                  onChange={handleViewDeactivatedRecordsChange}
                />
              }
              label={
                <span className={style.viewDeactivatedStoreCheckBoxLabelText}>
                  View Deactivated
                </span>
              }
            />
          )}
          {refundReasonSave && (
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
        {selectedDeactivatedRefundReason && (
          <ConfirmationModal
            content={"Are you sure you want to reactivate this refund reason?"}
            open={selectedDeactivatedRefundReason ? true : false}
            handleClose={() => {
              setSelectedDeactivatedRefundReason(null);
            }}
            performAction={() => {
              activateRefundReason(selectedDeactivatedRefundReason!);
            }}
            Id={
              selectedDeactivatedRefundReason!.Id &&
              (selectedDeactivatedRefundReason!.Id as number)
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
                          className="tableHeadIcons"
                          data-testid="sort-click"
                          onClick={() =>
                            handleSort(
                              header.id as keyof RefundReasonTableDataResultDTO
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
              {refundReasonData.map((row, index) => {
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
                      {row?.IsFreeTextAllowed ? "Yes" : "No"}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.EligibleForFullRefund ? "Yes" : "No"}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.EligibleForPartialRefund ? "Yes" : "No"}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.PostOrderHourLimit}
                    </TableCell>
                    {showActionColumn() && (
                      <TableCell
                        className="tableRowContent"
                        id={style.actionBtnContainer}
                      >
                        {viewDeactivatedRecords ? (
                          <Switch
                            className="switchMuiRootStyle"
                            classes={{
                              track: "trackColor",
                              thumb: "thumbColor",
                            }}
                            checked={
                              selectedDeactivatedRefundReason?.Id === row.Id
                            }
                            onChange={(event) =>
                              setSelectedDeactivatedRefundReason(row)
                            }
                          />
                        ) : (
                          <>
                            <Box
                              display={"flex"}
                              flexDirection={"row"}
                              justifyContent={"space-around"}
                              alignItems={"center"}
                            >
                              {refundReasonUpdate && (
                                <Tooltip title="Edit" placement="top">
                                  <Button
                                    data-testid={"edit-button"}
                                    onClick={() => {
                                      setModalOpen(true);
                                      setIsEditMode(true);
                                      setSelectedRefundReasonId(row?.Id);
                                    }}
                                  >
                                    <Image
                                      alt="edit icon"
                                      src={tableActionIcon}
                                      width={20}
                                      height={20}
                                      id={style.editIcon}
                                    />
                                  </Button>
                                </Tooltip>
                              )}
                              {refundReasonDelete && (
                                <Tooltip
                                  title={`${ACTION_TOOLTIP_LABEL.DEACTIVATE}`}
                                  placement="top"
                                >
                                  <Button
                                    data-testid={"delete-button"}
                                    onClick={() => {
                                      handleDeleteRefundReasonModalOpen(
                                        row?.Id
                                      );
                                    }}
                                  >
                                    <Image
                                      src={deleteIcon}
                                      width={20}
                                      height={20}
                                      id={style.deleteIcon}
                                      alt="delete icon"
                                    />
                                  </Button>
                                </Tooltip>
                              )}
                            </Box>
                          </>
                        )}
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
              {refundReasonData.length === 0 && isLoading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!isLoading && refundReasonData.length === 0 ? (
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
          <AddRefundReason
            setModalOpen={setModalOpen}
            isEditMode={isEditMode}
            setIsEditMode={setIsEditMode}
            getRefundReasonTableData={getRefundReasonTableData}
            selectedRefundReasonId={selectedRefundReasonId}
          />
        }
        cstmStyle={"addRefundReasonModal"}
      />
      {deleteRefundReasonModal && (
        <ConfirmationModal
          content="Are you sure you want to delete this refund reason?"
          open={deleteRefundReasonModal}
          handleClose={() => {
            setDeleteRefundReasonModal(false);
            setSelectedRefundReasonId(0);
          }}
          performAction={deleteRefundReason}
          Id={selectedRefundReasonId && (selectedRefundReasonId as number)}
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
        dataCount={refundReasonRowCount}
        page={page}
        setPage={setPage}
        setRowsPerPage={rowsPerPageChange}
        rowsPerPage={rowsPerPage}
      />
    </Box>
  );
};

export default RefundReason;
