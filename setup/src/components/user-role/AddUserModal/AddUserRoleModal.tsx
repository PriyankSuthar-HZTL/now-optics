import React, { useEffect } from "react";
import style from "./AddUserRole.module.scss";
import { Box, Button, InputLabel, TextField, Typography } from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { AddUserRoleConstants } from "@/constants/userRole.contants";
import { AddUserRoleFormDTO } from "@/types/BaseInput.types";
import { SetupAddRole, SetupUpdateRole } from "../../../service/setup.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import {
  SNACKBAR_COLOR_TYPE,
  isAlphaNumeric,
} from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { AddUserRoleProp } from "@/types/Permission.types";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddUserRoleModal = (props: AddUserRoleProp) => {
  const { showSnackBar } = useSnackBar();
  const handleClose = () => props.setModalOpen(false);
  const [formValues, setFormValues] = React.useState<AddUserRoleFormDTO>({
    code: {
      value: "",
      error: false,
      errorMessage: AddUserRoleConstants.ERROR.CODE,
    },
    name: {
      value: "",
      error: false,
      errorMessage: AddUserRoleConstants.ERROR.NAME,
    },
    MaxAllowedDaySforRefund: {
      value: "",
      error: false,
      errorMessage: AddUserRoleConstants.ERROR.NAME,
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value,
        error: false,
      },
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formFields = Object.keys(formValues);
    let newFormValues = { ...formValues };
    for (let index = 0; index < formFields.length; index++) {
      const currentField = formFields[index];
      const currentValue =
        formValues[currentField as keyof typeof formValues]?.value?.trim();
      if (!currentValue && currentField !== "MaxAllowedDaySforRefund") {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof formValues],
            error: true,
          },
        };
      } else if (
        currentField === "code" &&
        !isAlphaNumeric.test(currentValue)
      ) {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof formValues],
            error: true,
            errorMessage: AddUserRoleConstants.ERROR.INVALID_CODE,
          },
        };
      } else if (
        currentField === "MaxAllowedDaySforRefund" &&
        currentValue &&
        Number(currentValue) > 1095
      ) {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof formValues],
            error: true,
            errorMessage:
              AddUserRoleConstants.ERROR.MAX_ALLOWED_DAYS_FOR_REFAUND,
          },
        };
      } else {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof formValues],
            error: false,
          },
        };
      }
    }
    setFormValues(newFormValues);
    if (
      !(
        newFormValues.code.error ||
        newFormValues.name.error ||
        newFormValues.MaxAllowedDaySforRefund.error
      )
    ) {
      if (props.editUserRoleModalOpen) {
        handleUpateMenuToRole();
      } else {
        handleAddMenuToRole();
      }
    }
  };
  const handleAddMenuToRole = () => {
    const addRole: any = {
      Id: 0,
      Code: formValues.code.value,
      name: formValues.name.value,
    };

    if (formValues.MaxAllowedDaySforRefund.value) {
      addRole["MaxAllowedDaySforRefund"] =
        formValues.MaxAllowedDaySforRefund.value;
    }

    if (props.copyUserRoleModalOpen) {
      addRole["ParentRoleId"] = props.roleId;
    }

    SetupAddRole(addRole)
      .then((response) => {
        const data = response?.data?.Result;
        props.setRoleId(data);
        props.setRoleTitle(formValues.name.value);
        props.setRoleCode(formValues.code.value);
        props.setIsRoleUpdated((prev) => !prev);
        if (!props.copyUserRoleModalOpen) {
          props.handleViewPermissionClick(data, formValues.name.value);
        }
        handleClose();
      })
      .catch((err) => {
        const message =
          err && err.message
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  //Update role
  const handleUpateMenuToRole = () => {
    let updateRole = {
      id: props.roleId,
      name: formValues.name.value,
      MaxAllowedDaySforRefund: formValues.MaxAllowedDaySforRefund.value,
    };

    SetupUpdateRole(updateRole)
      .then((response) => {
        showSnackBar(
          response?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        props.setIsRoleUpdated((prev) => !prev);
        props.setRoleTitle(formValues.name.value);
      })
      .catch((err) => {
        const message =
          err && err.message
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
    handleClose();
  };

  useEffect(() => {
    if (
      props.editUserRoleModalOpen &&
      props.roleId &&
      props.allRolesData.length > 0
    ) {
      const selectedRole = props.allRolesData.find(
        (role) => role.Id === props.roleId
      );
      if (selectedRole) {
        setFormValues({
          code: {
            value: selectedRole.Code,
            error: false,
            errorMessage: AddUserRoleConstants.ERROR.CODE,
          },
          name: {
            value: selectedRole.Name,
            error: false,
            errorMessage: AddUserRoleConstants.ERROR.NAME,
          },
          MaxAllowedDaySforRefund: {
            value: selectedRole.MaxAllowedDaySforRefund?.toString(),
            error: false,
            errorMessage: "",
          },
        });
      }
    }
  }, [props.editUserRoleModalOpen, props.roleId, props.allRolesData]);

  return (
    <Box className={style.addUserRoleModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props.copyUserRoleModalOpen
            ? "Copy User Role"
            : props.editUserRoleModalOpen
            ? "Edit User Role"
            : "Add User Role"}
        </Typography>
        <Button
          className={style.crossBtn}
          data-testid="add-user-role-modal-close-button"
          onClick={handleClose}
        >
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        data-testid="add-user-role-form"
      >
        <Box className={style.formGroup}>
          <div>
            {props.copyUserRoleModalOpen && (
              <div className={style.formFieldContainer}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="addUserRoleName"
                >
                  User Role *
                </InputLabel>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="addUserRoleName"
                  placeholder={AddUserRoleConstants.PLACEHOLDER.NAME}
                  name="name"
                  type="text"
                  InputProps={{
                    classes: {
                      root: `${style.disabled}`,
                    },
                  }}
                  className={style.textInput}
                  value={props.roleTitle}
                  disabled
                  data-testid="add-user-name"
                />
              </div>
            )}
            <div className={style.formFieldContainer}>
              <InputLabel className={style.inputLabel} htmlFor="addUserCode">
                Code *
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="addUserCode"
                placeholder={AddUserRoleConstants.PLACEHOLDER.CODE}
                name="code"
                type="text"
                disabled={props.editUserRoleModalOpen}
                InputProps={{
                  classes: {
                    root: props.editUserRoleModalOpen
                      ? `${style.disabled}`
                      : "",
                  },
                }}
                className={style.textInput}
                value={formValues.code.value}
                onChange={handleChange}
                data-testid="add-user-code"
                error={formValues.code.error}
                helperText={
                  formValues.code.error && formValues.code.errorMessage
                }
              />
            </div>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addUserRoleName"
              >
                Name *
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="addUserRoleName"
                placeholder={AddUserRoleConstants.PLACEHOLDER.NAME}
                name="name"
                className={style.textInput}
                value={formValues.name.value}
                onChange={handleChange}
                data-testid="add-user-role-name"
                error={formValues.name.error}
                helperText={
                  formValues.name.error && formValues.name.errorMessage
                }
              />
            </div>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="MaxAllowedDaySforRefund"
              >
                Max Allowed Days For Refund
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="MaxAllowedDaySforRefund"
                placeholder={
                  AddUserRoleConstants.PLACEHOLDER.MAX_ALLOWED_DAYS_FOR_REFAUND
                }
                name="MaxAllowedDaySforRefund"
                className={style.textInput}
                value={formValues.MaxAllowedDaySforRefund.value}
                inputProps={{
                  maxLength: 10,
                  pattern: "[0-9]*",
                }}
                onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                  e.target.value = e.target.value.replace(/\D/g, "");
                }}
                onChange={handleChange}
                data-testid="add-user-role-name"
                error={formValues.MaxAllowedDaySforRefund.error}
                helperText={
                  formValues.MaxAllowedDaySforRefund.error &&
                  formValues.MaxAllowedDaySforRefund.errorMessage
                }
              />
            </div>
          </div>
        </Box>
        {props.editUserRoleModalOpen ? (
          <ModalActionButton
            dataTestid="update-user-role-submit-button"
            actionName="Update"
          />
        ) : (
          <ModalActionButton
            dataTestid="add-user-role-submit-button"
            actionName="Add"
          />
        )}
      </Box>
    </Box>
  );
};

export default AddUserRoleModal;

export const ModalActionButton = (props: {
  dataTestid: string;
  actionName: string;
  disabled?: boolean;
  className?: string;
}) => {
  return (
    <>
      <Button
        type="submit"
        fullWidth
        variant="contained"
        className={
          props.className
            ? props.className
            : `rightAlignedActionBtn ${style.addBtn}`
        }
        data-testid={props.dataTestid}
        disabled={props.disabled}
      >
        {props.actionName}
      </Button>
    </>
  );
};
