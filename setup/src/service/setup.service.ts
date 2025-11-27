import axios from "axios";
import { SetupUrlConstants } from "@/constants/setup.url.constants";
import { HeaderConfig } from "../../../host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import { PermissionAction, PermissionMenu } from "@/types/Permission.types";

//Roles
export const GetAllRoles = async () => axios.get(SetupUrlConstants.SETUP_GET_ALL_ROLES, HeaderConfig());

export const GetAllRolesGrid = async (params: TableQueryParamsDTO, showDeleted: boolean ,filters: string) => axios.get(SetupUrlConstants.SETUP_GET_ALL_ROLES_WITH_GRID, {
  params: { ...params, showDeleted, filters },
  ...HeaderConfig(),
  
});

export const DeleteRole = async (ID: number) => axios.delete(SetupUrlConstants.DELETE_ROLE + ID, HeaderConfig());

export const ActivateRole = async (ID: number) => axios.put(SetupUrlConstants.SETUP_ACTIVATE_ROLE + ID, {} ,HeaderConfig());

export const SetupUpdateRole = async (updateRole: {}) => 
axios.put(SetupUrlConstants.SETUP_UPDATE_ROLE, updateRole, HeaderConfig());

export const SetupAddRole = async (addRole: {}) => 
axios.post(SetupUrlConstants.SETUP_ADD_ROLE, addRole, HeaderConfig());

//Menus
export const GetAllMenusByRole = async (roleId: number) => axios.get(SetupUrlConstants.SETUP_ALL_MENUS_BY_ROLE.replace("{1}", `${roleId}`), HeaderConfig());

export const AddMenuToRole = async (updateMenuToRole: {}) => 
axios.put(SetupUrlConstants.SETUP_ADD_MENU_TO_ROLE, updateMenuToRole, HeaderConfig());

//Submenus
export const GetSubMenusByMenuAndRole = async (
  menuId: number,
  roleId: number
) => axios.get(SetupUrlConstants.SETUP_SUBMENUS_BY_MENU_AND_ROLE.replace(
  "{0}",
  `${menuId}`
).replace("{1}", `${roleId}`), HeaderConfig());

//Actions
export const GetAllActionsByRoleAndSubMenu = async ( subMenuId: number, roleId: number ) => axios.get(SetupUrlConstants.SETUP_GET_ALL_ACTIONS_BY_ROLE_AND_SUBMENU.replace(
  "{0}",
  `${subMenuId}`
).replace("{1}", `${roleId}`), HeaderConfig());

export const AddActionToRole = async (updateActionToRole: {}) =>
axios.put(SetupUrlConstants.SETUP_ADD_ACTION_TO_ROLE, updateActionToRole, HeaderConfig());

export const UpdatePermission =  async (roleId: number, permissionsList: (PermissionMenu | PermissionAction)[]) => 
axios.put(SetupUrlConstants.SETUP_PERMISSION_URL, {roleId, permissionsList}, HeaderConfig())