import { PermissionTableHeaderOptions, TableHeaderOptions } from "@/types/BaseInput.types";

export const UserSetupTableHeader: TableHeaderOptions[] = [
  { id: "name", name: "Name", isSort: true , isFilter: true},
  { id: "code", name: "Code", isSort: true, isFilter: true },
  { id: "action", name: "Action", isSort: false },
];

export const UserSetupConstants = {
  USER_SETUP_AND_PERMISSION: "User and Permission",
  ALL_USER_ROLES: "All User Roles",
  ADD_USER_ROLE: "ADD NEW",
  EDIT_USER_ROLE: "Edit User Role",
  EDIT_PERMISSION: "Edit Permission",
  EDIT_USER_PERMISSION: "Edit User Permission",
  ADD_USER_PERMISSION: "Add User Permission",
  VIEW_USER_PERMISSION: "View User Permission",
  PERMISION_SETUP_FOR_STORE_MANAGER: "Permission Setup for Store Manager",
  DELETE_ROLE: 'Are you sure you want to delete this role?',
  ARCHIVE_ROLE: 'Are you sure you want to activate this role?',
  ARCHIVE_USER_SETUP: 'Are you sure you want to activate this user?',
  UNLINK_PATIENT_SETUP: 'Do you want to unlink this patient with employee?',
}

export const AddUserRoleConstants = {
  ERROR: {
    CODE: "Please enter user code",
    NAME: "Please enter user role name",
    INVALID_CODE: "Please enter valid code",
    MAX_ALLOWED_DAYS_FOR_REFAUND: "Please enter Max allow days for refaund less than 1095"
  },
  PLACEHOLDER: {
    CODE: "Enter user code",
    NAME: "Enter user role name",
    MAX_ALLOWED_DAYS_FOR_REFAUND: "Enter user max allowed days for refaund"
  },
};

export const UserPermissionTableHeader: PermissionTableHeaderOptions[] = [
  { id: "permissions", name: "Permissions", isSort: false },
  { id: "setPermission", name: "Set Permission", isSort: false },
  { id: "permissionLevel", name: "Permission Level", isSort: false },
];


