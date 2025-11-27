import dynamic from "next/dynamic";
import Image from "next/image";
import React, { FC, FunctionComponent, useEffect, useState } from "react";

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
} from "@mui/material";

import useTableFilter from "@root/host/src/hooks/useTableFilter";

import DeleteIcon from "@root/assets/Images/icons/delete.svg";
import EditIcon from "@root/assets/Images/icons/editIcon.svg";

import style from "./OrderStatus.module.scss";

import { SortOrder } from "@/types/BaseInput.types";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";

import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

import { OrderStatusHeaderMessageConstants } from "@/constants/order.constants";
import {
  ActivateOrderStatus,
  DeleteOrderStatus,
  OrderStatusById,
  OrderStatusGrid,
} from "@/service/orderSetup.service";
import {
  OrderStatusEditFormDTO,
  OrderStatusGridDTO,
} from "@/types/order.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  ACTION_TOOLTIP_LABEL,
} from "@root/host/src/constants/common.constants";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import AddEditOrderStatus from "./AddEditOrderStatus/AddEditOrderStatus";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import TableSortLabel from "@mui/material/TableSortLabel";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as FunctionComponent<TableFilterDTO>;

const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as FunctionComponent<CustomTablePaginationDTO>;

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

type Props = {
  tab: string;
  tabHeader: any;
};
const OrderStatus: FC<Props> = ({ tab, tabHeader }) => {
  const [
    orderStatusSave,
    orderStatusUpdate,
    orderStatusDelete,
    orderStatusActivate,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.ORDER_SETUP.ORDER_STATUS,
    })
  ) as boolean[];

  const { showSnackBar } = useSnackBar();
  const [filters, setFilters] = useState("");
  const [order, setOrder] = useState<SortOrder>("desc");
  const [page, setPage] = useState<number>(0);
  const [orderBy, setOrderBy] = useState<string | null>("Code");
  const [modalOpen, setModalOpen] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [orderStatus, setOrderStatus] = useState<OrderStatusGridDTO[]>([]);
  const [editFormData, setEditFormData] =
    useState<OrderStatusEditFormDTO | null>(null);
  const [deleteCounty, setDeleteCounty] = useState(false);
  const [selectedDelete, setSelectedDelete] =
    useState<OrderStatusGridDTO | null>(null);
  const [selectedOrderStatus, setSelectedOrderStatus] =
    useState<OrderStatusGridDTO | null>(null);
  const [viewDeactivatedOrderStatus, setViewDeactivatedOrderStatus] =
    useState<boolean>(false);
  const [deactivated, setDeactivated] = useState<boolean>(false);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const isLoading = useAxiosLoader();

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(tabHeader, (filterText) => {
      setPage(0);
      setFilters(filterText);
    });

  const handleRequestSort = (property: string) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleViewDeactivatedCounties = () => {
    setViewDeactivatedOrderStatus(!viewDeactivatedOrderStatus);
  };

  const getOrderStatusTableData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    OrderStatusGrid(viewDeactivatedOrderStatus, filters || "", params)
      .then((res) => {
        const data = res?.data?.Result;
        setOrderStatus(data?.Results);
        setTotalCount(Number(data?.RowCount));
        setDeactivated(viewDeactivatedOrderStatus);
        setReloadButtonDisabled(false);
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

  const activateDeletedOrderStatus = (payload: OrderStatusGridDTO) => {
    ActivateOrderStatus(payload.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setViewDeactivatedOrderStatus(false);
      })
      .catch((error) => {
        const errorMessage = error?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  useEffect(() => {
    getOrderStatusTableData();
  }, [viewDeactivatedOrderStatus, page, rowsPerPage, order, orderBy, filters]);

  const handleDelete = (data: OrderStatusGridDTO) => {
    DeleteOrderStatus(data.Id)
      .then((resp: any) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getOrderStatusTableData();
      })
      .catch((err: any) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const openEditCountyModal = async (data: OrderStatusGridDTO) => {
    try {
      const response = await OrderStatusById(data.Id);
      setEditFormData(response.data.Result);
      setModalOpen(true);
    } catch (error: any) {
      showSnackBar(
        error?.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const handleReload = () => {
    getOrderStatusTableData();
  };

  const showActionColumn = () => {
    if ((orderStatusDelete || orderStatusUpdate) && !deactivated) {
      return true;
    } else if (deactivated && orderStatusActivate) {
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
    <div>
      <>
        <Box className={style.tableHeader}>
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
            {orderStatusActivate && (
              <FormControlLabel
                className={style.viewDeactivatedCheckBoxLabel}
                control={
                  <Checkbox
                    className={style.viewDeactivatedCheckBox}
                    checked={viewDeactivatedOrderStatus}
                    value={viewDeactivatedOrderStatus}
                    onChange={handleViewDeactivatedCounties}
                  />
                }
                label={
                  <span className={style.viewDeactivatedCheckBoxLabelText}>
                    View Deactivated
                  </span>
                }
              />
            )}
            {orderStatusSave && (
              <Button
                className={style.addButton}
                data-testid="add-county-modal-open-button"
                onClick={() => {
                  setModalOpen(true);
                }}
              >
                ADD NEW
              </Button>
            )}
          </Box>
        </Box>
        <Box sx={{ maxWidth: 1620, overflow: "hidden" }}>
          <div className="iris_table">
            <TableContainer sx={{ overflow: "auto" }}>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {headers().map((header: any, index: number) => {
                      return (
                        <TableCell
                          sx={{ width: header.width }}
                          key={header.id}
                          className="tableHeadContent"
                        >
                          <div className="textIconWrapper">
                            {header.isSort ? (
                              <div
                                className="tableHeadIcons"
                                data-testid="sort-click"
                                onClick={() => handleRequestSort(header.id)}
                              >
                                <TableSortLabel
                                  active={orderBy === header.id}
                                  direction={
                                    orderBy === header.id ? order : "asc"
                                  }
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
                      );
                    })}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {orderStatus.map((row, index) => {
                    return (
                      <TableRow key={index}>
                        <TableCell className="tableRowContent">
                          {row.Code}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.Description}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.OrderJourneyGroup}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.WebStatus}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.IsRevertAllowed ? "Yes" : "No"}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.IsCourierTrackingMandatory ? "Yes" : "No"}
                        </TableCell>

                        {showActionColumn() && (
                          <TableCell
                            className="tableRowContent"
                            id={style.actionBtnContainer}
                          >
                            {!deactivated ? (
                              <div
                                className="actionIconWrapper"
                                style={{
                                  justifyContent: "start",
                                  gap: "5px",
                                }}
                              >
                                {orderStatusUpdate && (
                                  <Tooltip
                                    title="Edit"
                                    style={{ paddingLeft: "0px" }}
                                    arrow
                                  >
                                    <IconButton
                                      onClick={(e: any) =>
                                        openEditCountyModal(row)
                                      }
                                    >
                                      <Image
                                        src={EditIcon}
                                        alt="Edit-icon"
                                        height={26}
                                        width={28}
                                      />
                                    </IconButton>
                                  </Tooltip>
                                )}
                                {orderStatusDelete && (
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
                                          setDeleteCounty(true);
                                          setSelectedOrderStatus(row);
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
                                        checked={selectedDelete?.Id === row.Id}
                                        onChange={(event: any) =>
                                          setSelectedDelete(row)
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
                  {orderStatus.length === 0 && isLoading && (
                    <LoadingScreen screenType={LOADING} />
                  )}
                  {!isLoading && orderStatus.length === 0 ? (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  ) : null}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={totalCount}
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
            <PrimaryModal
              modalOpen={modalOpen}
              setModalOpen={() => {
                setModalOpen(false);
                setEditFormData(null);
              }}
              modalInner={
                <AddEditOrderStatus
                  formData={editFormData!}
                  editMode={editFormData ? true : false}
                  handleCloseModal={(reload) => {
                    setModalOpen(false);
                    setEditFormData(null);
                    if (reload) {
                      getOrderStatusTableData();
                    }
                  }}
                />
              }
              cstmStyle={"addEditOrderStatusModal"}
            />
            {deleteCounty && (
              <ConfirmationModal
                content={
                  OrderStatusHeaderMessageConstants.MESSAGE.DELETE_ORDER_STATUS
                }
                open={deleteCounty}
                handleClose={() => {
                  setDeleteCounty(false);
                  setSelectedOrderStatus(null);
                }}
                performAction={() => {
                  handleDelete(selectedOrderStatus!);
                  setDeleteCounty(false);
                  setSelectedOrderStatus(null);
                }}
                Id={
                  selectedOrderStatus!.Id && (selectedOrderStatus!.Id as number)
                }
                btnOneText="CANCEL"
                btnTwoText="DELETE"
              />
            )}
            {selectedDelete && (
              <ConfirmationModal
                content={
                  OrderStatusHeaderMessageConstants.MESSAGE
                    .REACTIVATE_ORDER_STATUS
                }
                open={selectedDelete ? true : false}
                handleClose={() => {
                  setSelectedDelete(null);
                }}
                performAction={() => {
                  activateDeletedOrderStatus(selectedDelete!);
                  setSelectedDelete(null);
                }}
                Id={selectedDelete!.Id && (selectedDelete!.Id as number)}
                btnOneText={"CANCEL"}
                btnTwoText={"YES"}
              />
            )}
          </div>
        </Box>
      </>
    </div>
  );
};

export default OrderStatus;
