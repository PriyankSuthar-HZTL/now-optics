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
import style from "./OrderGroupStatusCode.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import Image from "next/image";
import editIcon from "../../../../../assets/Images/icons/editIcon.svg";
import deleteIcon from "../../../../../assets/Images/icons/deleteIcon.svg";

import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import {
  GetAllOrderGroupCodeStatus,
  DeleteOrderGroupStatusCode,
  ActivateOrderGroupStatusCode,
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
  FormDataOrderGroupStatusCodeDTO,
  OrderGroupStatusCodeResultDTO,
} from "@/types/order.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import AddOrderGroupStatusCode from "./AddOrderGroupStatusCode/AddOrderGroupStatusCode";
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

const OrderGroupStatusCode: FC<Props> = ({ tab, tabHeader }) => {
  const [
    orderGroupStatusCodeSave,
    orderGroupStatusCodeUpdate,
    orderGroupStatusCodeDelete,
    orderGroupStatusCodeActivate,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.ORDER_SETUP.ORDER_GROUP_STATUS_CODE,
    })
  ) as boolean[];
  const { showSnackBar } = useSnackBar();

  const [orderGroupStatusCodeData, setOrderGroupStatusCodeData] = useState<
    OrderGroupStatusCodeResultDTO[]
  >([]);
  const [orderGroupStatusCodeRowCount, setOrderGroupStatusCodeRowCount] =
    useState<number>(0);

  const [deleteOrderGroupStatusCodeModal, setDeleteOrderGroupStatusCodeModal] =
    React.useState<boolean>(false);
  const [getModalOpen, setModalOpen] = React.useState(false);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = React.useState<SortOrder>("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("Name");
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [selectedOrderGroupStatusCodeId, setSelectedOrderGroupStatusCodeId] =
    useState<number>(0);
  const [selectedOrderGroupStatusCode, setSelectedOrderGroupStatusCode] =
    useState<FormDataOrderGroupStatusCodeDTO>();
  const [
    viewDeactivatedOrderGroupStatusCode,
    setViewDeactivatedOrderGroupStatusCode,
  ] = useState<boolean>(false);
  const [
    selectedDeactivatedOrderGroupStatusCode,
    setSelectedDeactivatedOrderGroupStatusCode,
  ] = useState<OrderGroupStatusCodeResultDTO | null>(null);
  const [filters, setFilter] = useState("");
  const [deactivated, setDeactivated] = useState<boolean>(false);
  const isLoading = useAxiosLoader();

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(tabHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const handleReload = () => {
    GetAllOrderGroupCodeStatus(viewDeactivatedOrderGroupStatusCode);
  };
  const handleSort = (fieldKey: keyof OrderGroupStatusCodeResultDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getAllOrderGroupStatusCodeDataTable = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetAllOrderGroupCodeStatus(
      viewDeactivatedOrderGroupStatusCode,
      params,
      filters
    )
      .then((res) => {
        const data = res?.data?.Result;
        setOrderGroupStatusCodeData(data?.Results);
        setOrderGroupStatusCodeRowCount(data?.RowCount);
        setReloadButtonDisabled(false);
        setDeactivated(viewDeactivatedOrderGroupStatusCode);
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

  const handleDeleteOrderStatusCodeSeqModalOpen = (Id: number) => {
    setSelectedOrderGroupStatusCodeId(Id);
    setDeleteOrderGroupStatusCodeModal(true);
  };

  const deleteOrderGroupStatusCode = () => {
    if (selectedOrderGroupStatusCodeId) {
      DeleteOrderGroupStatusCode(selectedOrderGroupStatusCodeId)
        .then((res) => {
          const data = res?.data;
          showSnackBar(
            data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          getAllOrderGroupStatusCodeDataTable();
          setDeleteOrderGroupStatusCodeModal(false);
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

  const handleViewDeactivatedOrderGroupStatusCode = () => {
    setViewDeactivatedOrderGroupStatusCode(
      !viewDeactivatedOrderGroupStatusCode
    );
    setPage(0);
  };
  useEffect(() => {
    getAllOrderGroupStatusCodeDataTable();
  }, [
    viewDeactivatedOrderGroupStatusCode,
    page,
    rowsPerPage,
    order,
    orderBy,
    filters,
  ]);

  const activateOrderGroupStatusCode = (row: OrderGroupStatusCodeResultDTO) => {
    ActivateOrderGroupStatusCode(row.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setViewDeactivatedOrderGroupStatusCode(false);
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

  const showActionColumn = () => {
    if (
      (orderGroupStatusCodeDelete || orderGroupStatusCodeUpdate) &&
      !deactivated
    ) {
      return true;
    } else if (deactivated && orderGroupStatusCodeActivate) {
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
          {orderGroupStatusCodeActivate && (
            <FormControlLabel
              className={style.viewDeactivatedStoreCheckBoxLabel}
              control={
                <Checkbox
                  className={style.viewDeactivatedStoreCheckBox}
                  data-testid="view-deactivated-order-group-status-code-checkbox"
                  checked={viewDeactivatedOrderGroupStatusCode}
                  value={viewDeactivatedOrderGroupStatusCode}
                  onChange={handleViewDeactivatedOrderGroupStatusCode}
                />
              }
              label={
                <span className={style.viewDeactivatedStoreCheckBoxLabelText}>
                  View Deactivated
                </span>
              }
            />
          )}
          {orderGroupStatusCodeSave && (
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
        {selectedDeactivatedOrderGroupStatusCode && (
          <ConfirmationModal
            content={
              "Are you sure you want to reactivate this order group status code?"
            }
            open={selectedDeactivatedOrderGroupStatusCode ? true : false}
            handleClose={() => {
              setSelectedDeactivatedOrderGroupStatusCode(null);
            }}
            performAction={() => {
              activateOrderGroupStatusCode(
                selectedDeactivatedOrderGroupStatusCode!
              );
              setSelectedDeactivatedOrderGroupStatusCode(null);
            }}
            Id={
              selectedDeactivatedOrderGroupStatusCode!.Id &&
              (selectedDeactivatedOrderGroupStatusCode!.Id as number)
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
                              header.id as keyof OrderGroupStatusCodeResultDTO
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
              {orderGroupStatusCodeData.map((row, index) => {
                return (
                  <TableRow
                    data-testid="order-group-status-code-table-rows"
                    key={index}
                  >
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-name`}
                    >
                      {row?.Name}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.OrderType}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-order-job-type`}
                    >
                      {row?.OrderJobType}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-order-service-type`}
                    >
                      {row?.OrderServiceType}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-shipping-mode`}
                    >
                      {row?.ShippingMode}
                    </TableCell>

                    {showActionColumn() && (
                      <TableCell className="tableRowContent">
                        {!viewDeactivatedOrderGroupStatusCode ? (
                          <div
                            className="actionIconWrapper"
                            style={{ justifyContent: "start", gap: "10px" }}
                          >
                            {orderGroupStatusCodeUpdate && (
                              <Tooltip
                                title="Edit"
                                style={{ paddingLeft: "0px" }}
                                arrow
                              >
                                <IconButton>
                                  <Image
                                    src={editIcon}
                                    alt="Edit-icon"
                                    height={26}
                                    width={28}
                                    data-testid={"edit-button"}
                                    onClick={() => {
                                      setModalOpen(true);
                                      setIsEditMode(true);
                                      setSelectedOrderGroupStatusCode(row);
                                    }}
                                  />
                                </IconButton>
                              </Tooltip>
                            )}
                            {orderGroupStatusCodeDelete && (
                              <Tooltip
                                title={`${ACTION_TOOLTIP_LABEL.DEACTIVATE}`}
                                style={{ paddingLeft: "0px" }}
                                arrow
                              >
                                <IconButton>
                                  <Image
                                    height={23}
                                    width={24}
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
                                      selectedDeactivatedOrderGroupStatusCode?.Id ===
                                      row.Id
                                    }
                                    onChange={(event) =>
                                      setSelectedDeactivatedOrderGroupStatusCode(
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
              {orderGroupStatusCodeData.length === 0 && isLoading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!isLoading && orderGroupStatusCodeData.length === 0 ? (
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
          <AddOrderGroupStatusCode
            setModalOpen={setModalOpen}
            isEditMode={isEditMode}
            setIsEditMode={setIsEditMode}
            selectedOrderGroupStatusCodeData={selectedOrderGroupStatusCode}
            getAllOrderGroupStatusCodeDataTable={
              getAllOrderGroupStatusCodeDataTable
            }
          />
        }
        cstmStyle={"addLabTypeStatusModal"}
      />
      {deleteOrderGroupStatusCodeModal && (
        <ConfirmationModal
          content="Are you sure you want to delete this order group status code?"
          open={deleteOrderGroupStatusCodeModal}
          handleClose={() => {
            setDeleteOrderGroupStatusCodeModal(false);
            setSelectedOrderGroupStatusCodeId(0);
          }}
          performAction={deleteOrderGroupStatusCode}
          Id={
            selectedOrderGroupStatusCodeId &&
            (selectedOrderGroupStatusCodeId as number)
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
        dataCount={orderGroupStatusCodeRowCount}
        page={page}
        setPage={setPage}
        setRowsPerPage={rowsPerPageChange}
        rowsPerPage={rowsPerPage}
      />
    </Box>
  );
};

export default OrderGroupStatusCode;
