export type Order = 'asc' | 'desc' | null;

export type TableHeaderOptions = {
  id: string;
  name: string;
  isSort?: boolean;
  isFilter?: boolean;
  type?: string | number | null;
};

export type TableBodyOptions = {
  id: number;
  userRole: string;
  code: number;
};

export type AddUserRoleFormDTO = {
  code: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  name: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  MaxAllowedDaySforRefund: {
    value: string;
    error: boolean;
    errorMessage: string;
  }
};

export type PermissionTableHeaderOptions = {
  id: string;
  name: string;
  isSort?: boolean;
  isFilter?: boolean;
  type?: string;
};

export type RoleDataDTO = {
  Id: number;
  Code: string;
  Description: string;
  Name: string;
  MaxAllowedDaySforRefund: string;
};

export type RolesGridResponseDTO = {
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  Results: RoleDataDTO[];
  RowCount: number;
};

export type MenuDataDTO = {
  Id: number;
  Name: string;
  ParentMenuId?: null;
  Description: string;
  HasFullAccess: boolean;
  HasPartialAccess: boolean;
  HasNestedChild: boolean;
  HasPermission?: boolean;
  children?: SubmenuDataDTO[] | SubmenuActionsDataDTO[];
  isDarty?: boolean;
};

export type SubmenuDataDTO = {
  Id: number;
  Name: string;
  ParentMenuId?: number;
  Description: string;
  HasFullAccess: boolean;
  HasPartialAccess: boolean;
  HasNestedChild: boolean;
  HasPermission?: boolean;
  children?: SubmenuDataDTO[] | SubmenuActionsDataDTO[];
  isDarty?: boolean;
};

export type DependentActionDTO = {
  Id: number;
  Code: string;
  Description: string;
  Route: string;
};

export type SubmenuActionsDataDTO = {
  Id: number;
  Code: string;
  Route: string;
  SubMenuId?: number;
  Description: string;
  HasPermission?: boolean;
  DependentActions: DependentActionDTO[];
  isDarty?: boolean;
  dependencyActionDescription?: string[];
  dependencyActionID?: number[];
};

export type ChildDataDTO = {
  Id: number;
  Name: string;
  ParentMenuId: number;
  Description: string;
  HasFullAccess: boolean;
  HasPartialAccess: boolean;
  HasNestedChild: boolean;
};

export type ChildTablePropsDTO = {
  // data: ChildDataDTO[]; // Array of data objects for child table
  data: SubmenuDataDTO[]; // Array of data objects for child table
  expandedSubRows: number[]; // Array of currently expanded subrow IDs
  handleSubRowClick: (subRowId: number) => void; // Function to handle subrow click
  handleCheckboxChange: (index: number, depth: number) => void; // Function to handle checkbox change
  checkboxRefs: React.RefObject<HTMLInputElement[]>; // Ref for checkbox references
  permissionModalMode: boolean; // Mode of the table (view/edit mode)
  setPermissionModalMode: React.Dispatch<React.SetStateAction<boolean>>; // Mode of the table (view/edit mode)
  fullAccess: boolean; // Full access permission
  partialAccess: boolean; // Partial access permission
  roleId: number; // Role ID
  menuId: number; // Row ID of the parent table
  subMenuCheckedRows: number[]; // Array of checked submenus
  setSubMenuCheckedRows: React.Dispatch<React.SetStateAction<number[]>>; // Function to set checked submenus
  updatedSubmenuList: PermissionMenu[]; // Array of updated submenus
  setUpdatedSubMenuLists: React.Dispatch<
    React.SetStateAction<PermissionMenu[]>
  >; // Function to set updated submenus
  setUpdatedActionLists: React.Dispatch<
    React.SetStateAction<PermissionActions[]>
  >; // Function to set updated actions
  depth: number; // Depth level of the child table
};

export type ActionTablePropsDTO = {
  data: SubmenuActionsDataDTO[]; // Array of data objects for child table
  permissionModalMode: boolean; // Mode of the table (view/edit mode)
  submenuId: number; // Submenu ID
  actionCheckedRows: number[]; // Array of checked actions
  setActionCheckedRows: React.Dispatch<React.SetStateAction<number[]>>; // Function to set checked actions
  setUpdatedActionLists: React.Dispatch<
    React.SetStateAction<PermissionActions[]>
  >; // Function to set updated actions
};

export type EditDeviceFormDTO = TerminalDataDTO[];

export type TerminalDataDTO = {
  terminalId: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
};

export type SelectOptions = {
  value: string | number;
  label: string;
};

export type PermissionMenu = {
  menuId: number;
  HasPermission: boolean | undefined;
};

export type AddPermissionMenuToRoleTypeDTO = {
  menuList: PermissionMenu[];
  roleId: number;
};

export type PermissionActions = {
  actionId: number;
  HasPermission: boolean;
};

export type AddPermissionActionsToRoleTypeDTO = {
  actionsList: PermissionActions[];
  roleId: number;
};

export type SortOrder = 'asc' | 'desc';
