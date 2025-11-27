import React, { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { SortOrder } from "@/types/BaseInput.types";
import { UserSetupUserTableDataResultDTO } from "@/types/userSetup.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";

import { ERROR_MESSAGE } from "../../../../host/src/constants/auth.constants";
import { SetupUserConstants } from "@/constants/user.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  ACTION_TOOLTIP_LABEL,
} from "@root/host/src/constants/common.constants";

import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Table,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  Typography,
  TableBody,
  AlertColor,
  Tooltip,
  Switch,
  TableSortLabel,
} from "@mui/material";
import style from "./UserType.module.scss";
import editIcon from "../../../../assets/Images/icons/editIcon.svg";
import deleteIcon from "../../../../assets/Images/icons/deleteIcon.svg";

import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

import {
  GetAllUserTypeDataWithGrid,
  DeleteUserType,
  ActivateUserType,
} from "@/service/userType.service";

import { UserTypeTableDTO } from "@/types/userType.types";
import {
  UserTypeConstants,
  UserTypeTableHeader,
} from "@/constants/userType.constants";

import AddUserTypeModal from "./AddUserTypeModal/AddUserTypeModal";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const UserType = () => {
  const [
    shouldCreateUserType,
    shouldEditUserType,
    shouldDeleteUserType,
    shouldActivateUserType,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permission.USER_SETUP.USER_TYPE.ADD_USER_TYPE,
        Permission.USER_SETUP.USER_TYPE.EDIT_USER_TYPE,
        Permission.USER_SETUP.USER_TYPE.DELETE_USER_TYPE,
        Permission.USER_SETUP.USER_TYPE.ACTIVATE_USER_TYPE,
      ],
    })
  ) as boolean[];
  const isLoading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [userSetupUserData, setUserSetupUserData] = useState<
    UserTypeTableDTO[]
  >([]);
  const [userSetupUserDataRowCount, setUserSetupUserDataDataRowCount] =
    useState<number>(0);
  const [getModalOpen, setModalOpen] = useState(false);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = React.useState<SortOrder>("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("Id");
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [viewDeactivatedUsers, setViewDeactivatedUsers] =
    useState<boolean>(false);
  const [getAddUpdateStatus, setAddUpdateStatus] = useState("");
  const [selectedUserId, setSelectedUserId] = useState<number>(0);
  const [deleteUserModal, setDeleteUserModal] = React.useState<boolean>(false);

  const [getUserId, setUserId] = useState<number | string>(0);
  const [selectedDeletedUT, setSelectedDeletedUT] =
    useState<UserTypeTableDTO | null>(null);

  const [filters, setFilter] = useState("");
  const [isReload, setIsReload] = useState(false);
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(UserTypeTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const handleSort = (fieldKey: keyof UserSetupUserTableDataResultDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const handleReload = () => {
    getUserSetupUserTableData();
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getUserSetupUserTableData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetAllUserTypeDataWithGrid(viewDeactivatedUsers, params, filters || "")
      .then((res) => {
        const data = res?.data?.Result;
        setUserSetupUserData(data?.Results);
        setUserSetupUserDataDataRowCount(data?.RowCount);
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

  const handleViewDeactivatedUsersChange = () => {
    setViewDeactivatedUsers(!viewDeactivatedUsers);
  };

  const handleDeleteUserModalOpen = (Id: number) => {
    setSelectedUserId(Id);
    setDeleteUserModal(true);
  };

  const deleteUserType = () => {
    if (selectedUserId) {
      DeleteUserType(selectedUserId)
        .then((res) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );

          getUserSetupUserTableData();
          setDeleteUserModal(false);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  React.useEffect(() => {
    getUserSetupUserTableData();
  }, [
    viewDeactivatedUsers,
    page,
    rowsPerPage,
    order,
    orderBy,
    isReload,
    filters,
  ]);

  React.useEffect(() => {
    if (filters) {
      methods.reset();
    }
  }, [viewDeactivatedUsers]);

  const activateDeletedUT = (row: UserTypeTableDTO) => {
    ActivateUserType(row.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setViewDeactivatedUsers(false);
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

  /**
   * hide or un hide action column based on permission
   * @returns
   */
  const showActionColumn = () => {
    if ((shouldDeleteUserType || shouldEditUserType) && !viewDeactivatedUsers) {
      return true;
    } else if (viewDeactivatedUsers && shouldActivateUserType) {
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
    return UserTypeTableHeader.filter((header: any) => {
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
          <Typography className="iris_table_heading">User Type</Typography>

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
          {shouldActivateUserType && (
            <FormControlLabel
              className={style.viewDeactivatedStoreCheckBoxLabel}
              control={
                <Checkbox
                  className={style.viewDeactivatedStoreCheckBox}
                  data-testid="view-deactivated-users-checkbox"
                  checked={viewDeactivatedUsers}
                  value={viewDeactivatedUsers}
                  onChange={handleViewDeactivatedUsersChange}
                />
              }
              label={
                <span className={style.viewDeactivatedStoreCheckBoxLabelText}>
                  View Deactivated
                </span>
              }
            />
          )}
          {shouldCreateUserType && (
            <Button
              className={style.addButton}
              data-testid="add-new-store-modal-open-button"
              onClick={() => {
                setModalOpen(true);
                setAddUpdateStatus(SetupUserConstants.ADD_UPDATE_STATUS.ADD);
                setUserId(0);
              }}
            >
              ADD NEW
            </Button>
          )}
        </Box>
      </Box>
      <div className="iris_table">
        {selectedDeletedUT && (
          <ConfirmationModal
            content={UserTypeConstants.ARCHIVE_USER_TYPE}
            open={selectedDeletedUT ? true : false}
            handleClose={() => {
              setSelectedDeletedUT(null);
            }}
            performAction={() => {
              activateDeletedUT(selectedDeletedUT!);
              setSelectedDeletedUT(null);
            }}
            Id={selectedDeletedUT!.Id && (selectedDeletedUT!.Id as number)}
            btnOneText={"CANCEL"}
            btnTwoText={"YES"}
          />
        )}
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
                          data-testid={`sort-button-${header.id}`}
                          onClick={() =>
                            handleSort(
                              header.id as keyof UserSetupUserTableDataResultDTO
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
              {userSetupUserData.map((row, index) => {
                return (
                  <TableRow
                    key={index}
                    data-testid="user-setup-user-table-rows"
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
                      data-testid={`table-cell-email`}
                    >
                      {row?.Roles}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-email`}
                    >
                      {row?.IsCdcuser ? "True" : "False"}
                    </TableCell>
                    {showActionColumn() && (
                      <TableCell
                        className="tableRowContent"
                        id={style.actionBtnContainer}
                      >
                        {viewDeactivatedUsers ? (
                          <Switch
                            className="switchMuiRootStyle"
                            classes={{
                              track: "trackColor",
                              thumb: "thumbColor",
                            }}
                            checked={selectedDeletedUT?.Id === row.Id}
                            onChange={(event) => setSelectedDeletedUT(row)}
                          />
                        ) : (
                          <>
                            {shouldEditUserType && (
                              <Tooltip title="Edit" placement="top">
                                <Image
                                  src={editIcon}
                                  height={20}
                                  width={20}
                                  alt="edit icon"
                                  data-testid={"edit-button"}
                                  onClick={() => {
                                    setModalOpen(true);
                                    setAddUpdateStatus(
                                      SetupUserConstants.ADD_UPDATE_STATUS
                                        .UPDATE
                                    );
                                    setUserId(row?.Id);
                                  }}
                                />
                              </Tooltip>
                            )}
                            {shouldDeleteUserType && (
                              <Tooltip
                                title={`${ACTION_TOOLTIP_LABEL.DEACTIVATE}`}
                                placement="top"
                              >
                                <Image
                                  src={deleteIcon}
                                  height={20}
                                  width={20}
                                  alt="delete icon"
                                  data-testid={"delete-button"}
                                  onClick={() => {
                                    handleDeleteUserModalOpen(row?.Id);
                                  }}
                                />
                              </Tooltip>
                            )}
                          </>
                        )}
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
              {userSetupUserData.length === 0 && isLoading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!isLoading && userSetupUserData.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
      <CustomTablePagination
        dataCount={userSetupUserDataRowCount}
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
        modalOpen={getModalOpen}
        setModalOpen={setModalOpen}
        modalInner={
          <AddUserTypeModal
            setModalOpen={setModalOpen}
            getAddUpdateStatus={getAddUpdateStatus}
            getUserId={getUserId}
            setIsReload={setIsReload}
            isReload={isReload}
          />
        }
        cstmStyle={"addUserRoleModal"}
      />
      {deleteUserModal && (
        <ConfirmationModal
          content="Do you want to delete the user type?"
          open={deleteUserModal}
          handleClose={() => {
            setDeleteUserModal(false);
            setSelectedUserId(0);
          }}
          performAction={deleteUserType}
          Id={selectedUserId && (selectedUserId as number)}
          btnOneText="CANCEL"
          btnTwoText="DELETE"
        />
      )}
    </Box>
  );
};

export default UserType;
