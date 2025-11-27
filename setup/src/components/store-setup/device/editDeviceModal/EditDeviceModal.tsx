import React, { useEffect } from "react";
import dynamic from "next/dynamic";

import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";
import {
  AddDeviceData,
  AddDeviceFormDTO,
  EditDeviceData,
} from "@/types/Store.types";
import { EditDeviceFormDTO } from "@/types/BaseInput.types";

import {
  AddDeviceConstants,
  EditDeviceConstants,
} from "@/constants/Device.constants";
import { EditDeviceHeader } from "@/constants/Device.constants";

import {
  Box,
  Button,
  InputLabel,
  TextField,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Radio,
  IconButton,
  AlertColor,
  Tooltip,
} from "@mui/material";
import style from "./EditDeviceModal.module.scss";
import SaveIcon from "@mui/icons-material/Save";
import {
  AddNewStoreDevice,
  GetStoreDeviceById,
  RemoveAllDefaultStoreDevice,
  UpdateDefaultSerialNumber,
  UpdateRefundStoreDevice,
  UpdateStoreDevice,
} from "@/service/device.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const EditDeviceModal = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  editStoreId: number;
  canAddStoreDevice: boolean;
  canGetAllStoreDevice: boolean;
  canRemoveDefaultStoreDevice: boolean;
  getDeviceData: () => void;
}) => {
  const { showSnackBar } = useSnackBar();
  const [deviceData, setDeviceData] = React.useState<EditDeviceData[]>([]);
  const [editDeviceId, setEditDeviceId] = React.useState<number>(0);
  const [addDeviceFormValue, setAddDeviceFormValue] =
    React.useState<AddDeviceFormDTO>({
      serialNumber: {
        value: "",
        error: false,
        errorMessage: "",
      },
      terminalId: {
        value: "",
        error: false,
        errorMessage: "",
      },
    });
  const [saveButtonDisabled, setSaveButtonDisabled] =
    React.useState<boolean>(false);
  const [formValues, setFormValues] = React.useState<EditDeviceFormDTO>([
    {
      terminalId: {
        value: "",
        error: false,
        errorMessage: "",
      },
    },
  ]);
  const [terminalIdIndex, setTerminalIdIndex] = React.useState<number>(0);

  const handleClose = () => props.setModalOpen(false);

  const [defaultSelected, setDefaultSelected] = React.useState<boolean>(false);
  const [defaultForRefund, setDefaultForRefund] =
    React.useState<boolean>(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    deviceId: number
  ) => {
    const { name, checked } = e.target;
    if (name === "default-radio-button") {
      setDefaultSelected(checked);
      UpdateDefaultSerialNumber(deviceId)
        .then((res) => {
          const data = res?.data;
          showSnackBar(
            data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          setSaveButtonDisabled(false);
          getStoreDeviceDetailsById();
        })
        .catch((err) => {
          showSnackBar(
            err?.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
          setSaveButtonDisabled(false);
        });
    } else if (name === "default-for-refund-radio-button") {
      setDefaultForRefund(checked);
      UpdateRefundStoreDevice(deviceId)
        .then((res) => {
          const data = res?.data;
          showSnackBar(
            data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          setSaveButtonDisabled(false);
          getStoreDeviceDetailsById();
        })
        .catch((err) => {
          showSnackBar(
            err?.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
          setSaveButtonDisabled(false);
        });
    }
  };

  const handleTextFieldChange = (
    type: string,
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    index?: number
  ) => {
    const { name, value } = e.target;
    if (type === "ADD") {
      setAddDeviceFormValue({
        ...addDeviceFormValue,
        [name]: {
          ...addDeviceFormValue[name as keyof typeof addDeviceFormValue],
          value,
          error: false,
        },
      });
    } else if (type === "EDIT") {
      const newFormValue = [...formValues];
      newFormValue[index!] = {
        ...newFormValue[index!],
        terminalId: {
          ...newFormValue[index!].terminalId,
          value,
          error: false,
        },
      };
      setFormValues(newFormValue);
    }
  };

  const addNewStoreDevice = async (newDeviceData: AddDeviceData) => {
    AddNewStoreDevice(newDeviceData)
      .then((res) => {
        const data = res?.data;
        props.getDeviceData();
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setAddDeviceFormValue({
          serialNumber: {
            value: "",
            error: false,
            errorMessage: "",
          },
          terminalId: {
            value: "",
            error: false,
            errorMessage: "",
          },
        });
        setSaveButtonDisabled(false);
        getStoreDeviceDetailsById();
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setSaveButtonDisabled(false);
      });
  };

  const validateFormData = (formType: string) => {
    let isFormValid = true;
    if (formType === "ADD") {
      let newFormValues = { ...addDeviceFormValue };
      if (!addDeviceFormValue.serialNumber.value) {
        newFormValues = {
          ...newFormValues,
          serialNumber: {
            ...newFormValues.serialNumber,
            error: true,
            errorMessage: AddDeviceConstants.ERROR.SERIAL_NUMBER.req,
          },
        };
        isFormValid = false;
      } else if (addDeviceFormValue.serialNumber?.value?.length > 250) {
        newFormValues = {
          ...newFormValues,
          serialNumber: {
            ...newFormValues.serialNumber,
            error: true,
            errorMessage: AddDeviceConstants.ERROR.SERIAL_NUMBER.maxLen,
          },
        };
        isFormValid = false;
      }

      if (!addDeviceFormValue.terminalId.value) {
        newFormValues = {
          ...newFormValues,
          terminalId: {
            ...newFormValues.terminalId,
            error: true,
            errorMessage: AddDeviceConstants.ERROR.TERMINAL_ID.req,
          },
        };
        isFormValid = false;
      } else if (addDeviceFormValue.terminalId?.value?.length > 250) {
        newFormValues = {
          ...newFormValues,
          terminalId: {
            ...newFormValues.terminalId,
            error: true,
            errorMessage: AddDeviceConstants.ERROR.TERMINAL_ID.maxLen,
          },
        };
        isFormValid = false;
      }

      setAddDeviceFormValue(newFormValues);
    } else if (formType === "EDIT") {
      let newFormValues = [...formValues];
      if (!formValues[terminalIdIndex].terminalId.value) {
        newFormValues[terminalIdIndex] = {
          ...newFormValues[terminalIdIndex],
          terminalId: {
            ...newFormValues[terminalIdIndex].terminalId,
            error: true,
          },
        };
        isFormValid = false;
      }
      setFormValues(newFormValues);
    }
    return isFormValid;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isFormValid = validateFormData("ADD");

    if (!isFormValid) {
      showSnackBar(
        AddDeviceConstants.ERROR.FORM_VALIDATION_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return;
    }

    setSaveButtonDisabled(true);

    const newDeviceData = {
      storeId: props.editStoreId,
      serialNumber: addDeviceFormValue.serialNumber.value,
      terminalId: addDeviceFormValue.terminalId.value,
    };

    addNewStoreDevice(newDeviceData);
  };

  const handleRemoveDefault = () => {
    RemoveAllDefaultStoreDevice(props?.editStoreId)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getStoreDeviceDetailsById();
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setSaveButtonDisabled(false);
      });
  };

  const getStoreDeviceDetailsById = async () => {
    GetStoreDeviceById(props.editStoreId as number)
      .then((res) => {
        const data = res?.data?.Result;
        setDeviceData(data);
        if (data?.length) {
          let newFormValues: EditDeviceFormDTO = [];
          data.forEach((device: EditDeviceData) => {
            newFormValues.push({
              terminalId: {
                value: device.TerminalId,
                error: false,
                errorMessage: "",
              },
            });
          });
          setFormValues(newFormValues);
          let obj = data.find((device: EditDeviceData) => {
            return device.IsDefault === true;
          });
          if (obj) {
            setEditDeviceId(obj.Id);
          }
        }
      })
      .catch((err) => {
        err.response
          ? err.response.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor;
      });
  };

  const updateDeviceTerminalIdHandler = async (
    deviceId: number,
    serialNumber: string,
    index: number
  ) => {
    setTerminalIdIndex(index);
    const isFormValid = validateFormData("EDIT");

    if (!isFormValid) {
      showSnackBar(
        EditDeviceConstants.ERROR.FORM_VALIDATION_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return;
    }

    if (deviceData[index].TerminalId === formValues[index].terminalId.value) {
      showSnackBar(
        EditDeviceConstants.ERROR.NOTHING_TO_UPDATE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return;
    }

    const updateDeviceData = {
      Id: deviceId,
      SerialNumber: serialNumber,
      StoreId: props.editStoreId,
      TerminalId: formValues[index].terminalId.value,
    };

    UpdateStoreDevice(updateDeviceData)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setSaveButtonDisabled(false);
        getStoreDeviceDetailsById();
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setSaveButtonDisabled(false);
      });
  };

  useEffect(() => {
    if (props.editStoreId) {
      getStoreDeviceDetailsById();
    }
  }, [props.editStoreId, editDeviceId]);

  return (
    <Box
      className={style.editDeviceModalWrapper}
      data-testid="edit-device-modal"
    >
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          Edit Device
        </Typography>
        <Button
          className={style.crossBtn}
          data-testid="edit-device-modal-close-button"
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
      <Box className={style.deviceContainer}>
        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          data-testid="submit-device-form"
          className={style.formWrapper}
        >
          <Box className={style.formGroup}>
            <div>
              <div className={style.formFieldContainer}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="editSerialNumber"
                >
                  Serial Number *
                </InputLabel>
                <TextField
                  margin="normal"
                  size="small"
                  required
                  id="editSerialNumber"
                  placeholder={AddDeviceConstants.PLACEHOLDER.SERIAL_NUMBER}
                  name="serialNumber"
                  type="text"
                  className={style.textInput}
                  value={addDeviceFormValue.serialNumber.value}
                  onChange={(e) => handleTextFieldChange("ADD", e)}
                  data-testid="device-serial-number"
                  error={addDeviceFormValue.serialNumber.error}
                  helperText={
                    addDeviceFormValue.serialNumber.error &&
                    addDeviceFormValue.serialNumber.errorMessage
                  }
                />
              </div>
              <div className={style.formFieldContainer}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="editTerminalId"
                >
                  Terminal Id *
                </InputLabel>
                <TextField
                  margin="normal"
                  required
                  size="small"
                  id="editTerminalId"
                  placeholder={AddDeviceConstants.PLACEHOLDER.TERMINAL_ID}
                  name="terminalId"
                  type="text"
                  className={style.textInput}
                  value={addDeviceFormValue.terminalId.value}
                  onChange={(e) => handleTextFieldChange("ADD", e)}
                  data-testid="device-terminal-id"
                  error={addDeviceFormValue.terminalId.error}
                  helperText={
                    addDeviceFormValue.terminalId.error &&
                    addDeviceFormValue.terminalId.errorMessage
                  }
                />
              </div>
            </div>
          </Box>
          <Button
            type="submit"
            variant="contained"
            className={`rightAlignedActionBtn ${style.editBtn}`}
            data-testid="edit-device-submit-button"
            disabled={saveButtonDisabled}
          >
            Save
          </Button>
        </Box>
        <div className="iris-table">
          <TableContainer sx={{ overflow: "auto" }}>
            <Table sx={{ minWidth: 500 }}>
              <TableHead>
                <TableRow>
                  {EditDeviceHeader.map((header, index) => (
                    <TableCell key={index} className="tableHeadContent">
                      {header.name !== "Default" ? (
                        <span className={style.tableHeadText}>
                          {header.name}
                        </span>
                      ) : (
                        <span className={style.tableHeadText}>
                          {header.name}{" "}
                          {editDeviceId ? (
                            <a
                              data-testid="remove-default"
                              className={style.removeDefault}
                              onClick={handleRemoveDefault}
                            >
                              ( Removed Default )
                            </a>
                          ) : null}
                        </span>
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {deviceData.map((row, index) => (
                  <TableRow
                    key={index}
                    sx={{
                      "&:last-child td, &:last-child th": { border: 0 },
                      overflow: "scroll",
                    }}
                  >
                    <TableCell className="tableRowContent">
                      {row.SerialNumber}
                    </TableCell>
                    <TableCell
                      id={style.terminalInput}
                      className="tableRowContent"
                    >
                      <TextField
                        margin="normal"
                        required
                        size="small"
                        id="terminalId"
                        placeholder={
                          EditDeviceConstants.PLACEHOLDER.TERMINAL_ID
                        }
                        name="terminalId"
                        type="text"
                        className={style.terminalInput}
                        value={
                          formValues.length
                            ? formValues[index].terminalId.value
                            : ""
                        }
                        data-testid="edit-device-terminal-id"
                        onChange={(e) =>
                          handleTextFieldChange("EDIT", e, index)
                        }
                        error={
                          formValues.length
                            ? formValues[index].terminalId.error
                            : false
                        }
                        helperText={
                          formValues.length
                            ? formValues[index].terminalId.error &&
                              formValues[index].terminalId.errorMessage
                            : ""
                        }
                      />
                    </TableCell>

                    <TableCell className="tableRowContent">
                      <Radio
                        checked={!!row.IsDefault}
                        onChange={(e) => handleChange(e, row?.Id)}
                        value={defaultSelected}
                        name="default-radio-button"
                        data-testid="default-radio-button"
                      />
                    </TableCell>

                    <TableCell className="tableRowContent">
                      <Radio
                        checked={!!row.IsDefaultForRefund}
                        onChange={(e) => handleChange(e, row?.Id)}
                        value={defaultForRefund}
                        name="default-for-refund-radio-button"
                        data-testid="default-for-refund-radio-button"
                      />
                    </TableCell>

                    <TableCell className="tableRowContent">
                      <div className={style.actionWrapper}>
                        <Tooltip title="Save" placement="top">
                          <IconButton
                            onClick={() =>
                              updateDeviceTerminalIdHandler(
                                row?.Id,
                                row?.SerialNumber,
                                index
                              )
                            }
                          >
                            <SaveIcon />
                          </IconButton>
                        </Tooltip>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
      </Box>
    </Box>
  );
};

export default EditDeviceModal;
