import {
  UserSetupConstants,
  UserSetupTableHeader,
} from "@/constants/userRole.contants";
import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Menu,
  MenuItem,
  Tooltip,
  FormControlLabel,
  Checkbox,
  Switch,
  TableSortLabel,
} from "@mui/material";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import style from "./AllUserRolesTable.module.scss";
import ViewIcon from "../../../../../assets/Images/icons/printIcon.svg";
import EditIcon from "../../../../../assets/Images/icons/editIcon.svg";
import CopyIcon from "../../../../../assets/Images/icons/copy.svg";
import DeleteIcon from "../../../../../assets/Images/icons/delete.svg";
import { FunctionComponent } from "react";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import AddUserRoleModal from "../AddUserModal/AddUserRoleModal";
import UserPermissionModal from "../UserPermissionModal/UserPermissionModal";
import {
  RoleDataDTO,
  RolesGridResponseDTO,
  SortOrder,
} from "@/types/BaseInput.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import {
  ActivateRole,
  DeleteRole,
  GetAllRolesGrid,
} from "../../../service/setup.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  ACTION_TOOLTIP_LABEL,
} from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { PermissionModalMode } from "@/types/Permission.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import useAxiosLoader from "@/hooks/useAxiosLoader";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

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

const AllUserRolesTable = () => {
  const [
    shouldCreateUserRole,
    shouldEditUserRole,
    shouldEditUserPermission,
    shouldCopyUserPermission,
    shouldDeleteUserPermission,
    shouldActivateUserRole,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permission.USER_SETUP.USER_ROLE.ADD_USER_ROLE,
        Permission.USER_SETUP.USER_ROLE.EDIT_USER_ROLE,
        Permission.USER_SETUP.USER_ROLE.EDIT_USER_PERMISSION,
        Permission.USER_SETUP.USER_ROLE.COPY_USER_ROLE,
        Permission.USER_SETUP.USER_ROLE.DELETE_USER_ROLE,
        Permission.USER_SETUP.USER_ROLE.ACTIVATE_USER_ROLE,
      ],
    })
  ) as boolean[];
  const isLoading = useAxiosLoader();
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [menuPosition, setMenuPosition] = useState({ left: 0, top: 0 });

  const [addUserRoleModalOpen, setAddUserRoleModalOpen] = useState(false);
  const handleAddUserRoleModal = () => setAddUserRoleModalOpen(true);

  const [userPermissionModalOpen, setUserPermissionModalOpen] = useState(false);
  const [permissionModalMode, setPermissionModalMode] =
    useState<PermissionModalMode>("ADD");
  const [copyUserRoleModalOpen, setCopyUserRoleModalOpen] = useState(false);
  const [editUserRoleModalOpen, setEditUserRoleModalOpen] = useState(false);
  const [rolesData, setRolesData] = useState<RoleDataDTO[]>([]);
  const [roleId, setRoleId] = useState<number>(0);
  const [roleTitle, setRoleTitle] = useState<string>("");
  const [roleCode, setRoleCode] = useState<string>("");
  const [isRoleUpdated, setIsRoleUpdated] = useState<boolean>(false);

  const [order, setOrder] = useState<SortOrder>("desc");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [totalRolesCount, setTotalRolesCount] = useState<number>(0);
  const [deleteRole, setDeleteRole] = useState(false);
  const [selectedRole, setSelectedRole] = useState<RoleDataDTO | null>(null);
  const [selectedDeletedRole, setSelectedDeletedRole] =
    useState<RoleDataDTO | null>(null);
  const { showSnackBar } = useSnackBar();
  const [filters, setFilter] = useState("");
  const [showDeleted, setShowDeleted] = useState<boolean>(false);
  const [deletedRoles, setDeletedRoles] = useState<boolean>(false);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(UserSetupTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const handlePermissionModalOpen = (mode: PermissionModalMode) => {
    setPermissionModalMode(mode);
    setUserPermissionModalOpen(true);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  // GetAllRoles
  const getAllRolesData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetAllRolesGrid(params, showDeleted, filters || "")
      .then((response) => {
        const rolesGridData: RolesGridResponseDTO = response?.data?.Result;
        setTotalRolesCount(rolesGridData?.RowCount);
        setRolesData(rolesGridData?.Results);
        setIsRoleUpdated(false);
        setDeletedRoles(showDeleted);
        setReloadButtonDisabled(false);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        setDeletedRoles(showDeleted);
      });
  };

  useEffect(() => {
    getAllRolesData();
  }, [page, rowsPerPage, orderBy, order, filters, showDeleted]);

  useEffect(() => {
    if (filters) {
      methods.reset();
    }
  }, [showDeleted]);

  useEffect(() => {
    if (isRoleUpdated) {
      getAllRolesData();
    }
  }, [isRoleUpdated]);

  //SetupUpdateRole
  const handleUpdateRole = () => {
    handleAddUserRoleModal(), setEditUserRoleModalOpen(true);
    setCopyUserRoleModalOpen(false);
  };

  const handleEditMenuOpen = (
    event: React.SyntheticEvent,
    roleId: number,
    roleTitle: string,
    roleCode: string
  ) => {
    const { left, top, height } = event.currentTarget.getBoundingClientRect();
    setMenuPosition({ left, top: top + height });
    setIsDropdownOpen(!isDropdownOpen); // Toggle the menu state
    //setPermissionModalMode(true);
    setRoleId(roleId);
    setRoleTitle(roleTitle);
    setRoleCode(roleCode);
  };

  const handleEditMenuClose = () => {
    setIsDropdownOpen(false);
  };

  const handleViewPermissionMemo = (roleId: number, roleTitle: string) => {
    handlePermissionModalOpen("VIEW");
    setRoleId(roleId);
    setRoleTitle(roleTitle);
  };

  const handleAddUserRoleModalOpen = () => {
    handleAddUserRoleModal(), setCopyUserRoleModalOpen(false);
    setEditUserRoleModalOpen(false);
  };

  const handleCopyUserRoleModalOpen = (
    event: React.SyntheticEvent,
    roleId: number,
    roleTitle: string,
    roleCode: string
  ) => {
    handleAddUserRoleModal(), setCopyUserRoleModalOpen(true);
    setEditUserRoleModalOpen(false);
    setRoleId(roleId);
    setRoleTitle(roleTitle);
    setRoleCode(roleCode);
  };

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleDelete = (role: RoleDataDTO) => {
    DeleteRole(role.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getAllRolesData();
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const activateDeletedRole = (role: RoleDataDTO) => {
    ActivateRole(role.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setShowDeleted(false);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const handleReload = () => {
    getAllRolesData();
  };

  return (
    <>
      <div
        className={style.allUserRolesTableWrapper}
        data-testid="user-roles-table"
      >
        <div className={style.headingWrapper}>
          <span className="iris_table_heading">
            {UserSetupConstants.ALL_USER_ROLES}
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
          </span>
          <Box className={style.headerRight}>
            {shouldActivateUserRole && (
              <FormControlLabel
                className={style.viewDeactivatedStoreCheckBoxLabel}
                control={
                  <Checkbox
                    checked={showDeleted}
                    className={style.viewDeactivatedStoreCheckBox}
                    data-testid="view-deactivated-users-checkbox"
                    onChange={() => setShowDeleted(!showDeleted)}
                  />
                }
                label={
                  <span className={style.viewDeactivatedStoreCheckBoxLabelText}>
                    View Deactivated
                  </span>
                }
              />
            )}
            {shouldCreateUserRole && (
              <Button
                className={style.addButton}
                onClick={handleAddUserRoleModalOpen}
                data-testid="add-user-role-modal-open-button"
              >
                {UserSetupConstants.ADD_USER_ROLE}
              </Button>
            )}
            <PrimaryModal
              modalOpen={addUserRoleModalOpen}
              setModalOpen={setAddUserRoleModalOpen}
              modalInner={
                <AddUserRoleModal
                  setModalOpen={setAddUserRoleModalOpen}
                  copyUserRoleModalOpen={copyUserRoleModalOpen}
                  handleEditMenuClose={handleEditMenuClose}
                  editUserRoleModalOpen={editUserRoleModalOpen}
                  allRolesData={rolesData}
                  roleId={roleId}
                  roleTitle={roleTitle}
                  roleCode={roleCode}
                  setRoleId={setRoleId}
                  setIsRoleUpdated={setIsRoleUpdated}
                  setRoleTitle={setRoleTitle}
                  setRoleCode={setRoleCode}
                  handleViewPermissionClick={() =>
                    handlePermissionModalOpen("ADD")
                  }
                />
              }
              cstmStyle={"addUserRoleModal"}
            />
          </Box>
        </div>
        <div className="iris_table">
          <TableContainer sx={{ overflow: "auto" }}>
            <Table sx={{ minWidth: 500 }}>
              <TableHead>
                <TableRow>
                  {UserSetupTableHeader.map((header, index) => (
                    <TableCell key={header.id} className="tableHeadContent">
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
                              <span className="tableHeadText">
                                {header.id === "action" && deletedRoles
                                  ? "Reactivate"
                                  : header.name}
                              </span>
                            </TableSortLabel>
                          </div>
                        ) : (
                          <span className="tableHeadText">
                            {header.id === "action" && deletedRoles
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
                {rolesData.map((user, index) => (
                  <TableRow key={index}>
                    <TableCell className="tableRowContent">
                      {user.Name}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {user.Code}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {deletedRoles ? (
                        <Switch
                          className="switchMuiRootStyle"
                          classes={{
                            track: "trackColor",
                            thumb: "thumbColor",
                          }}
                          checked={selectedDeletedRole?.Id === user.Id}
                          onChange={(event) => setSelectedDeletedRole(user)}
                        />
                      ) : (
                        <>
                          <div className={style.iconsContainer}>
                            <Tooltip title="View" placement="top">
                              <Image
                                src={ViewIcon}
                                alt="view"
                                height={20}
                                width={21}
                                className={style.imageWrapper}
                                data-testid="view-icon-btn"
                                onClick={() =>
                                  handleViewPermissionMemo(user.Id, user.Name)
                                }
                              />
                            </Tooltip>
                            {(shouldActivateUserRole ||
                              shouldEditUserPermission) && (
                              <Tooltip title="Edit" placement="top">
                                <Image
                                  src={EditIcon}
                                  alt="edit"
                                  height={20}
                                  width={21}
                                  className={style.imageWrapper}
                                  onClick={(event) =>
                                    handleEditMenuOpen(
                                      event,
                                      user.Id,
                                      user.Name,
                                      user.Code
                                    )
                                  }
                                  data-testid="edit-icon-btn"
                                />
                              </Tooltip>
                            )}
                            {shouldCopyUserPermission && (
                              <Tooltip title="Copy" placement="top">
                                <Image
                                  src={CopyIcon}
                                  alt="copy"
                                  height={20}
                                  width={16}
                                  className={style.imageWrapper}
                                  onClick={(event) =>
                                    handleCopyUserRoleModalOpen(
                                      event,
                                      user.Id,
                                      user.Name,
                                      user.Code
                                    )
                                  }
                                  data-testid="copy-icon-btn"
                                />
                              </Tooltip>
                            )}
                            {shouldDeleteUserPermission && (
                              <Tooltip
                                title={`${ACTION_TOOLTIP_LABEL.DEACTIVATE}`}
                                placement="top"
                              >
                                <Image
                                  src={DeleteIcon}
                                  alt="delete"
                                  height={20}
                                  width={16}
                                  className={style.imageWrapper}
                                  data-testid="delete-icon-btn"
                                  onClick={() => {
                                    setDeleteRole(true);
                                    setSelectedRole(user);
                                  }}
                                />
                              </Tooltip>
                            )}
                          </div>
                          {isDropdownOpen && (
                            <Menu
                              anchorReference="anchorPosition"
                              anchorPosition={{
                                top: menuPosition.top,
                                left: menuPosition.left,
                              }}
                              open={isDropdownOpen}
                              onClose={handleEditMenuClose}
                              className={`${style.menuPaper} ${style.menu}`}
                            >
                              {shouldEditUserRole && (
                                <MenuItem
                                  onClick={() => {
                                    handleUpdateRole();
                                    handleEditMenuClose();
                                  }}
                                >
                                  {UserSetupConstants.EDIT_USER_ROLE}
                                </MenuItem>
                              )}
                              {shouldEditUserPermission && (
                                <MenuItem
                                  onClick={() => {
                                    handlePermissionModalOpen("EDIT");
                                    handleEditMenuClose();
                                  }}
                                  data-testid="permision-modal-open-button"
                                >
                                  {UserSetupConstants.EDIT_PERMISSION}
                                </MenuItem>
                              )}
                            </Menu>
                          )}
                        </>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
                {rolesData.length === 0 && isLoading && (
                  <LoadingScreen screenType={LOADING} />
                )}
                {!isLoading && rolesData.length === 0 ? (
                  <LoadingScreen screenType={NO_RECORD_FOUND} />
                ) : null}
              </TableBody>
            </Table>
          </TableContainer>
          {userPermissionModalOpen && (
            <PrimaryModal
              modalOpen={userPermissionModalOpen}
              setModalOpen={setUserPermissionModalOpen}
              modalInner={
                <UserPermissionModal
                  setModalOpen={setUserPermissionModalOpen}
                  allRolesData={rolesData}
                  roleId={roleId}
                  roleTitle={roleTitle}
                  permissionModalMode={permissionModalMode}
                />
              }
              cstmStyle={"permissionModalTable"}
            />
          )}
          <CustomTablePagination
            dataCount={totalRolesCount}
            page={page}
            setPage={setPage}
            setRowsPerPage={rowsPerPageChange}
            rowsPerPage={rowsPerPage}
          />
        </div>
      </div>
      {deleteRole && (
        <ConfirmationModal
          content={UserSetupConstants.DELETE_ROLE}
          open={deleteRole}
          handleClose={() => {
            setDeleteRole(false);
            setSelectedRole(null);
          }}
          performAction={() => {
            handleDelete(selectedRole!);
            setDeleteRole(false);
            setSelectedRole(null);
          }}
          Id={selectedRole!.Id && (selectedRole!.Id as number)}
          btnOneText="CANCEL"
          btnTwoText="DELETE"
        />
      )}
      {selectedDeletedRole && (
        <ConfirmationModal
          content={UserSetupConstants.ARCHIVE_ROLE}
          open={selectedDeletedRole ? true : false}
          handleClose={() => {
            setSelectedDeletedRole(null);
          }}
          performAction={() => {
            activateDeletedRole(selectedDeletedRole!);
            setSelectedDeletedRole(null);
          }}
          Id={selectedDeletedRole!.Id && (selectedDeletedRole!.Id as number)}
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
    </>
  );
};

export default AllUserRolesTable;
