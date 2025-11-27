import React, { useEffect, useState } from "react";
import style from "./PermissionTable.module.scss";
import {
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import {
  AddBoxOutlined as AddBoxOutlinedIcon,
  IndeterminateCheckBoxOutlined as IndeterminateCheckBoxOutlinedIcon,
} from "@mui/icons-material";
import Circle from "../../../../../assets/Images/icons/full-circle-mask.svg";
import SemiCircle from "../../../../../assets/Images/icons/icon-partial-access.svg";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import PermissionChildTable from "./PermissionChildTable/PermissionChildTable";
import {
  GetAllActionsByRoleAndSubMenu,
  GetAllMenusByRole,
  GetSubMenusByMenuAndRole,
  UpdatePermission,
} from "../../../service/setup.service";
import {
  MenuDataDTO,
  SubmenuActionsDataDTO,
  SubmenuDataDTO,
} from "@/types/BaseInput.types";
import { UserPermissionTableHeader } from "@/constants/userRole.contants";
import Image from "next/image";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import {
  PermissionAction,
  PermissionMenu,
  PermissionModalMode,
  PermissionTableDTO,
} from "@/types/Permission.types";
import PermissionActionTable from "./PermissionChildTable/PermissionActionTable/PermissionActionsTable";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

let UpdatedPermissionsData: (PermissionMenu | PermissionAction)[] = [];

const PermissionTable: React.FC<PermissionTableDTO> = ({
  handleClose,
  permissionModalMode,
  roleId,
  permissionDisabled,
  handleEdit,
}) => {
  const { showSnackBar } = useSnackBar();
  const [expandedMenuId, setExpandedMenuId] = useState<number | null>();
  const [menuData, setMenuData] = useState<MenuDataDTO[]>([]);
  // Get All Menus By roleId
  const getAllMenusByRoleData = (roleId: number) => {
    GetAllMenusByRole(roleId)
      .then((response) => {
        const data: MenuDataDTO[] = response?.data?.Result;
        setMenuData(data);
      })
      .catch((err) => {
        const message =
          err && err.message
            ? err.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  useEffect(() => {
    getAllMenusByRoleData(roleId);
  }, [roleId]);

  // Get Sub Menus By MenuId and RoleId
  const getSubMenusByMenuAndRole = (menuId: number, roleId: number) => {
    const hasChildren = menuData.find((menu) => menu.Id === menuId)?.children
      ?.length;
    if (!hasChildren) {
      GetSubMenusByMenuAndRole(menuId, roleId)
        .then((response) => {
          const data: SubmenuDataDTO[] = response?.data?.Result;
          setMenuData(
            menuData.map((menu) => {
              if (menu.Id === menuId) {
                menu.children = data.map((sm) => {
                  sm.HasFullAccess = menu.HasFullAccess || sm.HasFullAccess;
                  sm.HasPermission = menu.HasFullAccess || sm.HasPermission;
                  sm.isDarty = menu.isDarty;
                  return sm;
                });
              }
              return menu;
            })
          );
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

  //GetAllActionsByRoleAndSubMenu
  const getAllActionsByRoleAndSubMenu = (roleId: number, menuId: number) => {
    const hasChildren = menuData.find((menu) => menu.Id === menuId)?.children
      ?.length;
    if (!hasChildren) {
      GetAllActionsByRoleAndSubMenu(menuId, roleId)
        .then((response) => {
          const data: SubmenuActionsDataDTO[] = response?.data?.Result;
          setMenuData(
            menuData.map((menu) => {
              if (menu.Id === menuId) {
                menu.children = data.map((menuAction) => {
                  menuAction.isDarty = menu.isDarty;
                  menuAction.HasPermission =
                    menu.HasFullAccess ||
                    (menu.HasPartialAccess
                      ? menuAction.HasPermission
                      : menu.HasFullAccess);
                  return menuAction;
                }) as SubmenuActionsDataDTO[] | SubmenuDataDTO[];
              }
              return menu;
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

  const expandedRoleHandler = (menuId: number | null) => {
    setExpandedMenuId(menuId);
  };

  useEffect(() => {
    if (expandedMenuId) {
      const sm = menuData.find((menu) => menu.Id === expandedMenuId);
      if (sm && sm?.HasNestedChild) {
        getSubMenusByMenuAndRole(expandedMenuId, roleId);
      } else {
        getAllActionsByRoleAndSubMenu(roleId, expandedMenuId);
      }
    }
  }, [expandedMenuId]);

  // Update Menu
  const updatePermissionHandler = (
    checked: boolean,
    menuId: number,
    ID: number
  ) => {
    const newMenuData = menuData.map((menu) => {
      if (menu.Id === menuId) {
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
      }
      return menu;
    });
    setMenuData(newMenuData);
  };

  //Updante the children upto n label
  const updateNLableChildren = (children: any[], isChecked: boolean) => {
    return children.map((sm) => {
      sm.HasPermission = isChecked;
      sm.isDarty = true;
      sm.HasFullAccess = isChecked;
      if (sm.children) {
        sm.children = updateNLableChildren(sm.children, isChecked);
      }
      return sm;
    });
  };

  const handleCheckboxClick = (event: React.SyntheticEvent, Id: number) => {
    const isChecked = (event.target as HTMLInputElement).checked;
    const newSubMenuData = menuData.map((menu) => {
      if (menu.Id === Id) {
        menu.HasFullAccess = isChecked;
        if (menu.children) {
          menu.children = updateNLableChildren(menu.children, isChecked);
        }
        menu.HasPartialAccess = menu.children?.some(
          (sm) => sm.HasPermission
        ) as any;
        menu.HasPermission = menu.HasFullAccess || menu.HasPermission;
        menu.isDarty = true;
      }
      return menu;
    });
    setMenuData(newSubMenuData);
  };

  // Prepare final permission updated result
  const validateMenuUpdateData = (menu: MenuDataDTO[] | SubmenuDataDTO[]) => {
    menu.forEach((menu) => {
      if (menu.HasFullAccess) {
        if (menu.isDarty)
          UpdatedPermissionsData.push({ menuId: menu.Id, HasPermission: true });
      } else if (
        !menu.HasFullAccess &&
        menu.HasPartialAccess &&
        menu.children
      ) {
        if (menu.HasNestedChild && menu.children) {
          validateMenuUpdateData(menu.children as SubmenuDataDTO[]);
        } else {
          const actions = (menu.children as SubmenuActionsDataDTO[])
            ?.filter((action) => action.isDarty)
            .map((action) => {
              return {
                actionId: action.Id,
                HasPermission: action.HasPermission,
              };
            }) as PermissionAction[];
          UpdatedPermissionsData = [...UpdatedPermissionsData, ...actions];
        }
      } else if (!menu.HasFullAccess && !menu.HasPartialAccess) {
        if (menu.isDarty)
          UpdatedPermissionsData.push({
            menuId: menu.Id,
            HasPermission: false,
          });
      }
    });
  };

  //Save Permission data
  const handleUpdateMenuToRole = () => {
    UpdatedPermissionsData.length = 0;
    validateMenuUpdateData(menuData);
    UpdatePermission(roleId, UpdatedPermissionsData)
      .then((response) => {
        showSnackBar(
          response?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        const message =
          err && err.message
            ? err.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
    handleClose();
  };

  const updateActionPermissionHandler = (
    checked: boolean,
    actionId: number,
    ID: number
  ) => {
    const newMenuData = menuData.map((menu) => {
      if (menu.Id === ID) {
        menu.children = menu.children?.map((menuAction) => {
          if (menuAction.Id === actionId) {
            menuAction.HasPermission = checked;
            menuAction.isDarty = true;
          }

          return menuAction;
        }) as SubmenuActionsDataDTO[] | SubmenuActionsDataDTO[];
        menu.HasFullAccess = menu.children?.every(
          (menuAction) => menuAction.HasPermission === true
        );
        menu.HasPartialAccess = menu.children?.some(
          (menuAction) => menuAction.HasPermission
        );
        menu.HasPermission = menu.HasFullAccess || menu.HasPartialAccess;
        menu.isDarty = true;
      }
      return menu;
    });

    setMenuData(newMenuData);
  };

  return (
    <div className={style.permissionTableWrapper}>
      <div className={style.tableWrapper}>
        <div className="iris_table">
          <TableContainer sx={{ overflow: "auto" }}>
            <Table>
              <TableHead>
                <TableRow>
                  {UserPermissionTableHeader.map((header, index) => (
                    <TableCell key={index} className="tableHeadContent">
                      <div className="textIconWrapper">
                        <span
                          className="tableHeadText"
                          data-testid={`menu-table-${header.id}`}
                        >
                          {header.name}
                        </span>
                      </div>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {menuData &&
                  menuData.map((row, index) => (
                    <React.Fragment key={index}>
                      <TableRow data-testid="permission-row">
                        <TableCell
                          className={`${
                            style.tableCellWrapper
                          } ${"tableRowContent"}`}
                        >
                          <IconButton data-testid="menu-icon-btn">
                            {expandedMenuId === row.Id ? (
                              <IndeterminateCheckBoxOutlinedIcon
                                data-testid="close-menu-btn"
                                onClick={() => {
                                  expandedRoleHandler(null);
                                }}
                              />
                            ) : (
                              <AddBoxOutlinedIcon
                                data-testid="expand-menu-btn"
                                onClick={() => {
                                  expandedRoleHandler(row.Id);
                                }}
                              />
                            )}
                          </IconButton>
                          <span className={style.permissionName}>
                            {row.Name}
                          </span>
                        </TableCell>
                        <TableCell
                          className={`${
                            style.tableCellWrapper
                          } ${"tableRowContent"}`}
                        >
                          <FormControlLabel
                            label="Check All"
                            control={
                              <Checkbox
                                name="menu-checkbox"
                                className={`${style.checkBox} ${
                                  permissionDisabled
                                    ? style.checkBoxDisabled
                                    : ""
                                }`}
                                data-testid="menu-checkbox"
                                disabled={permissionDisabled}
                                checked={row.HasFullAccess}
                                onClick={(event) =>
                                  handleCheckboxClick(event, row.Id)
                                }
                              />
                            }
                          />
                        </TableCell>
                        <TableCell
                          className={`${
                            style.tableCellWrapper
                          } ${"tableRowContent"}`}
                        >
                          {row.HasFullAccess ? (
                            <div className={style.iconsContainer}>
                              <IconButton>
                                <Image
                                  src={Circle}
                                  alt="Full Access"
                                  height={20}
                                  width={21}
                                  className={style.imageWrapper}
                                />
                              </IconButton>
                              &nbsp;
                              <span>Full Access</span>
                            </div>
                          ) : row.HasPartialAccess ? (
                            <div className={style.iconsContainer}>
                              <IconButton>
                                <Image
                                  src={SemiCircle}
                                  alt="Partial Access"
                                  height={20}
                                  width={21}
                                  className={style.imageWrapper}
                                />
                              </IconButton>
                              &nbsp;
                              <span>Partial Access</span>
                            </div>
                          ) : null}
                        </TableCell>
                      </TableRow>
                      {row.Id === expandedMenuId &&
                        (row.HasNestedChild ? (
                          row.children &&
                          row.children.length > 0 && (
                            <PermissionChildTable
                              permissionDisabled={permissionDisabled}
                              data-testid="permission-submenu"
                              data={row.children as any}
                              roleId={roleId}
                              menuId={row.Id}
                              updatePermission={updatePermissionHandler}
                            />
                          )
                        ) : (
                          <PermissionActionTable
                            permissionDisabled={permissionDisabled}
                            data={(row.children as any) || []}
                            submenuId={row.Id}
                            updatePermission={updateActionPermissionHandler}
                          />
                        ))}
                    </React.Fragment>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
      </div>
      <ModalAction
        mode={permissionModalMode}
        handleUpdateMenuToRole={handleUpdateMenuToRole}
        handleEdit={handleEdit}
      />
    </div>
  );
};

type ModalAction = {
  mode: PermissionModalMode;
  handleUpdateMenuToRole: () => void;
  handleEdit: () => void;
};

const ModalAction: React.FC<ModalAction> = ({
  mode,
  handleUpdateMenuToRole,
  handleEdit,
}) => {
  switch (mode) {
    case "EDIT":
      return (
        <Button
          data-testId="permission-setup-update-button"
          onClick={handleUpdateMenuToRole}
          className={`rightAlignedActionBtn ${style.updateBtn}`}
        >
          Update
        </Button>
      );
    case "ADD":
      return (
        <Button
          onClick={handleUpdateMenuToRole}
          className={`rightAlignedActionBtn ${style.updateBtn}`}
        >
          Add
        </Button>
      );
    case "VIEW":
      return (
        <Button
          onClick={handleEdit}
          className={`rightAlignedActionBtn ${style.updateBtn}`}
        >
          Edit
        </Button>
      );
  }
};

export default PermissionTable;
