import React, { useEffect, useState } from "react";
import style from "../../PermissionTable.module.scss";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
  Checkbox,
  IconButton,
  Tooltip,
  FormControlLabel,
} from "@mui/material";
import { PermissionActionTableDTO } from "@/types/Permission.types";
import {
  DependentActionDTO,
  SubmenuActionsDataDTO,
} from "@/types/BaseInput.types";
import Image from "next/image";
import DependantIcon from "../../../../../../../assets/Images/icons/icon-having-dependents.svg";
import DependencyIcon from "../../../../../../../assets/Images/icons/icon-show-dependency.svg";

const PermissionActionTable: React.FC<PermissionActionTableDTO> = ({
  data,
  submenuId,
  updatePermission,
  permissionDisabled,
}) => {
  const [actionData, setActionData] = useState<SubmenuActionsDataDTO[]>([]);

  /**
   *  update dependant action upto n label
   * @param dependentActions
   * @param isChecked
   * @param submenuId
   */
  const updateDependencyAction = (
    dependentActions: DependentActionDTO[],
    isChecked: boolean,
    submenuId: number
  ) => {
    if (dependentActions.length > 0 && isChecked) {
      dependentActions.forEach((action) => {
        const dependantActionDetails = data.find(
          (action2) => action2.Id === action.Id
        );
        if (dependantActionDetails?.DependentActions) {
          updateDependencyAction(
            dependantActionDetails?.DependentActions,
            isChecked,
            submenuId
          );
        }
        updatePermission(isChecked, action.Id, submenuId);
      });
    }
  };

  /**
   *  update action as well as
   *  dependant action
   * @param event
   * @param actionId
   * @param dependentActions
   */
  const handleCheckboxClick = (
    event: React.SyntheticEvent,
    actionId: number,
    dependentActions: DependentActionDTO[]
  ) => {
    const isChecked = (event.target as HTMLInputElement).checked;
    updatePermission(isChecked, actionId, submenuId);
    updateDependencyAction(dependentActions, isChecked, submenuId);
  };

  useEffect(() => {
    const dependantActions: any[] = [];
    data.forEach((action) => {
      action.DependentActions.forEach((dAction) => {
        dependantActions.push({
          dId: action.Id,
          ID: dAction.Id,
          dDesc: action.Description,
        });
      });
    });
    setActionData(
      data.map((action) => {
        const dA = dependantActions.filter((dA) => action.Id === dA.ID);
        action.dependencyActionDescription = dA?.map((_da) => _da.dDesc);
        action.dependencyActionID = dA?.map((_da) => _da.dId);
        return action;
      })
    );
  }, [data]);

  const isActionDisabled = (dId?: number[]) => {
    if (dId && dId.length > 0) {
      return dId.some((_id) => {
        return actionData.find((action) => action.Id === _id)?.HasPermission;
      });
    }
    return false;
  };

  return (
    <TableRow>
      <TableCell colSpan={3}>
        <Table>
          <TableBody>
            {actionData.map((item, index) => (
              <React.Fragment key={item.Id}>
                {submenuId === item.SubMenuId && (
                  <TableRow data-testid="action-table-row">
                    <TableCell
                      className={`${
                        style.tableSubrowCellWrapper
                      } ${"tableRowContent"}`}
                    >
                      <span>{item.Description}</span>
                      <div className={style.iconsContainer}>
                        <Tooltip title="This action has dependant action items">
                          <IconButton>
                            {item.DependentActions.length > 0 && (
                              <Image
                                src={DependantIcon}
                                alt="Partial Access"
                                height={20}
                                width={24}
                                className={style.imageWrapper}
                              />
                            )}
                          </IconButton>
                        </Tooltip>
                        <Tooltip
                          title={
                            "This action has dependency on " +
                            item.dependencyActionDescription?.join(", ")
                          }
                        >
                          <IconButton>
                            {item.dependencyActionDescription &&
                              item.dependencyActionDescription.length > 0 && (
                                <Image
                                  src={DependencyIcon}
                                  alt="Partial Access"
                                  height={20}
                                  width={24}
                                  className={style.imageWrapper}
                                />
                              )}
                          </IconButton>
                        </Tooltip>
                      </div>
                    </TableCell>
                    <TableCell
                      className={`${
                        style.tableActionrowCell
                      } ${"tableRowContent"}`}
                    >
                      <FormControlLabel
                        label="Check"
                        control={
                          <Checkbox
                            name="actions-checkbox"
                            className={`${style.checkBox} ${
                              permissionDisabled ? style.checkBoxDisabled : ""
                            }`}
                            data-testid={`actions-checkbox-${item.Id}`}
                            checked={item.HasPermission}
                            disabled={
                              isActionDisabled(item.dependencyActionID) ||
                              permissionDisabled
                            }
                            onClick={(event) =>
                              handleCheckboxClick(
                                event,
                                item.Id,
                                item.DependentActions
                              )
                            }
                          />
                        }
                      />
                    </TableCell>
                    <TableCell
                      className={`${
                        style.tableActionrowCell
                      } ${"tableRowContent"}`}
                    ></TableCell>
                  </TableRow>
                )}
              </React.Fragment>
            ))}
          </TableBody>
        </Table>
      </TableCell>
    </TableRow>
  );
};

export default PermissionActionTable;
