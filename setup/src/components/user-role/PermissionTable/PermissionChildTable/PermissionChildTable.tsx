import React, { useEffect, useState } from "react";
import style from "../PermissionTable.module.scss";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
  IconButton,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import {
  AddBoxOutlined as AddBoxOutlinedIcon,
  IndeterminateCheckBoxOutlined as IndeterminateCheckBoxOutlinedIcon,
} from "@mui/icons-material";
import { SubmenuActionsDataDTO, SubmenuDataDTO } from "@/types/BaseInput.types";
import { PermissionChildTableDTO } from "@/types/Permission.types";
import {
  GetAllActionsByRoleAndSubMenu,
  GetSubMenusByMenuAndRole,
} from "../../../../service/setup.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "../../../../../../host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "../../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import PermissionActionTable from "./PermissionActionTable/PermissionActionsTable";

const PermissionChildTable: React.FC<PermissionChildTableDTO> = ({
  data,
  roleId,
  menuId,
  updatePermission,
  permissionDisabled,
}) => {
  const { showSnackBar } = useSnackBar();
  const [subMenu, setSubMenu] = useState(data);
  const [expandedSubMenuId, setExpandedSubMenuId] = useState<number | null>();

  const toggleSubMenuHandler = (subMenuId: number | null) => {
    setExpandedSubMenuId(subMenuId);
  };

  //GetAllActionsByRoleAndSubMenu
  const getAllActionsByRoleAndSubMenu = (roleId: number, subMenuId: number) => {
    const hasChildren = subMenu.find((sm) => sm.Id === subMenuId)?.children
      ?.length;
    if (!hasChildren) {
      GetAllActionsByRoleAndSubMenu(subMenuId, roleId)
        .then((response) => {
          const data: SubmenuActionsDataDTO[] | SubmenuDataDTO[] =
            response?.data?.Result;
          setSubMenu(
            subMenu.map((sm) => {
              if (sm.Id === subMenuId) {
                sm.children = data.map((smAction) => {
                  if (sm.HasNestedChild) {
                    (smAction as SubmenuDataDTO).HasFullAccess =
                      sm.HasFullAccess;
                    sm.HasPermission = sm.HasFullAccess || sm.HasPartialAccess;
                    smAction.isDarty = sm.isDarty;
                  } else {
                    smAction.isDarty = sm.isDarty;
                    smAction.HasPermission =
                      sm.HasFullAccess ||
                      (sm.HasPartialAccess
                        ? smAction.HasPermission
                        : sm.HasFullAccess);
                  }
                  return smAction;
                }) as SubmenuActionsDataDTO[] | SubmenuDataDTO[];
              }
              return sm;
            })
          );
        })
        .catch((err) => {
          const message =
            err && err.message
              ? err.response.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        });
    }
  };

  // Get Sub Menus By MenuId and RoleId
  const getSubMenusByMenuAndRole = (menuId: number, roleId: number) => {
    const hasChildren = data.find((menu) => menu.Id === menuId)?.children
      ?.length;
    if (!hasChildren) {
      GetSubMenusByMenuAndRole(menuId, roleId)
        .then((response) => {
          const data: SubmenuDataDTO[] = response?.data?.Result;
          const test = subMenu.map((menu) => {
            if (menu.Id === menuId) {
              menu.children = data.map((sm) => {
                sm.HasFullAccess = menu.HasFullAccess || sm.HasFullAccess;
                sm.HasPermission = menu.HasFullAccess || sm.HasPermission;
                sm.isDarty = menu.isDarty;
                return sm;
              });
            }
            return menu;
          });
          setSubMenu([...test]);
        })
        .catch((err) => {
          const message =
            err && err.message
              ? err.message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        });
    }
  };

  useEffect(() => {
    if (expandedSubMenuId) {
      const sm = data.find((sm) => sm.Id === expandedSubMenuId);
      if (sm && sm?.HasNestedChild) {
        getSubMenusByMenuAndRole(expandedSubMenuId, roleId);
      } else {
        getAllActionsByRoleAndSubMenu(roleId, expandedSubMenuId);
      }
    }
  }, [expandedSubMenuId]);

  const updateActionPermissionHandler = (
    checked: boolean,
    actionId: number,
    ID: number
  ) => {
    const newSubMenuData = subMenu.map((sm) => {
      if (sm.Id === ID) {
        sm.children = sm.children?.map((smAction) => {
          if (smAction.Id === actionId) {
            smAction.HasPermission = checked;
            smAction.isDarty = true;
          }

          return smAction;
        }) as SubmenuActionsDataDTO[] | SubmenuActionsDataDTO[];
        sm.HasFullAccess = sm.children?.every(
          (smAction) => smAction.HasPermission === true
        );
        sm.HasPartialAccess = sm.children?.some(
          (smAction) => smAction.HasPermission
        );
        sm.HasPermission = sm.HasFullAccess || sm.HasPartialAccess;
        sm.isDarty = true;
        updatePermission(sm.HasPermission || false, menuId, ID);
      }
      return sm;
    });

    setSubMenu(newSubMenuData);
  };

  const updateSubMenuPermissionHandler = (
    checked: boolean,
    subMenuId: number,
    ID: number
  ) => {
    const newMenuData = subMenu.map((menu) => {
      if (menu.Id === subMenuId) {
        menu.children = menu.children?.map((sm) => {
          if (sm.Id === ID) {
            sm.HasPermission = checked;
            sm.isDarty = true;
          }

          return sm;
        }) as SubmenuDataDTO[];

        menu.HasFullAccess = menu.children?.every(
          (sm) => sm.HasFullAccess === true
        ) as boolean;
        menu.HasPartialAccess = menu.children?.some(
          (sm) => sm.HasPermission
        ) as boolean;
        menu.HasPermission = menu.HasFullAccess || menu.HasPartialAccess;
        menu.isDarty = true;
        updatePermission(menu.HasPermission, menuId, subMenuId);
      }
      return menu;
    });
    setSubMenu(newMenuData);
  };

  //Updante the children upto n label
  const updateNLableChildren = (children: any[], isChecked: boolean) => {
    return children.map((sm) => {
      sm.HasPermission = isChecked;
      sm.isDarty = true;
      sm.HasFullAccess = isChecked;
      if (sm.children) {
        sm.HasFullAccess = isChecked;
        sm.children = updateNLableChildren(sm.children, isChecked);
      }
      return sm;
    });
  };

  const handleCheckboxClick = (event: React.SyntheticEvent, Id: number) => {
    const isChecked = (event.target as HTMLInputElement).checked;
    const newSubMenuData = subMenu.map((sm) => {
      if (sm.Id === Id) {
        sm.HasFullAccess = isChecked;
        sm.children = updateNLableChildren(sm.children || [], isChecked);
        sm.HasPartialAccess = sm.children?.some(
          (smAction) => smAction.HasPermission === true
        ) as any;
        sm.HasPermission = sm.HasFullAccess || sm.HasPartialAccess;
        sm.isDarty = true;
      }
      return sm;
    });
    setSubMenu(newSubMenuData);
    updatePermission(isChecked, menuId, Id);
  };

  return (
    <TableRow>
      <TableCell colSpan={3}>
        <Table>
          <TableBody>
            {subMenu.map((item) => (
              <React.Fragment key={item.Id}>
                <TableRow data-testid="submenu-table-row">
                  <TableCell
                    className={`${
                      style.tableSubrowCellWrapper
                    } ${"tableRowContent"}`}
                  >
                    <IconButton data-testid="submenu-icon-btn">
                      {item.Id === expandedSubMenuId ? (
                        <IndeterminateCheckBoxOutlinedIcon
                          onClick={() => toggleSubMenuHandler(null)}
                        />
                      ) : (
                        <AddBoxOutlinedIcon
                          data-testid="expand-menu-btn"
                          onClick={() => toggleSubMenuHandler(item.Id)}
                        />
                      )}
                    </IconButton>
                    <span className={style.permissionName}>{item.Name}</span>
                  </TableCell>
                  <TableCell
                    className={`${
                      style.tableSubrowCellWrapper
                    } ${"tableRowContent"}`}
                  >
                    <FormControlLabel
                      label="Check All"
                      control={
                        <Checkbox
                          name="submenu-checkbox"
                          disabled={permissionDisabled}
                          className={`${style.checkBox} ${
                            permissionDisabled ? style.checkBoxDisabled : ""
                          }`}
                          data-testid="submenu-checkbox"
                          checked={item.HasFullAccess}
                          onChange={(event) =>
                            handleCheckboxClick(event, item.Id)
                          }
                        />
                      }
                    />
                  </TableCell>
                  <TableCell
                    className={`${
                      style.tableSubrowCellWrapper
                    } ${"tableRowContent"}`}
                  ></TableCell>
                </TableRow>
                {item.Id === expandedSubMenuId &&
                  (item.HasNestedChild ? (
                    item.children &&
                    item.children.length > 0 && (
                      <PermissionChildTable
                        permissionDisabled={permissionDisabled}
                        data={item.children as any}
                        roleId={roleId}
                        menuId={item.Id}
                        updatePermission={updateSubMenuPermissionHandler}
                      />
                    )
                  ) : (
                    <PermissionActionTable
                      permissionDisabled={permissionDisabled}
                      data={(item.children as any) || []}
                      submenuId={item.Id}
                      updatePermission={updateActionPermissionHandler}
                    />
                  ))}
              </React.Fragment>
            ))}
          </TableBody>
        </Table>
      </TableCell>
    </TableRow>
  );
};

export default PermissionChildTable;
