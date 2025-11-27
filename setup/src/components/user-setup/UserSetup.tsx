import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { SortOrder } from "@/types/BaseInput.types";
import { SelectOption, UserSetupUserTableDataResultDTO } from "@/types/userSetup.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";

import { ERROR_MESSAGE } from "../../../../host/src/constants/auth.constants";
import {
  SetupUserConstants,
  UserSetupUserTableHeader,
} from "@/constants/user.constants";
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
  Modal,
} from "@mui/material";
import style from "./UserSetup.module.scss";
import editIcon from "../../../../assets/Images/icons/editIcon.svg";
import deleteIcon from "../../../../assets/Images/icons/deleteIcon.svg";
import linkIcon from "../../../../assets/Images/icons/link-icon.svg";
import unlinkIcon from "../../../../assets/Images/icons/unlink-icon.svg";

import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

import AddNew from "./add-new/AddNew";

import {
  DeleteUser,
  GetAllUserSetupDataWithGrid,
} from "@/service/user.service";
import { UserSetupConstants } from "@/constants/userRole.contants";
import { ActivateUT, UnlinkPatinetSetupApi } from "@/service/userSetup.service";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

import SearchPatientLink from "./add-new/SearchPatientLink/SearchPatientLink";
import { GetAllRoles } from "@/service/setup.service";
import MultiSelect from "../common/multiselect/MultiSelect";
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

const UserSetup = () => {
  const [
    shouldCreateUser,
    shouldEditBasicInfo,
    shouldEditBasicAvailability,
    shouldDeleteUser,
    shouldActivateUser,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permission.USER_SETUP.USER.ADD_USER,
        Permission.USER_SETUP.USER.EDIT_BASIC_INFO,
        Permission.USER_SETUP.USER.EDIT_BASIC_AVAILABILITY,
        Permission.USER_SETUP.USER.DELETE_USER,
        Permission.USER_SETUP.USER.ACTIVATE_USER,
      ],
    })
  ) as boolean[];

  const { showSnackBar } = useSnackBar();
  const isLoading = useAxiosLoader();
  const [userSetupUserData, setUserSetupUserData] = useState<
    UserSetupUserTableDataResultDTO[]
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
    useState<UserSetupUserTableDataResultDTO | null>(null);
  const [getUnlinkPatientSetup, setUnlinkPatientSetup] =
    useState<UserSetupUserTableDataResultDTO | null>(null);
  const [getLinkPatientSetup, setLinkPatientSetup] =
    useState<UserSetupUserTableDataResultDTO | null>(null);
  const [isReload, setIsReload] = useState(false);
  const [filters, setFilter] = useState("");

  const [getModalLinkedOpen, setModalLinkedOpen] = useState(false);
  
  const [rolesSelectOptions, setRolesSelectOptions] = useState<SelectOption[]>(
    []
  );

  const [rolesSelectData, setRolesSelectData] = useState<SelectOption[]>([]);
  
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(UserSetupUserTableHeader, (filters) => {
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

  const getUserSetupUserTableData = (resetRole?: boolean) => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    const roles = (rolesSelectData.length && !resetRole) ? rolesSelectData?.map(role => role.Id)?.join(',') : ''
    GetAllUserSetupDataWithGrid(viewDeactivatedUsers, params, filters || "", roles)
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

  const deleteUser = () => {
    if (selectedUserId) {
      DeleteUser(selectedUserId)
        .then((res) => {
          getUserSetupUserTableData();
          setDeleteUserModal(false);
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

  React.useEffect(() => {
    getUserSetupUserTableData();
  }, [
    viewDeactivatedUsers,
    page,
    rowsPerPage,
    order,
    orderBy,
    filters,
    isReload,
  ]);

  React.useEffect(() => {
    if (filters) {
      methods.reset();
    }
  }, [viewDeactivatedUsers]);
  const activateDeletedUT = (row: UserSetupUserTableDataResultDTO) => {
    ActivateUT(row.Id)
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
    if (
      (shouldDeleteUser ||
        shouldEditBasicAvailability ||
        shouldEditBasicInfo) &&
      !viewDeactivatedUsers
    ) {
      return true;
    } else if (viewDeactivatedUsers && shouldActivateUser) {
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
    return UserSetupUserTableHeader.filter((header: any) => {
      if (header.id !== "Action") {
        return header;
      } else if (header.id === "Action" && showActionColumn()) {
        return header;
      }
    });
  };

  const handleLinkUnlink = (row: UserSetupUserTableDataResultDTO) => {
    UnlinkPatinetSetupApi(row.PatientId as number)
      .then((res) => {
        showSnackBar(
          res.data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getUserSetupUserTableData();
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };


  const getRoles = async () => {
    GetAllRoles()
      .then((res) => {
        if (res?.data?.Result !== undefined)
          setRolesSelectOptions(res?.data?.Result);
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


  useEffect(() => {
    getRoles();
  }, []);

  const handleChangeMultiselectDropDown = (
    newValue: SelectOption[],
    keyName: string
  ) => {
    if(newValue.length === 0) {
      getUserSetupUserTableData(true);
    }
    setRolesSelectData(newValue);
  };

  const searchByUserRole = () => {
    if(rolesSelectData.length > 0) {
      getUserSetupUserTableData();
    }
  }

  
  

  return (
    <Box className={style.storeContainer}>
      <Box className={style.storeHeader}>
        <Box className={style.headerLeft}>
          <Typography className="iris_table_heading">User</Typography>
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

          <Box className={style.roleFilter}>
            <MultiSelect
              changeHandler={handleChangeMultiselectDropDown}
              list={rolesSelectOptions}
              keyName={"roles"}
              value={rolesSelectData}
              placeHolderText="Select user role"
              label={<></>}
            />
            <Box component={'div'} className={style.searchBtnContainer}>
              <Button
                className={style.searchButton}
                onClick={searchByUserRole}
              >
                Search
              </Button>
            </Box>
          </Box>
        </Box>
        <Box className={style.headerRight}>
          {shouldActivateUser && (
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
          {shouldCreateUser && (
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
            content={UserSetupConstants.ARCHIVE_USER_SETUP}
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
        {getUnlinkPatientSetup && (
          <ConfirmationModal
            content={UserSetupConstants.UNLINK_PATIENT_SETUP}
            open={getUnlinkPatientSetup ? true : false}
            handleClose={() => {
              setUnlinkPatientSetup(null);
            }}
            performAction={() => {
              handleLinkUnlink(getUnlinkPatientSetup!);

              setUnlinkPatientSetup(null);
            }}
            Id={
              getUnlinkPatientSetup!.Id && (getUnlinkPatientSetup!.Id as number)
            }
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
                          data-testid={`sort-button-${header.id}`}
                          className="tableHeadIcons"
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
                      {row?.DefaultStore}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-first-name`}
                    >
                      {row?.FirstName}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.LastName}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-email`}
                    >
                      {row?.Email}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-pay-roll-id`}
                    >
                      {row?.PayrollId}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-user-type`}
                    >
                      {row?.UserTypeName}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-user-type`}
                    >
                      {row?.Roles}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-patient-name`}
                    >
                      {row?.PatientName}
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
                            {(shouldEditBasicAvailability ||
                              shouldEditBasicInfo) && (
                              <Tooltip title="Edit" placement="top">
                                <Image
                                  src={editIcon}
                                  height={20}
                                  width={21}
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
                            {shouldDeleteUser && (
                              <Tooltip
                                title={`${ACTION_TOOLTIP_LABEL.DEACTIVATE}`}
                                placement="top"
                              >
                                <Image
                                  src={deleteIcon}
                                  height={20}
                                  width={21}
                                  alt="delete icon"
                                  data-testid={"delete-button"}
                                  onClick={() => {
                                    handleDeleteUserModalOpen(row?.Id);
                                  }}
                                />
                              </Tooltip>
                            )}
                            {row.PatientId !== null ? (
                              <Tooltip
                                title={`${ACTION_TOOLTIP_LABEL.UNLINK}`}
                                placement="top"
                              >
                                <Image
                                  src={unlinkIcon}
                                  height={20}
                                  width={21}
                                  alt="delete icon"
                                  data-testid={"delete-button"}
                                  onClick={() => {
                                    setUnlinkPatientSetup(row);
                                  }}
                                />
                              </Tooltip>
                            ) : (
                              <Tooltip
                                title={`${ACTION_TOOLTIP_LABEL.LINK}`}
                                placement="top"
                              >
                                <Image
                                  src={linkIcon}
                                  height={20}
                                  width={21}
                                  alt="delete icon"
                                  data-testid={"delete-button"}
                                  onClick={() => {
                                    setLinkPatientSetup(row);
                                    setModalLinkedOpen(true);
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
          <AddNew
            setModalOpen={setModalOpen}
            getAddUpdateStatus={getAddUpdateStatus}
            getUserId={getUserId}
            setIsReload={setIsReload}
            isReload={isReload}
            shouldEditBasicInfo={shouldEditBasicInfo}
            shouldEditBasicAvailability={shouldEditBasicAvailability}
          />
        }
        cstmStyle={"addNewUserModalWrapper"}
      />
      {deleteUserModal && (
        <ConfirmationModal
          content="Do you want to delete the user?"
          open={deleteUserModal}
          handleClose={() => {
            setDeleteUserModal(false);
            setSelectedUserId(0);
          }}
          performAction={deleteUser}
          Id={selectedUserId && (selectedUserId as number)}
          btnOneText="CANCEL"
          btnTwoText="DELETE"
        />
      )}
      <Modal
        open={getModalLinkedOpen}
        onClose={setModalLinkedOpen}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        data-testid="select-patient-modal"
      >
        <SearchPatientLink
          getLinkPatientSetup={getLinkPatientSetup}
          setModalLinkedOpen={setModalLinkedOpen}
          getUserSetupUserTableData={getUserSetupUserTableData}
        />
      </Modal>
    </Box>
  );
};

export default UserSetup;
