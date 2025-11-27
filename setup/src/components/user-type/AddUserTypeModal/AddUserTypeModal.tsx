import React, { useEffect, useState } from "react";
import style from "./AddUserTypeModal.module.scss";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  InputLabel,
  TextField,
  Typography,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";

import { GetAllRoles } from "../../../service/setup.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import {
  SNACKBAR_COLOR_TYPE,
  isAlphaNumeric,
} from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";

import { SetupUserConstants } from "@/constants/user.constants";
import { UserTypeApiDTO, UserTypeFormDTO } from "@/types/userType.types";
import { UserTypeConstants } from "@/constants/userType.constants";
import MultiSelect from "@/components/common/multiselect/MultiSelect";
import { SelectOption } from "@/types/userSetup.types";

import {
  GetUserTypeByIDApi,
  PostUserTypeApi,
  PutUserTypeApi,
} from "@/service/userType.service";
import { getAllMasterLookupByType } from "@/service/scheduler.service";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddUserTypeModal = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  getAddUpdateStatus: string;
  getUserId: string | number;
  setIsReload: React.Dispatch<React.SetStateAction<boolean>>;
  isReload: boolean;
}) => {
  const { showSnackBar } = useSnackBar();
  const handleClose = () => props.setModalOpen(false);
  const [formValues, setFormValues] = React.useState<UserTypeFormDTO>({
    code: {
      value: "",
      error: false,
      errorMessage: UserTypeConstants.ERROR.CODE,
    },
    description: {
      value: "",
      error: false,
      errorMessage: UserTypeConstants.ERROR.DESCRIPTION,
    },
    isCdcUser: {
      value: false,
      error: false,
      errorMessage: UserTypeConstants.ERROR.IS_CDC_USER,
    },
    roles: {
      value: [],
      error: false,
      errorMessage: UserTypeConstants.ERROR.ROLES,
    },
    UserTypeMaskFieldMappings: {
      value: [],
      error: false,
      errorMessage: "",
    },
  });
  const [rolesSelectOptions, setRolesSelectOptions] = useState<SelectOption[]>(
    []
  );

  const [userMaskFieldSelectOptions, setUserMaskFieldSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [rolesSelectData, setRolesSelectData] = useState<SelectOption[]>([]);
  const [
    userTypeMaskFieldMappingsSelectedData,
    setUserTypeMaskFieldMappingsSelectedData,
  ] = useState<SelectOption[]>([]);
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

      if (currentField !== "roles" && currentField !== "isCdcUser") {
        const currentValue =
          formValues[currentField as keyof typeof formValues]?.value;
        if (!currentValue) {
          newFormValues = {
            ...newFormValues,
            [currentField]: {
              ...newFormValues[currentField as keyof typeof formValues],
              error: true,
            },
          };
        } else if (
          currentField === "code" &&
          !isAlphaNumeric.test(currentValue as string)
        ) {
          newFormValues = {
            ...newFormValues,
            [currentField as string]: {
              ...newFormValues[currentField as keyof typeof formValues],
              error: true,
              errorMessage: UserTypeConstants.ERROR.INVALID_CODE,
            },
          };
        } else if (currentField === "UserTypeMaskFieldMappings") {
          newFormValues = {
            ...newFormValues,
            UserTypeMaskFieldMappings: {
              value: userTypeMaskFieldMappingsSelectedData.map((obj) => obj.Id),
              error: false,
              errorMessage: "",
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
      } else if (currentField === "roles") {
        newFormValues = {
          ...newFormValues,
          roles: {
            value: rolesSelectData.map((obj) => obj.Id),
            error: rolesSelectData.length === 0 ? true : false,
            errorMessage: UserTypeConstants.ERROR.ROLES,
          },
        };
      }
    }
    setFormValues(newFormValues);
    if (
      !(
        newFormValues.code.error ||
        newFormValues.description.error ||
        newFormValues.roles.error
      )
    ) {
      if (
        props.getAddUpdateStatus === SetupUserConstants.ADD_UPDATE_STATUS.UPDATE
      ) {
        const _postUserTypeApi: UserTypeApiDTO = {
          id: props.getUserId as number,
          code: newFormValues.code.value,
          description: newFormValues.description.value,
          isCdcuser: newFormValues.isCdcUser.value,
          userTypeRoleMappings: newFormValues.roles.value,
          UserTypeMaskFieldMappings:
            newFormValues.UserTypeMaskFieldMappings.value || [],
        };

        PutUserTypeApi(_postUserTypeApi)
          .then((res: any) => {
            showSnackBar(
              res?.data?.SuccessMessage,
              SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
            );
            props.setModalOpen(false);
            props.setIsReload((isReload) => !isReload);
          })
          .catch((err) => {
            showSnackBar(
              err.response
                ? err?.response?.data?.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          });
      } else if (
        props.getAddUpdateStatus === SetupUserConstants.ADD_UPDATE_STATUS.ADD
      ) {
        const _postUserTypeApi: UserTypeApiDTO = {
          code: newFormValues.code.value,
          description: newFormValues.description.value,
          isCdcuser: newFormValues.isCdcUser.value,
          userTypeRoleMappings: newFormValues.roles.value,
          UserTypeMaskFieldMappings:
            newFormValues.UserTypeMaskFieldMappings.value || [],
        };
        PostUserTypeApi(_postUserTypeApi)
          .then((res: any) => {
            showSnackBar(
              res?.data?.SuccessMessage,
              SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
            );
            props.setModalOpen(false);
            props.setIsReload((isReload) => !isReload);
          })
          .catch((err) => {
            showSnackBar(
              err.response
                ? err?.response?.data?.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          });
      }
    }
  };

  const getRoles = async () => {
    GetAllRoles()
      .then((res) => {
        if (res?.data?.Result !== undefined)
          setRolesSelectOptions(res?.data?.Result);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getMaskFieldMapping = async () => {
    getAllMasterLookupByType("MaskField")
      .then((res) => {
        if (res?.data?.Result !== undefined)
          setUserMaskFieldSelectOptions(res?.data?.Result);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  useEffect(() => {
    if (
      props.getAddUpdateStatus ===
        SetupUserConstants.ADD_UPDATE_STATUS.UPDATE &&
      rolesSelectOptions.length !== 0
    ) {
      const _rolesSelectData = rolesSelectOptions?.filter(
        (item: SelectOption) =>
          formValues?.roles?.value?.includes(item.Id as never)
      );
      setRolesSelectData(_rolesSelectData);
    }

    if (
      props.getAddUpdateStatus ===
        SetupUserConstants.ADD_UPDATE_STATUS.UPDATE &&
      userMaskFieldSelectOptions.length !== 0
    ) {
      const _userMaskFieldSelectedData = userMaskFieldSelectOptions?.filter(
        (item: SelectOption) =>
          formValues?.UserTypeMaskFieldMappings?.value?.includes(
            item.Id as never
          )
      );
      setUserTypeMaskFieldMappingsSelectedData(_userMaskFieldSelectedData);
    }
  }, [rolesSelectOptions, formValues, userMaskFieldSelectOptions]);

  const handleChangeMultiselectDropDown = (
    newValue: SelectOption[],
    keyName: string
  ) => {
    switch (keyName) {
      case "roles":
        setRolesSelectData(newValue);
        setFormValues({
          ...formValues,
          roles: {
            value: newValue.map((obj) => obj.Id),
            error: false,
            errorMessage: UserTypeConstants.ERROR.ROLES,
          },
        });
        break;
      case "UserTypeMaskFieldMappings":
        setUserTypeMaskFieldMappingsSelectedData(newValue);
        setFormValues({
          ...formValues,
          UserTypeMaskFieldMappings: {
            value: newValue.map((obj) => obj.Id),
            error: false,
            errorMessage: "",
          },
        });
        break;
    }
  };
  const onCheckboxIsCdcUser = (value: boolean) => {
    setFormValues({
      ...formValues,
      isCdcUser: {
        value: value,
        error: false,
        errorMessage: UserTypeConstants.ERROR.IS_CDC_USER,
      },
    });
  };

  useEffect(() => {
    getRoles();
    getMaskFieldMapping();
  }, []);
  useEffect(() => {
    if (props.getUserId !== 0) {
      GetUserTypeByIDApi(props.getUserId)
        .then((res: any) => {
          if (res?.data?.Result !== undefined) {
            setFormValues({
              ...formValues,
              code: {
                value: res?.data?.Result?.Code,
                error: false,
                errorMessage: UserTypeConstants.ERROR.CODE,
              },
              description: {
                value: res?.data?.Result?.Description,
                error: false,
                errorMessage: UserTypeConstants.ERROR.DESCRIPTION,
              },
              isCdcUser: {
                value: res?.data?.Result?.IsCdcuser,
                error: false,
                errorMessage: UserTypeConstants.ERROR.IS_CDC_USER,
              },
              roles: {
                value: res?.data?.Result?.UserTypeRoleMappings,
                error: false,
                errorMessage: UserTypeConstants.ERROR.ROLES,
              },
              UserTypeMaskFieldMappings: {
                value: res?.data?.Result?.UserTypeMaskFieldMappings,
                error: false,
                errorMessage: "",
              },
            });
          }
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  }, [props.getUserId]);
  return (
    <Box className={style.addUserRoleModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props.getAddUpdateStatus ===
          SetupUserConstants.ADD_UPDATE_STATUS.UPDATE
            ? "Edit User Type"
            : "Add User Type"}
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
            <div className={style.formFieldContainer}>
              <InputLabel className={style.inputLabel} htmlFor="addUserCode">
                Code *
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="addUserCode"
                placeholder={UserTypeConstants.PLACEHOLDER.CODE}
                name="code"
                type="text"
                disabled={
                  props.getAddUpdateStatus ===
                  SetupUserConstants.ADD_UPDATE_STATUS.UPDATE
                }
                InputProps={{
                  classes: {
                    root:
                      props.getAddUpdateStatus ===
                      SetupUserConstants.ADD_UPDATE_STATUS.UPDATE
                        ? `${style.disabled}`
                        : "",
                  },
                }}
                inputProps={{ maxLength: 10 }}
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
                htmlFor="addUserTypeDescription"
              >
                Description *
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="addUserTypeDescription"
                placeholder={UserTypeConstants.PLACEHOLDER.DESCRIPTION}
                name="description"
                className={style.textInput}
                value={formValues.description.value}
                onChange={handleChange}
                data-testid="add-user-type-description"
                error={formValues.description.error}
                helperText={
                  formValues.description.error &&
                  formValues.description.errorMessage
                }
              />
            </div>
            <div className={style.formFieldContainer}>
              <FormControlLabel
                className={style.checkBoxLabel}
                control={
                  <Checkbox
                    name="isCdcUser"
                    className={style.checkBox}
                    data-testid="isCdcUser-checkbox"
                    size="small"
                    onChange={(e) => onCheckboxIsCdcUser(e.target.checked)}
                    checked={formValues.isCdcUser.value}
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>Is CDC View</span>
                }
              />
            </div>
            <div className={style.formFieldContainer}>
              <Box>
                <MultiSelect
                  label={
                    <InputLabel
                      className={style.inputRoleLabel}
                      htmlFor="bIRolesLabel"
                    >
                      Roles *
                    </InputLabel>
                  }
                  changeHandler={handleChangeMultiselectDropDown}
                  list={rolesSelectOptions}
                  keyName={"roles"}
                  value={rolesSelectData}
                  err={{
                    error: formValues.roles.error,
                    errorMessage: formValues.roles.errorMessage,
                  }}
                />
              </Box>
            </div>

            <div className={style.formFieldContainer}>
              <Box>
                <MultiSelect
                  label={
                    <InputLabel
                      className={style.inputRoleLabel}
                      htmlFor="bIRolesLabel"
                    >
                      Mask Fields
                    </InputLabel>
                  }
                  changeHandler={handleChangeMultiselectDropDown}
                  list={userMaskFieldSelectOptions}
                  keyName={"UserTypeMaskFieldMappings"}
                  value={userTypeMaskFieldMappingsSelectedData}
                />
              </Box>
            </div>
          </div>
        </Box>
        {props.getAddUpdateStatus ===
        SetupUserConstants.ADD_UPDATE_STATUS.UPDATE ? (
          <ModalActionButton
            dataTestid="update-user-role-submit-button"
            actionName="Save"
          />
        ) : (
          <ModalActionButton
            dataTestid="add-user-role-submit-button"
            actionName="Save"
          />
        )}
      </Box>
    </Box>
  );
};

export default AddUserTypeModal;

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
