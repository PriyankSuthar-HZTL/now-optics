import axios from "axios";
import { SetupUrlConstants } from "@/constants/setup.url.constants";
import { AddActionToRole, AddMenuToRole, GetAllActionsByRoleAndSubMenu, GetAllMenusByRole, GetAllRoles, GetAllRolesGrid, GetSubMenusByMenuAndRole, SetupAddRole, SetupUpdateRole } from "../setup.service";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { rollsTableQueryParamsMock } from "@/mocks/roles.mock";


jest.mock("axios");

describe("Setup Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  describe("GetAllRoles", () => {
    test("should make a GET request to get menus by role", async () => {
      const expectedUrl = SetupUrlConstants.SETUP_GET_ALL_ROLES;

      await GetAllRoles();

      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
    });
  });

  describe("GetAllRolesGrid", () => {
    test("should make a GET request to get roles with pagination and sorting params", async () => {
      const expectedUrl = SetupUrlConstants.SETUP_GET_ALL_ROLES_WITH_GRID;
      const params = rollsTableQueryParamsMock;

      await GetAllRolesGrid(params);

      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenCalledWith(expectedUrl, {params,...HeaderConfig()});
    });
  });

  describe("GetAllMenusByRole", () => {
    test("should make a GET request to get menus by role", async () => {
      const roleId = 1;
      const expectedUrl = SetupUrlConstants.SETUP_ALL_MENUS_BY_ROLE.replace(
        "{1}",
        roleId.toString()
      );

      await GetAllMenusByRole(roleId);

      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
    });
  });

  describe("GetSubMenusByMenuAndRole", () => {
    test("should make a GET request to get submenus by menu and role", async () => {
      const roleId = 1;
      const menuId = 1;
      const expectedUrl = SetupUrlConstants.SETUP_SUBMENUS_BY_MENU_AND_ROLE.replace(
        "{0}",
        menuId.toString()
      ).replace(
        "{1}",
        roleId.toString()
      );

      await GetSubMenusByMenuAndRole(menuId, roleId);

      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
    });
  });

  describe("AddMenuToRole", () => {
    test("should make a PUT request to update menu to role", async () => {
      const updateMenuToRole = {};
      const expectedUrl = SetupUrlConstants.SETUP_ADD_MENU_TO_ROLE;

      await AddMenuToRole(updateMenuToRole);

      expect(axios.put).toHaveBeenCalledTimes(1);
      expect(axios.put).toHaveBeenCalledWith(expectedUrl, updateMenuToRole, HeaderConfig());
    });
  });

  describe("SetupUpdateRole", () => {
    test("should make a PUT request to update role", async () => {
      const updateRole = {};
      const expectedUrl = SetupUrlConstants.SETUP_UPDATE_ROLE;

      await SetupUpdateRole(updateRole);

      expect(axios.put).toHaveBeenCalledTimes(1);
      expect(axios.put).toHaveBeenCalledWith(expectedUrl, updateRole, HeaderConfig());
    });
  });

  describe("SetupAddRole", () => {
    test("should make a POST request to add role", async () => {
      const addRole = {};
      const expectedUrl = SetupUrlConstants.SETUP_ADD_ROLE;;

      await SetupAddRole(addRole);

      expect(axios.post).toHaveBeenCalledTimes(1);
      expect(axios.post).toHaveBeenCalledWith(expectedUrl, addRole, HeaderConfig());
    });
  });

  describe("SetupUpdateRole", () => {
    test("should make a PUT request to update role", async () => {
      const updateRole = {};
      const expectedUrl = SetupUrlConstants.SETUP_UPDATE_ROLE;

      await SetupUpdateRole(updateRole);

      expect(axios.put).toHaveBeenCalledTimes(1);
      expect(axios.put).toHaveBeenCalledWith(expectedUrl, updateRole,HeaderConfig());
    });
  });

  describe("GetAllActionsByRoleAndSubMenu", () => {
    test("should make a GET request to get all actions by role and submenu", async () => {
      const roleId = 1;
      const subMenuId = 1;
      const expectedUrl = SetupUrlConstants.SETUP_GET_ALL_ACTIONS_BY_ROLE_AND_SUBMENU.replace(
        "{0}",
        subMenuId.toString()
      ).replace(
        "{1}",
        roleId.toString()
      );

      await GetAllActionsByRoleAndSubMenu(subMenuId, roleId);

      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
    });
  });

  describe("AddActionToRole", () => {
    test("should make a PUT request to update Actons to role", async () => {
      const updateActionToRole = {};
      const expectedUrl = SetupUrlConstants.SETUP_ADD_ACTION_TO_ROLE;

      await AddActionToRole(updateActionToRole);

      expect(axios.put).toHaveBeenCalledTimes(1);
      expect(axios.put).toHaveBeenCalledWith(expectedUrl, updateActionToRole,HeaderConfig());
    });
  });

});