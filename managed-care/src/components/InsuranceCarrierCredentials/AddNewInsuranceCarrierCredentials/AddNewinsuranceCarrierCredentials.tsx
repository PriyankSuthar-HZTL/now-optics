import {
  Autocomplete,
  Button,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
  Typography,
} from "@mui/material";
import { Box } from "@mui/system";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import style from "./AddNewInsuranceCarrierCredentials.module.scss";
import { useEffect, useState } from "react";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import {
  AddNewInsuranceCarrierFormDTO,
  addNewInsurancePayload,
} from "@/types/insuranceCarrierCredentials.types";
import {
  AddNewInsuranceConstants,
  PASSWORD_MAX_LENGTH,
  USERNAME_MAX_LENGTH,
} from "@/constants/insuranceCarrierCredentials.constant";
import {
  AddNewInsuranceCarrier,
  GetInsuranceCarrierDataById,
  GetInsuranceCarriersDropdown,
  GetStoreDropdownByInsuranceCarrier,
  UpdateInsuranceCarrier,
} from "@/service/insuranceCarrierCredentials.service";
import { SelectOption } from "@/types/common.types";
import { useDebounce } from "@/hooks/useDebounce";
import { GetAllMasterLookUpByLookupType } from "@/service/masterSetup.service";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddNewInsuranceCarrierCredentials = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isInsuranceCarrierEditMode: boolean;
  editInsuranceCarrierId: number;
  getInsuranceCarrierData: () => void;
}) => {
  const { showSnackBar } = useSnackBar();
  const {
    setModalOpen,
    getInsuranceCarrierData,
    isInsuranceCarrierEditMode,
    editInsuranceCarrierId,
  } = props;
  const handleClose = () => setModalOpen(false);
  const [addButtonDisabled, setAddButtonDisabled] = useState<boolean>(false);
  const [insuranceCarrierSelectOptions, setInsuranceCarrierSelectOptions] =
    useState<SelectOption[]>([]);
  const [insuranceCarrierTypeOptions, setInsuranceCarrierTypeOptions] =
    useState<SelectOption[]>([]);
  const [storeSelectOptions, setStoreSelectOptions] = useState<SelectOption[]>(
    []
  );
  const [edit, setEdit] = useState<boolean>(false);
  const [typeCode, setTypeCode] = useState<string>("");
  const [storeInputValue, setStoreInputValue] = useState("");
  const storeInputValueDebounced = useDebounce(storeInputValue, 500);
  const [isStoreSelectLoading, setIsStoreSelectLoading] = useState(false);
  const [formValues, setFormValues] = useState<AddNewInsuranceCarrierFormDTO>({
    examUserName: {
      value: "",
      error: false,
      errorMessage: AddNewInsuranceConstants.ERROR.EXAM_USERNAME,
    },
    examPassword: {
      value: "",
      error: false,
      errorMessage: AddNewInsuranceConstants.ERROR.EXAM_PASSWORD,
    },
    materialUserName: {
      value: "",
      error: false,
      errorMessage: AddNewInsuranceConstants.ERROR.MATERIAL_USERNAME,
    },
    materialPassword: {
      value: "",
      error: false,
      errorMessage: AddNewInsuranceConstants.ERROR.MATERIAL_PASSWORD,
    },
    storeId: {
      value: null,
      error: false,
      errorMessage: AddNewInsuranceConstants.ERROR.STOREID,
    },
    carrier: {
      value: null,
      error: false,
      errorMessage: AddNewInsuranceConstants.ERROR.CARRIER,
    },
    type: {
      value: null,
      error: false,
      errorMessage: AddNewInsuranceConstants.ERROR.TYPE,
    },
    isCopyExamToMaterial: {
      value: false,
      error: false,
      errorMessage: "",
    },
  });

  const getInsuranceCarrierDateById = async (id: number) => {
    GetInsuranceCarrierDataById(id)
      .then((res) => {
        const data = res?.data?.Result;
        setFormValues({
          ...formValues,
          examUserName: {
            ...formValues.examUserName,
            value: data?.ExamUsername,
          },
          examPassword: {
            ...formValues.examPassword,
            value: data?.ExamPassword,
          },
          materialUserName: {
            ...formValues.materialUserName,
            value: data?.MaterialUsername,
          },
          materialPassword: {
            ...formValues.materialPassword,
            value: data?.MaterialPassword,
          },
          storeId: {
            ...formValues.storeId,
            value: data?.Store.Id,
          },
          carrier: {
            ...formValues.carrier,
            value: data?.InsuranceCarrier.Id,
          },
          type: {
            ...formValues.type,
            value: data?.CredentialType.Id,
          },
        });

        setStoreSelectOptions([data?.Store] as SelectOption[]);
        setEdit(true);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getStoreSelectOprions = async (inputString: string) => {
    setIsStoreSelectLoading(true);
    if (!formValues?.carrier?.value) {
      setIsStoreSelectLoading(false);
      setFormValues({
        ...formValues,
        storeId: {
          ...formValues.storeId,
          error: true,
          errorMessage: AddNewInsuranceConstants.ERROR.CARRIER,
        },
      });
      return;
    }
    GetStoreDropdownByInsuranceCarrier(formValues?.carrier?.value, inputString)
      .then((res) => {
        const data = res?.data?.Result;
        setStoreSelectOptions([
          ...data,
          ...storeSelectOptions.filter((item: SelectOption) => {
            return formValues?.storeId?.value === item.Id;
          }),
        ]);
        setIsStoreSelectLoading(false);
      })
      .catch((err) => {
        setIsStoreSelectLoading(false);
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleStoreInputChange = (inputValue: string) => {
    setStoreInputValue(inputValue);
  };

  const handleSelectChange = (e: SelectChangeEvent) => {
    const { name, value } = e.target;
    let updatedFormValues = { ...formValues };
    if (name === "carrier") {
      updatedFormValues.storeId.value = null;
      setStoreSelectOptions([]);
      setStoreInputValue("");
    }
    if (name == "type") {
      const selectedCode = insuranceCarrierTypeOptions.find(
        (type) => type.Id === parseInt(value)
      )!.Code;
      setTypeCode(selectedCode);
    }
    updatedFormValues = {
      ...updatedFormValues,
      [name]: {
        ...updatedFormValues[name as keyof typeof updatedFormValues],
        value,
        error: false,
      },
    };
    setFormValues(updatedFormValues);
  };

  const handleTextFieldChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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

  const handleAutocompleteChange = (value: number, name: string) => {
    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value,
        error: false,
      },
    });
  };

  const getInsuranceCarrierSelectOptions = async () => {
    GetInsuranceCarriersDropdown()
      .then((res) => {
        const data = res?.data?.Result;
        setInsuranceCarrierSelectOptions(data);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getInsuranceCredentialType = async () => {
    GetAllMasterLookUpByLookupType("InsuranceCarrierCredentialType")
      .then((res) => {
        const data = res?.data?.Result;
        setInsuranceCarrierTypeOptions(data);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const validateForm = () => {
    let isValid = true;
    const updatedFormValues = { ...formValues };
    Object.keys(updatedFormValues).forEach((key) => {
      if (
        typeCode === AddNewInsuranceConstants.TYPECODE.EXAM_ONLY &&
        (key === "materialUserName" || key === "materialPassword")
      ) {
        return;
      } else if (
        typeCode === AddNewInsuranceConstants.TYPECODE.MATERIAL_ONLY &&
        (key === "examUserName" || key === "examPassword")
      ) {
        return;
      } else {
        if (
          updatedFormValues[key as keyof typeof updatedFormValues].value ===
            "" ||
          updatedFormValues[key as keyof typeof updatedFormValues].value ===
            null
        ) {
          updatedFormValues[key as keyof typeof updatedFormValues].error = true;
          isValid = false;
        }
      }
    });
    if (typeCode === AddNewInsuranceConstants.TYPECODE.EXAM_ONLY) {
      updatedFormValues.materialUserName.value = "";
      updatedFormValues.materialPassword.value = "";
    }
    if (typeCode === AddNewInsuranceConstants.TYPECODE.MATERIAL_ONLY) {
      updatedFormValues.examUserName.value = "";
      updatedFormValues.examPassword.value = "";
    }
    if (
      updatedFormValues.examUserName.value &&
      updatedFormValues.examUserName.value.length > USERNAME_MAX_LENGTH
    ) {
      updatedFormValues.examUserName.error = true;
      updatedFormValues.examUserName.errorMessage =
        AddNewInsuranceConstants.ERROR.USERNAME_MAX_LENGTH;
      isValid = false;
    }
    if (
      updatedFormValues.examPassword.value &&
      updatedFormValues.examPassword.value.length > PASSWORD_MAX_LENGTH
    ) {
      updatedFormValues.examPassword.error = true;
      updatedFormValues.examPassword.errorMessage =
        AddNewInsuranceConstants.ERROR.PASSWORD_MAX_LENGTH;
      isValid = false;
    }
    if (
      updatedFormValues.materialUserName.value &&
      updatedFormValues.materialUserName.value.length > USERNAME_MAX_LENGTH
    ) {
      updatedFormValues.materialUserName.error = true;
      updatedFormValues.materialUserName.errorMessage =
        AddNewInsuranceConstants.ERROR.USERNAME_MAX_LENGTH;
      isValid = false;
    }
    if (
      updatedFormValues.materialPassword.value &&
      updatedFormValues.materialPassword.value.length > PASSWORD_MAX_LENGTH
    ) {
      updatedFormValues.materialPassword.error = true;
      updatedFormValues.materialPassword.errorMessage =
        AddNewInsuranceConstants.ERROR.PASSWORD_MAX_LENGTH;
      isValid = false;
    }
    setFormValues(updatedFormValues);
    return isValid;
  };

  const addNewInsuranceCarrier = async (data: addNewInsurancePayload) => {
    AddNewInsuranceCarrier(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getInsuranceCarrierData();
        setAddButtonDisabled(false);
        handleClose();
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setAddButtonDisabled(false);
      });
  };

  const updateInsuranceCarrier = async (data: addNewInsurancePayload) => {
    UpdateInsuranceCarrier(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getInsuranceCarrierData();
        setAddButtonDisabled(false);
        handleClose();
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setAddButtonDisabled(false);
      });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isFormValid = validateForm();
    if (isFormValid) {
      setAddButtonDisabled(true);
      let payload: addNewInsurancePayload = {
        examusername:
          formValues.examUserName.value != ""
            ? formValues.examUserName.value!
            : null,
        exampassword:
          formValues.examPassword.value != ""
            ? formValues.examPassword.value!
            : null,
        materialusername:
          formValues.materialUserName.value != ""
            ? formValues.materialUserName.value!
            : null,
        materialpassword:
          formValues.materialPassword.value != ""
            ? formValues.materialPassword.value!
            : null,
        storeId: formValues.storeId.value!,
        insuranceCarrierId: formValues.carrier.value!,
      };
      if (isInsuranceCarrierEditMode && editInsuranceCarrierId) {
        updateInsuranceCarrier({ ...payload, id: editInsuranceCarrierId });
      } else {
        addNewInsuranceCarrier(payload);
      }
    }
  };

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;
    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value: checked,
        error: false,
      },
    });
    if (checked) {
      setFormValues((prevFormValues) => ({
        ...prevFormValues,
        materialUserName: {
          ...prevFormValues.materialUserName,
          value: prevFormValues.examUserName.value,
        },
        materialPassword: {
          ...prevFormValues.materialPassword,
          value: prevFormValues.examPassword.value,
        },
      }));
    } else {
      setFormValues((prevFormValues) => ({
        ...prevFormValues,
        materialUserName: {
          ...prevFormValues.materialUserName,
          value: "",
        },
        materialPassword: {
          ...prevFormValues.materialPassword,
          value: "",
        },
      }));
    }
  };

  useEffect(() => {
    if (storeInputValueDebounced.length > 2) {
      getStoreSelectOprions(storeInputValueDebounced);
    }
  }, [storeInputValueDebounced]);

  useEffect(() => {
    getInsuranceCarrierSelectOptions();
    getInsuranceCredentialType();
    if (isInsuranceCarrierEditMode) {
      getInsuranceCarrierDateById(editInsuranceCarrierId);
    }
  }, []);
  useEffect(() => {
    if (formValues.type.value && insuranceCarrierTypeOptions.length > 0) {
      const codeType = insuranceCarrierTypeOptions.find(
        (type) => type.Id === parseInt(formValues.type.value)
      )!.Code;
      setTypeCode(codeType);
    }
  }, [formValues.type.value]);
  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h2">
          {isInsuranceCarrierEditMode
            ? "Edit Store Credentials"
            : "Add Store Credentials"}
        </Typography>
        <Button onClick={handleClose}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Box className={style.formGroup}>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCredentialSelect"
              >
                Carrier *
              </InputLabel>
              <Select
                name="carrier"
                value={formValues.carrier.value?.toString() || ""}
                onChange={handleSelectChange}
                className={style.selectInput}
                displayEmpty
                error={formValues.carrier.error}
                inputProps={{
                  id: "addNewCredentialSelect",
                }}
              >
                <MenuItem
                  value={""}
                  disabled
                  classes={{ root: style.menuItem }}
                >
                  {AddNewInsuranceConstants.PLACEHOLDER.CARRIER}
                </MenuItem>
                {insuranceCarrierSelectOptions?.map((option: SelectOption) => {
                  return (
                    <MenuItem
                      value={option.Id}
                      key={option.Id}
                      classes={{ root: style.menuItem }}
                    >
                      {option.Description}
                    </MenuItem>
                  );
                })}
              </Select>
              {formValues.carrier.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.carrier.errorMessage}
                </FormHelperText>
              )}
            </div>
          </div>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCredentialStoreId"
              >
                Store ID *
              </InputLabel>
              <Autocomplete
                disabled={formValues?.carrier?.value ? false : true}
                filterSelectedOptions
                className={style.multipleSelectInput}
                id="addNewCredentialStoreId"
                options={storeSelectOptions.map((option: SelectOption) => {
                  return option.Id;
                })}
                getOptionLabel={(option) => {
                  return `${
                    storeSelectOptions?.find((store) => {
                      return store.Id === option;
                    })?.Code
                  } - ${
                    storeSelectOptions.find((store) => {
                      return store.Id === option;
                    })?.Description
                  }`;
                }}
                value={formValues.storeId?.value}
                onChange={(event, value) => {
                  handleAutocompleteChange(value!, "storeId");
                }}
                loading={isStoreSelectLoading}
                inputValue={storeInputValue}
                onInputChange={(event, value) => {
                  handleStoreInputChange(value);
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder={AddNewInsuranceConstants.PLACEHOLDER.STOREID}
                    error={formValues.storeId.error}
                  />
                )}
              />
              {formValues.storeId.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.storeId.errorMessage}
                </FormHelperText>
              )}
            </div>
          </div>

          <div className={style.formRowContainer} style={{ gap: "10px" }}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCredentialType"
              >
                Type *
              </InputLabel>
              <Select
                name="type"
                value={formValues.type.value?.toString() || ""}
                onChange={handleSelectChange}
                className={style.selectInput}
                displayEmpty
                error={formValues.type.error}
                inputProps={{
                  id: "addNewCredentialType",
                }}
              >
                <MenuItem
                  value={""}
                  disabled
                  classes={{ root: style.menuItem }}
                >
                  {AddNewInsuranceConstants.PLACEHOLDER.TYPE}
                </MenuItem>
                {insuranceCarrierTypeOptions?.map((option: SelectOption) => {
                  return (
                    <MenuItem
                      value={option.Id}
                      key={option.Id}
                      classes={{ root: style.menuItem }}
                    >
                      {option.Description}
                    </MenuItem>
                  );
                })}
              </Select>
              {formValues.type.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.type.errorMessage}
                </FormHelperText>
              )}
            </div>
            {typeCode ==
              AddNewInsuranceConstants.TYPECODE.EXAM_AND_MATERIAL && (
              <div
                className={style.formFieldContainer}
                style={{ display: "flex" }}
              >
                <FormControlLabel
                  className={style.checkBoxLabel}
                  control={
                    <Checkbox
                      name="isCopyExamToMaterial"
                      checked={formValues.isCopyExamToMaterial.value}
                      value={formValues.isCopyExamToMaterial.value}
                      onChange={handleCheckboxChange}
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Same as Exam
                    </span>
                  }
                />
              </div>
            )}
          </div>
          <div className={style.formRowContainer} style={{ gap: "10px" }}>
            {(typeCode == AddNewInsuranceConstants.TYPECODE.EXAM_ONLY ||
              typeCode ==
                AddNewInsuranceConstants.TYPECODE.EXAM_AND_MATERIAL) && (
              <div className={style.formFieldContainer}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="addNewCredentialExamUsername"
                >
                  Exam Username *
                </InputLabel>
                <TextField
                  className={style.textField}
                  id="addNewCredentialExamUsername"
                  required
                  name="examUserName"
                  type="text"
                  value={formValues.examUserName.value}
                  onChange={handleTextFieldChange}
                  placeholder={
                    AddNewInsuranceConstants.PLACEHOLDER.EXAM_USERNAME
                  }
                  error={formValues.examUserName.error}
                  inputProps={{
                    maxLength: USERNAME_MAX_LENGTH,
                  }}
                  helperText={
                    formValues.examUserName.error &&
                    formValues.examUserName.errorMessage
                  }
                />
              </div>
            )}
            {(typeCode == AddNewInsuranceConstants.TYPECODE.MATERIAL_ONLY ||
              typeCode ==
                AddNewInsuranceConstants.TYPECODE.EXAM_AND_MATERIAL) && (
              <div className={style.formFieldContainer}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="addNewCredentialMaterialUsername"
                >
                  Material Username *
                </InputLabel>
                <TextField
                  className={style.textField}
                  id="addNewCredentialMaterialUsername"
                  required
                  name="materialUserName"
                  type="text"
                  value={formValues.materialUserName.value}
                  onChange={handleTextFieldChange}
                  placeholder={
                    AddNewInsuranceConstants.PLACEHOLDER.MATERIAL_USERNAME
                  }
                  error={formValues.materialUserName.error}
                  inputProps={{
                    maxLength: USERNAME_MAX_LENGTH,
                  }}
                  helperText={
                    formValues.materialUserName.error &&
                    formValues.materialUserName.errorMessage
                  }
                />
              </div>
            )}
          </div>
          <div className={style.formRowContainer} style={{ gap: "10px" }}>
            {(typeCode == AddNewInsuranceConstants.TYPECODE.EXAM_ONLY ||
              typeCode ==
                AddNewInsuranceConstants.TYPECODE.EXAM_AND_MATERIAL) && (
              <div className={style.formFieldContainer}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="addNewCredentialExamPassword"
                >
                  Exam Password *
                </InputLabel>
                <TextField
                  className={style.textField}
                  id="addNewCredentialExamPassword"
                  required
                  name="examPassword"
                  type="text"
                  value={formValues.examPassword.value}
                  onChange={handleTextFieldChange}
                  placeholder={
                    AddNewInsuranceConstants.PLACEHOLDER.EXAM_PASSWORD
                  }
                  error={formValues.examPassword.error}
                  inputProps={{
                    maxLength: PASSWORD_MAX_LENGTH,
                  }}
                  helperText={
                    formValues.examPassword.error &&
                    formValues.examPassword.errorMessage
                  }
                />
              </div>
            )}
            {(typeCode == AddNewInsuranceConstants.TYPECODE.MATERIAL_ONLY ||
              typeCode ==
                AddNewInsuranceConstants.TYPECODE.EXAM_AND_MATERIAL) && (
              <div className={style.formFieldContainer}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="addNewCredentialMaterialPassword"
                >
                  Material Password *
                </InputLabel>
                <TextField
                  className={style.textField}
                  id="addNewCredentialMaterialPassword"
                  required
                  name="materialPassword"
                  type="text"
                  value={formValues.materialPassword.value}
                  onChange={handleTextFieldChange}
                  placeholder={
                    AddNewInsuranceConstants.PLACEHOLDER.MATERIAL_PASSWORD
                  }
                  error={formValues.materialPassword.error}
                  inputProps={{
                    maxLength: PASSWORD_MAX_LENGTH,
                  }}
                  helperText={
                    formValues.materialPassword.error &&
                    formValues.materialPassword.errorMessage
                  }
                />
              </div>
            )}
          </div>
        </Box>
        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.addBtn}`}
          disabled={addButtonDisabled}
        >
          {isInsuranceCarrierEditMode ? "Update" : "Add"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddNewInsuranceCarrierCredentials;
