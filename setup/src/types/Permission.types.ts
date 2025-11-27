import React from "react";
import {
  RoleDataDTO,
  SubmenuActionsDataDTO,
  SubmenuDataDTO,
} from "./BaseInput.types";

export interface PermissionMenu {
  menuId: number;
  HasPermission: boolean;
}

export interface PermissionAction {
  actionId: number;
  HasPermission: boolean;
}

export interface PermissionTableDTO {
  handleClose: () => void;
  permissionModalMode: PermissionModalMode;
  allRolesData: RoleDataDTO[];
  roleId: number;
  permissionDisabled: boolean;
  handleEdit: () => void;
}

export interface PermissionChildTableDTO {
  data: SubmenuDataDTO[];
  roleId: number;
  menuId: number;
  permissionDisabled: boolean;
  updatePermission: (
    checked: boolean,
    menuId: number,
    submenuId: number
  ) => void;
}

export type PermissionModalMode = "EDIT" | "VIEW" | "ADD";

export interface PermissionActionTableDTO {
  permissionDisabled: boolean;
  data: SubmenuActionsDataDTO[];
  submenuId: number;
  updatePermission: (
    checked: boolean,
    actionId: number,
    subMenuId: number
  ) => void;
}

export interface UserPermissionModalProp {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  permissionModalMode: PermissionModalMode;
  allRolesData: RoleDataDTO[];
  roleId: number;
  roleTitle: string;
}

export interface AddUserRoleProp {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  copyUserRoleModalOpen: boolean;
  handleEditMenuClose: React.Dispatch<React.SetStateAction<boolean>>;
  editUserRoleModalOpen: boolean;
  allRolesData: RoleDataDTO[];
  roleId: number;
  roleTitle: string;
  roleCode: string;
  setRoleId: React.Dispatch<React.SetStateAction<number>>;
  setRoleTitle: React.Dispatch<React.SetStateAction<string>>;
  setRoleCode: React.Dispatch<React.SetStateAction<string>>;
  setIsRoleUpdated: React.Dispatch<React.SetStateAction<boolean>>;
  handleViewPermissionClick: (data: number, title: string) => void;
}

// Order Setup
export interface AddJobHubRuleProps {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsEditMode: React.Dispatch<React.SetStateAction<boolean>>;
  isEditMode: boolean;
  getJobHubRuleTableData: () => void;
  selectedJobHubRuleId: number;
}

export interface AddConditionJobHubRuleProps {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setConditionIsEditMode: React.Dispatch<React.SetStateAction<boolean>>;
  conditionIsEditMode: boolean;
  selectedConditionId: number;
  conditionsList: any;
  setConditionsList: React.Dispatch<React.SetStateAction<any>>;
  jobHubRuleId: number;
  isEditJobHubRuleMode: boolean;
  getJobHubRuleConditionTableData: () => void;
  selectedConditionIndex: number;
}

export interface AddLabTypesProps {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsEditMode: React.Dispatch<React.SetStateAction<boolean>>;
  isEditMode: boolean;
  selectedLabTypeData: any;
  getLabTypeTableData: () => void;
}

export interface AddTenderTypesProps {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsEditMode: React.Dispatch<React.SetStateAction<boolean>>;
  isEditMode: boolean;
  selectedTenderTypeData: any;
  getTenderTypeTableData: () => void;
}

export interface AddRefundPaymentTypesProps {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsEditMode: React.Dispatch<React.SetStateAction<boolean>>;
  isEditMode: boolean;
  selectedRefundPaymentTypeData: any;
  getRefundPaymentTypeTableData: () => void;
}

export interface AddCourierServiceProviderProps {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsEditMode: React.Dispatch<React.SetStateAction<boolean>>;
  isEditMode: boolean;
  selectedCourierServiceProviderData: any;
  getCourierServiceProviderTableData: () => void;
}

export interface AddRemakeReasonProps {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsEditMode: React.Dispatch<React.SetStateAction<boolean>>;
  isEditMode: boolean;
  getRemakeReasonTableData: () => void;
  selectedRemakeReasonId: number;
}

export interface AddLabCutOutFormulaProps {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsEditMode: React.Dispatch<React.SetStateAction<boolean>>;
  isEditMode: boolean;
  getLabCutOffTableData: () => void;
  selectedLabCutOutId: number;
}

export interface AddPaymentLimitProps {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsEditMode: React.Dispatch<React.SetStateAction<boolean>>;
  isEditMode: boolean;
  getPaymentLimitsTableData: () => void;
  selectedPaymentLimitId: number;
}

export interface AddOrderGroupStatusCodeProps {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsEditMode: React.Dispatch<React.SetStateAction<boolean>>;
  isEditMode: boolean;
  getAllOrderGroupStatusCodeDataTable: () => void;
  selectedOrderGroupStatusCodeData: any;
}

export interface AddRxRangeSetupProps {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsEditMode: React.Dispatch<React.SetStateAction<boolean>>;
  isEditMode: boolean;
  getRxRangeTableData: () => void;
  selectedRxId: any;
}

// Master Setup
export interface AddCompanyTypeProps {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  getCompanyTypeTableData: () => void;
  selectedCompanyTypeId: number;
}

export interface AddRefundReasonProps {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsEditMode: React.Dispatch<React.SetStateAction<boolean>>;
  isEditMode: boolean;
  getRefundReasonTableData: () => void;
  selectedRefundReasonId: number;
}

export interface EditProductTypeProps {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsEditMode: React.Dispatch<React.SetStateAction<boolean>>;
  isEditMode: boolean;
  getProductTypeTableData: () => void;
  selectedProductTypeData: any;
}

