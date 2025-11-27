import dynamic from "next/dynamic";
import Image from "next/image";
import React, { FunctionComponent, useEffect, useState } from "react";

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

import useTableFilter from "@root/host/src/hooks/useTableFilter";

import DeleteIcon from "@root/assets/Images/icons/delete.svg";
import EditIcon from "@root/assets/Images/icons/editIcon.svg";

import style from "./WarrantySetup.module.scss";


import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";

import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import useAxiosLoader from "@/hooks/useAxiosLoader";

import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  LOADING_TEXT,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  ACTION_TOOLTIP_LABEL,
} from "@root/host/src/constants/common.constants";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { TableHeaderDTO } from "@/types/scheduler.types";
import {
  ActivateWarrantySetup,
  DeleteWarrantySetup,
  GetWarrantySetupGrid,
} from "@/service/warrantySetup.service";
import { WarrantySetupGridDTO } from "@/types/warrantySetup.types";
import AddNewWarrantySetup from "./AddNewWarrantySetup/AddNewWarrantySetup";
import Permissions from "@/constants/WarrantySetupPermission.constants";
import { WarrantySetupTableHeader } from "@/constants/warrantySetup.constants";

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

const WarrantySetup = () => {
  const { showSnackBar } = useSnackBar();
  const [filters, setFilters] = useState("");
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState<number>(0);
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [warranty, setWarranty] = useState<WarrantySetupGridDTO[]>([]);
  const [addNewWarrantySetup, setAddNewWarrantySetup] = useState(false);
  const [isWarrantySetupEditMode, setIsWarrantySetupEditMode] =
    useState<boolean>(false);
  const [editWarrantySetupId, setEditWarrantySetupId] = useState<number>(0);
  const [deleteWarrantySetupModalOpen, setDeleteWarrantySetupModalOpen] =
    useState(false);
  const [selectedDeletedRole, setSelectedDeletedRole] =
    useState<WarrantySetupGridDTO | null>(null);
  const [showDeleted, setShowDeleted] = useState<boolean>(false);
  const [deletedRoles, setDeletedRoles] = useState<boolean>(false);
  const [deleteWarrantySetupId, setDeleteWarrantySetupId] = useState<number>(0);
  const [totalWarrantySetupCount, setTotalWarrantySetupCount] =
    useState<number>(0);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);

  const isLoading = useAxiosLoader();

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(WarrantySetupTableHeader, (filterText) => {
      setPage(0);
      setFilters(filterText);
    });

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };
  const [
    isWarrantySetupAddPermission,
    isWarrantySetupUpdatePermission,
    isWarrantySetupDeletePermission,
    isWarrantySetupReactivatePermission,
  ] = useAppSelector((state: any) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permissions.WARRANTY_SETUP.ADD,
        Permissions.WARRANTY_SETUP.EDIT,
        Permissions.WARRANTY_SETUP.DELETE,
        Permissions.WARRANTY_SETUP.REACTIVATE,
      ],
    })
  ) as boolean[];

  const handeleEditWarrantySetupModalOpen = (Id: number) => {
    setEditWarrantySetupId(Id);
    setIsWarrantySetupEditMode(true);
    setAddNewWarrantySetup(true);
  };

  const handleDeleteWarrantySetupModalOpen = (Id: number) => {
    setDeleteWarrantySetupId(Id);
    setDeleteWarrantySetupModalOpen(true);
  };

  const getWarrantySetupData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetWarrantySetupGrid({ ...params, filters }, showDeleted)
      .then(({ data }) => {
        setWarranty(data.Result.Results);
        setTotalWarrantySetupCount(Number(data?.Result.RowCount));
        setReloadButtonDisabled(false);
        setDeletedRoles(showDeleted);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setReloadButtonDisabled(false);
        setDeletedRoles(showDeleted);
      });
  };

  const deleteWarrantySetupDetails = (id: number) => {
    DeleteWarrantySetup(id)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getWarrantySetupData();
        setDeleteWarrantySetupModalOpen(false);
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

  const activateDeletedWarrantySetup = (role: WarrantySetupGridDTO) => {
    ActivateWarrantySetup(role.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setShowDeleted(false);
      })
      .catch((err) => {
        const message = err.response
          ? err.response.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const handleReload = () => {
    getWarrantySetupData();
  };

  const showActionColumn = () => {
    if (
      (isWarrantySetupDeletePermission || isWarrantySetupUpdatePermission) &&
      !deletedRoles
    ) {
      return true;
    } else if (deletedRoles && isWarrantySetupReactivatePermission) {
      return true;
    } else {
      return false;
    }
  };

  const handleAddNewWarrantySetupModalOpen = () => {
    setIsWarrantySetupEditMode(false);
    setAddNewWarrantySetup(true);
  };

  const headers = () => {
    return WarrantySetupTableHeader.filter((header: any) => {
      if (header.name !== "Action") {
        return header;
      } else if (header.name === "Action" && showActionColumn()) {
        return header;
      }
    });
  };

  useEffect(() => {
    getWarrantySetupData();
  }, [showDeleted, page, rowsPerPage, order, orderBy, filters]);

  return (
    <div className={style.mainBox}>
      <>
        {deleteWarrantySetupModalOpen && (
          <ConfirmationModal
            content="Are you sure you want to delete this warranty setup?"
            open={deleteWarrantySetupModalOpen}
            handleClose={() => {
              setDeleteWarrantySetupModalOpen(false);
            }}
            performAction={() => {
              deleteWarrantySetupDetails(deleteWarrantySetupId);
            }}
            Id={deleteWarrantySetupId}
            btnOneText="CANCEL"
            btnTwoText="YES"
          />
        )}
        {selectedDeletedRole && (
          <ConfirmationModal
            content={"Are you sure you want to reactivate this warranty setup?"}
            open={selectedDeletedRole ? true : false}
            handleClose={() => {
              setSelectedDeletedRole(null);
            }}
            performAction={() => {
              activateDeletedWarrantySetup(selectedDeletedRole!);
              setSelectedDeletedRole(null);
            }}
            Id={selectedDeletedRole!.Id && (selectedDeletedRole!.Id as number)}
            btnOneText={"CANCEL"}
            btnTwoText={"YES"}
          />
        )}
        <Box className={style.tableHeader}>
          <Box className={style.headerLeft}>
            <Typography className="iris_table_heading">
              Warranty Setup
            </Typography>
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
            {isWarrantySetupReactivatePermission && (
              <FormControlLabel
                className={style.viewDeactivatedCheckBoxLabel}
                control={
                  <Checkbox
                    className={style.viewDeactivatedCheckBox}
                    checked={showDeleted}
                    onChange={() => setShowDeleted(!showDeleted)}
                  />
                }
                label={
                  <span className={style.viewDeactivatedCheckBoxLabelText}>
                    View Deactivated
                  </span>
                }
              />
            )}
            {isWarrantySetupAddPermission && (
              <Button
                className={style.addButton}
                onClick={handleAddNewWarrantySetupModalOpen}
              >
                ADD New
              </Button>
            )}
            <PrimaryModal
              cstmStyle={"addStoreModal"}
              modalOpen={addNewWarrantySetup}
              setModalOpen={setAddNewWarrantySetup}
              modalInner={
                <AddNewWarrantySetup
                  setModalOpen={setAddNewWarrantySetup}
                  isWarrantySetupEditMode={isWarrantySetupEditMode}
                  editWarrantySetupId={editWarrantySetupId}
                  getWarrantySetupData={getWarrantySetupData}
                />
              }
            />
          </Box>
        </Box>
        <Box sx={{ maxWidth: 1620, overflow: "hidden" }}>
          <div className="iris_table">
            <TableContainer sx={{ overflow: "auto" }}>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {headers().map((header: TableHeaderDTO, index: number) => {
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
                                onClick={(e) => handleRequestSort(e, header.id)}
                              >
                                <TableSortLabel
                                  active={orderBy === header.id}
                                  direction={
                                    orderBy === header.id ? order : "asc"
                                  }
                                >
                                  <span className="tableHeadText">
                                    {header.name === "Action" && deletedRoles
                                      ? "Reactivate"
                                      : header.name}
                                  </span>
                                </TableSortLabel>
                              </div>
                            ) : (
                              <span className="tableHeadText">
                                {header.name === "Action" && deletedRoles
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
                  {warranty && warranty.length > 0
                    ? warranty.map((row, index) => {
                        return (
                          <TableRow key={index}>
                            <TableCell className="tableRowContent">
                              {row.WarrantyMasterProduct}
                            </TableCell>
                            <TableCell className="tableRowContent">
                              {row.ProductType}
                            </TableCell>
                            <TableCell className="tableRowContent">
                              {row.ValidityPeriodInDays}
                            </TableCell>
                            <TableCell className="tableRowContent">
                              {row.DiscountType}
                            </TableCell>
                            <TableCell className="tableRowContent">
                              {row.DiscountType !== "Flat Discount ($)"
                                ? `${row.DiscountValue}%`
                                : `$${row.DiscountValue}`}
                            </TableCell>
                            <TableCell className="tableRowContent">
                              {row.Remark}
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              id={style.actionContainer}
                            >
                              {showActionColumn() && (
                                <>
                                  {deletedRoles ? (
                                    <div className={style.switchWrapper}>
                                      <Switch
                                        className={`${style.customSwitchStyle} switchMuiRootStyle `}
                                        classes={{
                                          track: "trackColor",
                                          thumb: "thumbColor",
                                        }}
                                        checked={
                                          selectedDeletedRole?.Id === row.Id
                                        }
                                        onChange={() =>
                                          setSelectedDeletedRole(row)
                                        }
                                      />
                                    </div>
                                  ) : (
                                    <div
                                      className="actionIconWrapper"
                                      style={{
                                        justifyContent: "start",
                                        gap: "10px",
                                      }}
                                    >
                                      <>
                                        {isWarrantySetupUpdatePermission && (
                                          <Tooltip
                                            title="Edit"
                                            style={{ paddingLeft: "0px" }}
                                            arrow
                                          >
                                            <IconButton
                                              onClick={() => {
                                                handeleEditWarrantySetupModalOpen(
                                                  row.Id
                                                );
                                              }}
                                            >
                                              <Image
                                                src={EditIcon}
                                                alt="Edit-icon"
                                                height={24}
                                                width={24}
                                              />
                                            </IconButton>
                                          </Tooltip>
                                        )}
                                        {isWarrantySetupDeletePermission && (
                                          <Tooltip
                                            title={`${ACTION_TOOLTIP_LABEL.DEACTIVATE}`}
                                            style={{ paddingLeft: "0px" }}
                                            arrow
                                          >
                                            <IconButton>
                                              <Image
                                                height={20}
                                                width={16}
                                                src={DeleteIcon}
                                                alt="delete-icon"
                                                onClick={() => {
                                                  handleDeleteWarrantySetupModalOpen(
                                                    row.Id
                                                  );
                                                }}
                                              />
                                            </IconButton>
                                          </Tooltip>
                                        )}
                                      </>
                                    </div>
                                  )}
                                </>
                              )}
                            </TableCell>
                          </TableRow>
                        );
                      })
                    : null}
                  {isLoading && warranty.length === 0 && (
                    <TableRow>
                      <TableCell sx={{ border: "none", padding: "7.5px" }}>
                        <Typography
                          variant="body1"
                          component="p"
                          className={style.statusText}
                        >
                          {LOADING_TEXT}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                  {!isLoading && warranty.length === 0 && (
                    <TableRow className={style.statusText}>
                      <TableCell
                        sx={{ border: "none", padding: "7.5px" }}
                        colSpan={6}
                      >
                        <Typography
                          variant="body1"
                          component="p"
                          className={style.statusText}
                        >
                          {NO_RECORD_FOUND}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={totalWarrantySetupCount}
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
              />
            ) : null}
          </div>
        </Box>
      </>
    </div>
  );
};

export default WarrantySetup;
