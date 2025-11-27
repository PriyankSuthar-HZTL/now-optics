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
  Tooltip,
  Typography,
  TableSortLabel,
} from "@mui/material";
import React, { FC, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import style from "./OrderStatusCodeSeq.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";

import Image from "next/image";
import editIcon from "../../../../../assets/Images/icons/editIcon.svg";
import deleteIcon from "../../../../../assets/Images/icons/deleteIcon.svg";
import tickIcon from "../../../../../assets/Images/icons/circleFilledWithTick.svg";

import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import {
  GetAllOrderStatusCodeSeqWithGrid,
  DeleteOrderStatusCodeSeqId,
  ActivateOrderStatusCodeSeqId,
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
  FormDataOrderStatusCodeSeqDTO,
  OrderStatusCodeSeqResultDTO,
} from "@/types/order.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import AddOrderStatusCodeSeq from "./AddOrderStatusCodeSeq/AddOrderStatusCodeSeq";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import PopOutStatus from "./PopOutStatus/PopOutStatus";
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

const OrderStatusCodeSeq: FC<Props> = ({ tab, tabHeader }) => {
  const [
    orderStatusCodeSeqSave,
    orderStatusCodeSeqUpdate,
    orderStatusCodeSeqDelete,
    orderStatusCodeSeqActivate,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.ORDER_SETUP.ORDER_STATUS_CODE_SEQUENCING,
    })
  ) as boolean[];
  const { showSnackBar } = useSnackBar();
  const [orderStatusCodeSeqData, setOrderStatusCodeSeqData] = useState<
    OrderStatusCodeSeqResultDTO[]
  >([]);
  const [orderStatusCodeSeqRowCount, setOrderStatusCodeSeqRowCount] =
    useState<number>(0);
  const [deleteOrderStatusCodeSeqModal, setDeleteOrderStatusCodeSeqModal] =
    React.useState<boolean>(false);
  const [getModalOpen, setModalOpen] = React.useState(false);
  const [getModalOpenPopOut, setModalOpenPopOut] = React.useState(false);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = React.useState<SortOrder>("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>(
    "OrderStatusCodeGroupDescription"
  );
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [selectedOrderStatusCodeSeqId, setSelectedOrderStatusCodeSeqId] =
    useState<number>(0);
  const [selectedOrderStatusCodeSeq, setSelectedOrderStatusCodeSeq] =
    useState<FormDataOrderStatusCodeSeqDTO>();
  const [
    viewDeactivatedOrderStatusCodeSeq,
    setViewDeactivatedOrderStatusCodeSeq,
  ] = useState<boolean>(false);
  const [
    selectedDeactivatedOrderStatusCodeSeq,
    setSelectedDeactivatedOrderStatusCodeSeq,
  ] = useState<OrderStatusCodeSeqResultDTO | null>(null);
  const [filters, setFilter] = useState("");
  const isLoading = useAxiosLoader();

  const [popOutModalOpen, setPopOutModalOpen] = useState(false);

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(tabHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const popUpTableHeader = [{}];

  const openModalWithDummyData = () => {
    // setModalData(data);
    setPopOutModalOpen(true);
  };

  const handleReload = () => {
    getAllOrderStatusCodeDataTable();
  };

  const handleSort = (fieldKey: keyof OrderStatusCodeSeqResultDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getAllOrderStatusCodeDataTable = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetAllOrderStatusCodeSeqWithGrid(
      viewDeactivatedOrderStatusCodeSeq,
      params,
      filters
    )
      .then((res) => {
        const data = res?.data?.Result;
        setOrderStatusCodeSeqData(data?.Results);
        setOrderStatusCodeSeqRowCount(data?.RowCount);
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

  const handleDeleteOrderStatusCodeSeqModalOpen = (Id: number) => {
    setSelectedOrderStatusCodeSeqId(Id);
    setDeleteOrderStatusCodeSeqModal(true);
  };

  const showActionColumn = () => {
    if (
      (orderStatusCodeSeqDelete || orderStatusCodeSeqUpdate) &&
      !viewDeactivatedOrderStatusCodeSeq
    ) {
      return true;
    } else if (
      viewDeactivatedOrderStatusCodeSeq &&
      orderStatusCodeSeqActivate
    ) {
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

  const deleteOrderStatusCodeSeq = () => {
    if (selectedOrderStatusCodeSeqId) {
      DeleteOrderStatusCodeSeqId(selectedOrderStatusCodeSeqId)
        .then((res) => {
          showSnackBar(
            res.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          setDeleteOrderStatusCodeSeqModal(false);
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

  const handleViewDeactivatedOrderStatusCodeSeq = () => {
    setViewDeactivatedOrderStatusCodeSeq(!viewDeactivatedOrderStatusCodeSeq);
    setPage(0);
  };

  useEffect(() => {
    getAllOrderStatusCodeDataTable();
  }, [
    viewDeactivatedOrderStatusCodeSeq,
    page,
    rowsPerPage,
    order,
    orderBy,
    filters,
  ]);

  const activateOrderStatusCodeSeq = (row: OrderStatusCodeSeqResultDTO) => {
    ActivateOrderStatusCodeSeqId(row.Id)
      .then((resp) => {
        const data = resp?.data;

        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setViewDeactivatedOrderStatusCodeSeq(false);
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

  const resetEditFormData = () => {
    setIsEditMode(false);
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
          {orderStatusCodeSeqActivate && (
            <FormControlLabel
              className={style.viewDeactivatedStoreCheckBoxLabel}
              control={
                <Checkbox
                  className={style.viewDeactivatedStoreCheckBox}
                  data-testid="view-deactivated-order-status-code-seq-checkbox"
                  checked={viewDeactivatedOrderStatusCodeSeq}
                  value={viewDeactivatedOrderStatusCodeSeq}
                  onChange={handleViewDeactivatedOrderStatusCodeSeq}
                />
              }
              label={
                <span className={style.viewDeactivatedStoreCheckBoxLabelText}>
                  View Deactivated
                </span>
              }
            />
          )}
          {orderStatusCodeSeqSave && (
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
        {selectedDeactivatedOrderStatusCodeSeq && (
          <ConfirmationModal
            content={
              "Are you sure you want to reactivate this order status code sequencing?"
            }
            open={selectedDeactivatedOrderStatusCodeSeq ? true : false}
            handleClose={() => {
              setSelectedDeactivatedOrderStatusCodeSeq(null);
            }}
            performAction={() => {
              activateOrderStatusCodeSeq(
                selectedDeactivatedOrderStatusCodeSeq!
              );
              setSelectedDeactivatedOrderStatusCodeSeq(null);
            }}
            Id={
              selectedDeactivatedOrderStatusCodeSeq!.Id &&
              (selectedDeactivatedOrderStatusCodeSeq!.Id as number)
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
                              header.id as keyof OrderStatusCodeSeqResultDTO
                            )
                          }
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
              {orderStatusCodeSeqData.map((row, index) => {
                return (
                  <TableRow
                    data-testid="user-setup-user-table-rows"
                    key={index}
                  >
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.OrderStatusCodeGroupDescription}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.FromOrderStatusCodeDescription}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.ToOrderStatusCodeDescription}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-first-name`}
                    >
                      {row?.SequenceNumber}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.OrderStatusTransitionTypeDescription}
                    </TableCell>

                    {showActionColumn() && (
                      <TableCell className="tableRowContent">
                        {!viewDeactivatedOrderStatusCodeSeq ? (
                          <div
                            className="actionIconWrapper"
                            style={{ justifyContent: "start", gap: "10px" }}
                          >
                            {orderStatusCodeSeqUpdate && (
                              <Tooltip
                                title="Edit"
                                style={{ paddingLeft: "0px" }}
                                arrow
                              >
                                <IconButton>
                                  <Image
                                    src={editIcon}
                                    alt="Edit-icon"
                                    height={20}
                                    width={20}
                                    data-testid={"edit-button"}
                                    onClick={() => {
                                      setModalOpen(true);
                                      setIsEditMode(true);
                                      setSelectedOrderStatusCodeSeq(row);
                                    }}
                                  />
                                </IconButton>
                              </Tooltip>
                            )}
                            {orderStatusCodeSeqDelete && (
                              <Tooltip
                                title={`${ACTION_TOOLTIP_LABEL.DEACTIVATE}`}
                                style={{ paddingLeft: "0px" }}
                                arrow
                              >
                                <IconButton>
                                  <Image
                                    height={20}
                                    width={20}
                                    src={deleteIcon}
                                    alt="delete-icon"
                                    onClick={() => {
                                      handleDeleteOrderStatusCodeSeqModalOpen(
                                        row?.Id
                                      );
                                    }}
                                  />
                                </IconButton>
                              </Tooltip>
                            )}
                            <Tooltip
                              title="Pop Out Status"
                              style={{ paddingLeft: "0px" }}
                              arrow
                            >
                              <IconButton>
                                <Image
                                  height={20}
                                  width={20}
                                  src={tickIcon}
                                  alt="tick-icon"
                                  onClick={() => setModalOpenPopOut(true)}
                                />
                              </IconButton>
                            </Tooltip>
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
                                      selectedDeactivatedOrderStatusCodeSeq?.Id ===
                                      row.Id
                                    }
                                    onChange={(event) =>
                                      setSelectedDeactivatedOrderStatusCodeSeq(
                                        row
                                      )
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
              {orderStatusCodeSeqData.length === 0 && isLoading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!isLoading && orderStatusCodeSeqData.length === 0 ? (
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
          <AddOrderStatusCodeSeq
            setModalOpen={setModalOpen}
            isEditMode={isEditMode}
            setIsEditMode={setIsEditMode}
            selectedOrderStatusCodeSeqData={selectedOrderStatusCodeSeq}
            getOrderStatusCodeSeqTableData={getAllOrderStatusCodeDataTable}
          />
        }
        cstmStyle={"addLabTypeStatusModal"}
      />

      {/* primary model for popout  */}
      <PrimaryModal
        modalOpen={getModalOpenPopOut}
        setModalOpen={setModalOpenPopOut}
        modalInner={
          <PopOutStatus
            setModalPopOutOpen={setModalOpenPopOut}
            isEditMode={isEditMode}
            setIsEditMode={setIsEditMode}
            selectedOrderStatusCodeSeqData={selectedOrderStatusCodeSeq}
            getOrderStatusCodeSeqTableData={getAllOrderStatusCodeDataTable}
          />
        }
        // TODO: Add Custom style.
      />

      {deleteOrderStatusCodeSeqModal && (
        <ConfirmationModal
          content="Are you sure you want to delete this order status code sequencing?"
          open={deleteOrderStatusCodeSeqModal}
          handleClose={() => {
            setDeleteOrderStatusCodeSeqModal(false);
            setSelectedOrderStatusCodeSeqId(0);
          }}
          performAction={deleteOrderStatusCodeSeq}
          Id={
            selectedOrderStatusCodeSeqId &&
            (selectedOrderStatusCodeSeqId as number)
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
        dataCount={orderStatusCodeSeqRowCount}
        page={page}
        setPage={setPage}
        setRowsPerPage={rowsPerPageChange}
        rowsPerPage={rowsPerPage}
      />
    </Box>
  );
};

export default OrderStatusCodeSeq;
