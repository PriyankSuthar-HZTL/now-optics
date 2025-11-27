import React, { useEffect } from "react";
import style from "../DoctorInformationTable/DoctorInformationTable.module.scss";
import {
  Box,
  Button,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
  Typography,
  Grid,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";

import { AddDoctorLicenseApi } from "../../../../service/userSetup.service";

import { SNACKBAR_COLOR_TYPE } from "../../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../../host/src/constants/auth.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  CommonDropdownDTO,
  LicenseFormDTO,
  AddUserTableContentDTO,
  FormDataDoctorLicensesDTO,
} from "../../../../types/userSetup.types";
import {
  LicenseFormConstants,
  SetupUserConstants,
} from "../../../../constants/user.constants";

import dayjs from "dayjs";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { GetCommunicationType } from "../../../../../../host/src/service/common.service";
import { capitalizeFirstLetter } from "../../../../../../host/src/utils/common.utils";
import {
  GetUserSetupDoctorLicenseInfoApi,
  PutUserSetupDoctorLicenseApi,
} from "../../../../service/userSetup.service";
const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddLicenseModal = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  getAddUpdateStatus: string;
  setDoctorInformation: React.Dispatch<
    React.SetStateAction<AddUserTableContentDTO[]>
  >;
  getDoctorInformation: AddUserTableContentDTO[];
  setDoctorLicenseType: React.Dispatch<
    React.SetStateAction<CommonDropdownDTO[]>
  >;
  setDoctorLicenseCode: React.Dispatch<
    React.SetStateAction<CommonDropdownDTO[]>
  >;
  getDoctorLicenseNumber: string;
  getDoctorLicenseId: string;
  doctorId: number;
}) => {
  const handleClose = () => props.setModalOpen(false);
  const [getDoctorLicenseType, setDoctorLicenseType] = React.useState([]);
  const [getDoctorLicenseCode, setDoctorLicenseCode] = React.useState([]);
  const [formValues, setFormValues] = React.useState<LicenseFormDTO>({
    licenseNumber: {
      value: "",
      error: false,
      errorMessage: LicenseFormConstants.ERROR.LICENSE_NUMBER,
    },
    licenseTypeId: {
      value: "",
      error: false,
      errorMessage: LicenseFormConstants.ERROR.LICENSE_TYPE_ID,
    },
    licenseCodeId: {
      value: "",
      error: false,
      errorMessage: LicenseFormConstants.ERROR.LICENSE_CODE_ID,
    },
    expirationDate: {
      value: null,
      error: false,
      errorMessage: LicenseFormConstants.ERROR.EXPIRATION_DATE,
    },
    isOnlineVerified: {
      value: "",
      error: false,
      errorMessage: LicenseFormConstants.ERROR.IS_ONLINE_VERIFIED,
    },
  });

  const { showSnackBar } = useSnackBar();
  const fetchDropDownData = async () => {
    const result = await Promise.all([
      GetCommunicationType("DoctorLicenseType"),
      GetCommunicationType("DoctorLicenseCode"),
    ]);

    setDoctorLicenseType(result[0].data.Result);
    setDoctorLicenseCode(result[1].data.Result);
    props.setDoctorLicenseType(result[0].data.Result);
    props.setDoctorLicenseCode(result[1].data.Result);
  };
  useEffect(() => {
    fetchDropDownData();
  }, []);

  useEffect(() => {
    if (
      props.getAddUpdateStatus === SetupUserConstants.ADD_UPDATE_STATUS.ADD &&
      props.getDoctorLicenseNumber !== ""
    ) {
      props.getDoctorInformation.map((item) => {
        if (item.LicenseNumber === props.getDoctorLicenseNumber) {
          setFormValues({
            licenseNumber: {
              value: item.LicenseNumber,
              error: false,
              errorMessage: LicenseFormConstants.ERROR.LICENSE_NUMBER,
            },
            licenseTypeId: {
              value: item.LicenseTypeId.toString(),
              error: false,
              errorMessage: LicenseFormConstants.ERROR.LICENSE_TYPE_ID,
            },
            licenseCodeId: {
              value: item.LicenseCodeId.toString(),
              error: false,
              errorMessage: LicenseFormConstants.ERROR.LICENSE_CODE_ID,
            },
            expirationDate: {
              value: dayjs(item.ExpirationDate),
              error: false,
              errorMessage: LicenseFormConstants.ERROR.EXPIRATION_DATE,
            },
            isOnlineVerified: {
              value: item.IsOnlineVerified.toString(),
              error: false,
              errorMessage: LicenseFormConstants.ERROR.IS_ONLINE_VERIFIED,
            },
          });
        }
      });
    } else if (
      props.getAddUpdateStatus ===
        SetupUserConstants.ADD_UPDATE_STATUS.UPDATE &&
      props.getDoctorLicenseId !== ""
    ) {
      getDoctorLicenseData();
    }
  }, [props.getDoctorLicenseNumber, props.getDoctorLicenseId]);

  const localSaveDoctorLicense = () => {
    let _formValues = { ...formValues };

    if (_formValues.licenseNumber.value.length <= 100) {
      if (props.getDoctorLicenseNumber === "") {
        const statusUnique =
          props.getDoctorInformation.filter(
            (item) => item.LicenseNumber === formValues.licenseNumber.value
          ).length === 0;
        if (statusUnique) {
          props.setDoctorInformation([
            ...props.getDoctorInformation,
            {
              Id: 0,
              UserId: 0,
              LicenseNumber: formValues.licenseNumber.value,
              LicenseTypeId: Number(formValues.licenseTypeId.value),
              ExpirationDate: formValues.expirationDate.value,
              LicenseCodeId: Number(formValues.licenseCodeId.value),
              IsOnlineVerified:
                formValues.isOnlineVerified.value === "true" ? true : false,
              LicenseTypeDescription: "Active",
              LicenseCodeDescription: "Active",
            },
          ]);
          handleClose();
        } else {
          _formValues.licenseNumber.error = true;
          _formValues.licenseNumber.errorMessage =
            LicenseFormConstants.ERROR.LICENSE_NUMBER_UNIQUE;
        }
      } else if (props.getDoctorLicenseNumber !== "") {
        props.setDoctorInformation(
          props.getDoctorInformation.map((item) => {
            if (item.LicenseNumber === props.getDoctorLicenseNumber) {
              return {
                Id: 0,
                UserId: 0,
                LicenseNumber: formValues.licenseNumber.value,
                LicenseTypeId: Number(formValues.licenseTypeId.value),
                ExpirationDate: formValues.expirationDate.value,
                LicenseCodeId: Number(formValues.licenseCodeId.value),
                IsOnlineVerified:
                  formValues.isOnlineVerified.value === "true" ? true : false,
                LicenseTypeDescription: "Active",
                LicenseCodeDescription: "Active",
              };
            }
            return item;
          })
        );
        handleClose();
      }
    } else {
      _formValues.licenseNumber.error = true;
      _formValues.licenseNumber.errorMessage =
        LicenseFormConstants.ERROR.LICENSE_NUMBER_LENGTH;
    }
    if (_formValues.licenseNumber.error) {
      setFormValues(_formValues);
    } else {
      handleClose();
      showSnackBar(
        props.getDoctorLicenseNumber !== ""
          ? SetupUserConstants.SUCCESS_LICENSE_UPDATE
          : SetupUserConstants.SUCCESS_LICENSE_ADD,
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );
    }
  };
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

  const handleSelectChange = (e: SelectChangeEvent) => {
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
    let isFormValid = true;
    for (let index = 0; index < formFields.length; index++) {
      const currentField = formFields[index];
      const currentValue =
        formValues[currentField as keyof typeof formValues].value;
      if (!currentValue) {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof formValues],
            error: true,
          },
        };
        isFormValid = false;
      } else {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof formValues],
            error: false,
          },
        };
        isFormValid = true;
      }
    }
    setFormValues(newFormValues);

    if (
      isFormValid &&
      props.getAddUpdateStatus === SetupUserConstants.ADD_UPDATE_STATUS.ADD &&
      props.getDoctorLicenseNumber === ""
    ) {
      localSaveDoctorLicense();
    } else if (
      isFormValid &&
      props.getAddUpdateStatus === SetupUserConstants.ADD_UPDATE_STATUS.ADD &&
      props.getDoctorLicenseNumber !== ""
    ) {
      localSaveDoctorLicense();
    } else if (
      isFormValid &&
      props.getAddUpdateStatus ===
        SetupUserConstants.ADD_UPDATE_STATUS.UPDATE &&
      props.getDoctorLicenseId !== ""
    ) {
      putDoctorLicenseData();
    } else if (
      isFormValid &&
      props.getAddUpdateStatus ===
        SetupUserConstants.ADD_UPDATE_STATUS.UPDATE &&
      props.getDoctorLicenseId === ""
    ) {
      postDoctorLicenseData();
    }
  };

  const postDoctorLicenseData = async () => {
    const postData = {
      doctorId: props.doctorId,
      licenseNumber: formValues.licenseNumber.value,
      licenseTypeId: Number(formValues.licenseTypeId.value),
      expirationDate: formValues.expirationDate.value,
      licenseCodeId: Number(formValues.licenseCodeId.value),
      isOnlineVerified:
        formValues.isOnlineVerified.value === "true" ? true : false,
    } as FormDataDoctorLicensesDTO;

    AddDoctorLicenseApi(postData)
      .then((res: any) => {
        showSnackBar(
          res?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        handleClose();
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const putDoctorLicenseData = async () => {
    const putData = {
      id: Number(props.getDoctorLicenseId),
      doctorId: props.doctorId,
      licenseNumber: formValues.licenseNumber.value,
      licenseTypeId: Number(formValues.licenseTypeId.value),
      expirationDate: formValues.expirationDate.value,
      licenseCodeId: Number(formValues.licenseCodeId.value),
      isOnlineVerified:
        formValues.isOnlineVerified.value === "true" ? true : false,
    } as FormDataDoctorLicensesDTO;

    PutUserSetupDoctorLicenseApi(putData)
      .then((res: any) => {
        showSnackBar(
          res?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        handleClose();
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getDoctorLicenseData = async () => {
    GetUserSetupDoctorLicenseInfoApi(props.getDoctorLicenseId)
      .then((res) => {
        if (res.data.Result !== null) {
          let item = res.data.Result;

          setFormValues({
            licenseNumber: {
              value: item.LicenseNumber,
              error: false,
              errorMessage: LicenseFormConstants.ERROR.LICENSE_NUMBER,
            },
            licenseTypeId: {
              value: item.LicenseTypeId.toString(),
              error: false,
              errorMessage: LicenseFormConstants.ERROR.LICENSE_TYPE_ID,
            },
            licenseCodeId: {
              value: item.LicenseCodeId.toString(),
              error: false,
              errorMessage: LicenseFormConstants.ERROR.LICENSE_CODE_ID,
            },
            expirationDate: {
              value: dayjs(item.ExpirationDate),
              error: false,
              errorMessage: LicenseFormConstants.ERROR.EXPIRATION_DATE,
            },
            isOnlineVerified: {
              value: item.IsOnlineVerified.toString(),
              error: false,
              errorMessage: LicenseFormConstants.ERROR.IS_ONLINE_VERIFIED,
            },
          });
        }
      })
      .catch((err) => {
        showSnackBar(
          err.response.data.Message,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h2">
          {props.getDoctorLicenseNumber !== "" ||
          props.getDoctorLicenseId !== ""
            ? capitalizeFirstLetter(SetupUserConstants.ADD_UPDATE_STATUS.EDIT)
            : capitalizeFirstLetter(
                SetupUserConstants.ADD_UPDATE_STATUS.ADD
              )}{" "}
          License Information
        </Typography>
        <Button
          className={style.crossBtn}
          onClick={handleClose}
          data-testid="add-new-rule-modal-close-button"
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
        className={style.formFields}
        data-testid="form"
      >
        <Box className={style.formGroup}>
          <Grid container spacing={"20px"}>
            <Grid item xs={12} md={6}>
              <InputLabel className={style.inputLabel} htmlFor="licenseNumber">
                License Number*
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="licenseNumber"
                placeholder={LicenseFormConstants.PLACEHOLDER.LICENSE_NUMBER}
                name="licenseNumber"
                type="text"
                className={style.textInput}
                value={formValues.licenseNumber.value}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  props.getDoctorLicenseNumber === "" && handleChange(e);
                }}
                disabled={props.getDoctorLicenseNumber !== "" ? true : false}
                data-testid="licenseNumber"
                error={formValues.licenseNumber.error}
                helperText={
                  formValues.licenseNumber.error &&
                  formValues.licenseNumber.errorMessage
                }
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <InputLabel className={style.inputLabel} htmlFor="licenseTypeId">
                License Type*
              </InputLabel>
              <Select
                labelId="licenseTypeId"
                id="licenseTypeId"
                name="licenseTypeId"
                value={formValues.licenseTypeId.value}
                onChange={handleSelectChange}
                className={style.selectInput}
                data-testid="licenseTypeId"
                displayEmpty
                error={formValues.licenseTypeId.error}
                size="small"
              >
                <MenuItem value={""} disabled>
                  {LicenseFormConstants.PLACEHOLDER.LICENSE_TYPE_ID}
                </MenuItem>
                {getDoctorLicenseType?.map((item: CommonDropdownDTO) => (
                  <MenuItem key={item.Id} value={item.Id}>
                    {item.Description}
                  </MenuItem>
                ))}
              </Select>
              {formValues.licenseTypeId.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.licenseTypeId.errorMessage}
                </FormHelperText>
              )}
            </Grid>
            <Grid item xs={12} md={6}>
              <InputLabel className={style.inputLabel} htmlFor="expirationDate">
                Expiration Date*
              </InputLabel>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DesktopDatePicker
                  className={`${style.textInput} ${style.datePicker}`}
                  value={formValues.expirationDate.value}
                  onChange={(newValue) =>
                    setFormValues({
                      ...formValues,
                      expirationDate: {
                        value: newValue,
                        error: false,
                        errorMessage: formValues.expirationDate.errorMessage,
                      },
                    })
                  }
                  slotProps={{
                    textField: {
                      size: "small",
                      inputProps: {
                        "data-testid": "expirationDate",
                      },
                      error: formValues.expirationDate.error,
                      helperText:
                        formValues.expirationDate.error &&
                        formValues.expirationDate.errorMessage,
                    },
                  }}
                />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12} md={6}>
              <InputLabel className={style.inputLabel} htmlFor="licenseCodeId">
                License Code*
              </InputLabel>
              <Select
                labelId="licenseCodeId"
                id="licenseCodeId"
                name="licenseCodeId"
                value={formValues.licenseCodeId.value}
                onChange={handleSelectChange}
                className={style.selectInput}
                data-testid="licenseCodeId"
                displayEmpty
                error={formValues.licenseCodeId.error}
                size="small"
              >
                <MenuItem value={""} disabled>
                  {LicenseFormConstants.PLACEHOLDER.LICENSE_CODE_ID}
                </MenuItem>
                {getDoctorLicenseCode?.map((item: CommonDropdownDTO) => (
                  <MenuItem key={item.Id} value={item.Id}>
                    {item.Description}
                  </MenuItem>
                ))}
              </Select>
              {formValues.licenseCodeId.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.licenseCodeId.errorMessage}
                </FormHelperText>
              )}
            </Grid>

            <Grid item xs={12} md={6}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="isOnlineVerified"
              >
                Is Verified Online*
              </InputLabel>
              <Select
                labelId="isOnlineVerified"
                id="isOnlineVerified"
                name="isOnlineVerified"
                value={formValues.isOnlineVerified.value}
                onChange={handleSelectChange}
                className={style.selectInput}
                data-testid="isOnlineVerified"
                displayEmpty
                error={formValues.isOnlineVerified.error}
                size="small"
              >
                <MenuItem value={""} disabled>
                  {LicenseFormConstants.PLACEHOLDER.IS_ONLINE_VERIFIED}
                </MenuItem>
                <MenuItem value={"true"}>Yes</MenuItem>
                <MenuItem value={"false"}>No</MenuItem>
              </Select>
              {formValues.isOnlineVerified.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.isOnlineVerified.errorMessage}
                </FormHelperText>
              )}
            </Grid>
          </Grid>
        </Box>
        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.addBtn}`}
          size="small"
          data-testid="submit-button"
        >
          Save
        </Button>
      </Box>
    </Box>
  );
};
export default AddLicenseModal;
