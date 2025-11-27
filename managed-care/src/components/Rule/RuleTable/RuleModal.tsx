import React, { useEffect, useState } from "react";
import style from "./RuleTable.module.scss";
import {
  Autocomplete,
  Box,
  Button,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
  Typography,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import { RuleFormDTO, RulePayload } from "../../../types/rule.types";
import {
  EIN_MAX_LENGTH,
  NPI_NUMBER_MAX_VALUE,
  RuleConstants,
} from "../../../constants/rule.constants";
import dayjs from "dayjs";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { GetInsuranceCarriersDropdownData } from "../../../service/insuranceCarrier.service";
import { SelectOption } from "../../../types/common.types";
import {
  DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
  npiNumberRegex,
} from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import { GetStoreDropdown } from "../../../../../host/src/service/common.service";
import { useDebounce } from "../../../hooks/useDebounce";
import { GetAllMasterLookUpByLookupType } from "../../../service/masterSetup.service";
import { GetRuleTypesDropdownData } from "../../../service/ruleType.service";
import {
  AddRule,
  GetRuleById,
  UpdateRule,
} from "../../../service/rule.service";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const RuleModal = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  editMode?: boolean;
  editRuleId?: number;
  getRulesData: () => void;
}) => {
  const { showSnackBar } = useSnackBar();
  const handleClose = () => props.setModalOpen(false);
  const { editMode, editRuleId, getRulesData } = props;
  const [formValues, setFormValues] = React.useState<RuleFormDTO>({
    storeId: {
      value: null,
      error: false,
      errorMessage: RuleConstants.ERROR.STORE,
    },
    insuranceCarrierId: {
      value: null,
      error: false,
      errorMessage: RuleConstants.ERROR.INSURANCE_CARRIER,
    },
    claimTypeId: {
      value: null,
      error: false,
      errorMessage: RuleConstants.ERROR.CLAIM_TYPE,
    },
    ruleTypeId: {
      value: null,
      error: false,
      errorMessage: RuleConstants.ERROR.RULE_TYPE,
    },
    fromDate: {
      value: null,
      error: false,
      errorMessage: RuleConstants.ERROR.FROM_DATE,
    },
    toDate: {
      value: null,
      error: false,
      errorMessage: RuleConstants.ERROR.TO_DATE,
    },
    ein: {
      value: "",
      error: false,
      errorMessage: RuleConstants.ERROR.EIN,
    },
    npiNumber: {
      value: "",
      error: false,
      errorMessage: RuleConstants.ERROR.NPI_NUMBER,
    },
  });
  const [insuranceCarrierSelectOptions, setInsuranceCarrierSelectOptions] =
    useState<SelectOption[]>([]);

  const [storeSelectOptions, setStoreSelectOptions] = useState<SelectOption[]>(
    []
  );
  const [storeInputValue, setStoreInputValue] = useState("");
  const storeInputValueDebounced = useDebounce(storeInputValue, 500);
  const [isStoreSelectLoading, setIsStoreSelectLoading] = useState(false);
  const [claimTypeSelectOptions, setClaimTypeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [ruleTypeSelectOptions, setRuleTypeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [addButtonDisabled, setAddButtonDisabled] = useState(false);

  const getRuleData = async () => {
    GetRuleById(editRuleId!)
      .then((res) => {
        const data = res?.data?.Result;
        setFormValues({
          storeId: {
            value: data?.Store.Id,
            error: false,
            errorMessage: RuleConstants.ERROR.STORE,
          },
          insuranceCarrierId: {
            value: data?.InsuranceCarrier.Id,
            error: false,
            errorMessage: RuleConstants.ERROR.INSURANCE_CARRIER,
          },
          claimTypeId: {
            value: data?.ClaimType.Id,
            error: false,
            errorMessage: RuleConstants.ERROR.CLAIM_TYPE,
          },
          ruleTypeId: {
            value: data?.BillingStoreInsuranceCarrierRuleType.Id,
            error: false,
            errorMessage: RuleConstants.ERROR.RULE_TYPE,
          },
          fromDate: {
            value: data?.FromDate ? dayjs(data?.FromDate) : null,
            error: false,
            errorMessage: RuleConstants.ERROR.FROM_DATE,
          },
          toDate: {
            value: data?.ToDate ? dayjs(data?.ToDate) : null,
            error: false,
            errorMessage: RuleConstants.ERROR.TO_DATE,
          },
          ein: {
            value: data?.Ein,
            error: false,
            errorMessage: RuleConstants.ERROR.EIN,
          },
          npiNumber: {
            value: data?.Npinumber,
            error: false,
            errorMessage: RuleConstants.ERROR.NPI_NUMBER,
          },
        });
        setStoreSelectOptions([data?.Store] as SelectOption[]);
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
    GetStoreDropdown(inputString)
      .then((res) => {
        const data = res?.data?.Result;
        setStoreSelectOptions([...data]);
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

  const getInsuranceCarrierSelectOprions = async () => {
    GetInsuranceCarriersDropdownData()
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

  const getClaimTypeSelectOptions = async () => {
    GetAllMasterLookUpByLookupType("ClaimType")
      .then((res) => {
        const data = res?.data?.Result;
        setClaimTypeSelectOptions(data);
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

  const getRuleTypeSelectOprions = async () => {
    GetRuleTypesDropdownData()
      .then((res) => {
        const data = res?.data?.Result;
        setRuleTypeSelectOptions(data);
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

  const addNewRule = async (data: RulePayload) => {
    AddRule(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getRulesData();
        handleClose();
        setAddButtonDisabled(false);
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

  const updateRule = async (data: RulePayload) => {
    UpdateRule(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getRulesData();
        handleClose();
        setAddButtonDisabled(false);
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

  const handleStoreInputChange = (inputValue: string) => {
    setStoreInputValue(inputValue);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name == "npiNumber" && parseInt(value) > NPI_NUMBER_MAX_VALUE) {
      return;
    }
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

  const validateForm = () => {
    let isValid = true;
    const newFormValues = { ...formValues };
    Object.keys(newFormValues).forEach((key) => {
      if (key != "toDate") {
        if (
          !newFormValues[key as keyof typeof newFormValues].value ||
          newFormValues[key as keyof typeof newFormValues].value === ""
        ) {
          newFormValues[key as keyof typeof newFormValues].error = true;
          isValid = false;
        }
      }
    });

    if (newFormValues.fromDate.value && newFormValues.toDate.value) {
      if (
        dayjs(newFormValues.fromDate.value)?.isAfter(newFormValues.toDate.value)
      ) {
        newFormValues.toDate.error = true;
        newFormValues.toDate.errorMessage =
          RuleConstants.ERROR.TO_DATE_GREATER_THAN_FROM_DATE;
        isValid = false;
      }
    }

    if (
      newFormValues.ein.value &&
      newFormValues.ein.value.length > EIN_MAX_LENGTH
    ) {
      newFormValues.ein.error = true;
      newFormValues.ein.errorMessage = RuleConstants.ERROR.EIN_LENGTH;
      isValid = false;
    }

    if (newFormValues.npiNumber.value) {
      if (npiNumberRegex.test(newFormValues.npiNumber.value)) {
        isValid = isValid && true;
      } else {
        newFormValues.npiNumber.error = true;
        newFormValues.npiNumber.errorMessage =
          RuleConstants.ERROR.NPI_NUMBER_LENGTH;
        isValid = false;
      }
    }
    setFormValues(newFormValues);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validateForm()) {
      const payload = {
        storeId: formValues.storeId.value!,
        insuranceCarrierId: formValues.insuranceCarrierId.value!,
        claimTypeId: formValues.claimTypeId.value!,
        billingStoreInsuranceCarrierRuleTypeId: formValues.ruleTypeId.value!,
        fromDate: formValues.fromDate.value
          ? dayjs(formValues.fromDate.value).format(DATE_FORMAT)
          : null,
        toDate: formValues.toDate.value
          ? dayjs(formValues.toDate.value).format(DATE_FORMAT)
          : null,
        ein: formValues.ein.value,
        npiNumber: formValues.npiNumber.value,
      };

      if (editMode) {
        updateRule({ ...payload, id: editRuleId! });
      } else {
        addNewRule(payload);
      }
    }
  };

  useEffect(() => {
    getInsuranceCarrierSelectOprions();
    getClaimTypeSelectOptions();
    getRuleTypeSelectOprions();
    if (editMode) {
      getRuleData();
    }
  }, []);

  useEffect(() => {
    if (storeInputValueDebounced.length > 2) {
      getStoreSelectOprions(storeInputValueDebounced);
    }
  }, [storeInputValueDebounced]);

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h2">
          {editMode ? "Edit Rule" : "Add New Rule"}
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
      <Box className={style.claimPaymentsAddCheckOrPaymentInfoContainer}>
        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          className={style.formFields}
          data-testid="form"
        >
          <Box className={style.formGroup}>
            <Box>
              <Grid container>
                <Grid item xs={12} className={style.formRow}>
                  <InputLabel className={style.inputLabel} htmlFor="store">
                    Store *
                  </InputLabel>

                  <Autocomplete
                    className={style.multipleSelectInput}
                    id="store"
                    options={storeSelectOptions.map((option: SelectOption) => {
                      return option.Id;
                    })}
                    getOptionLabel={(option) => {
                      return `${
                        storeSelectOptions?.find((store) => {
                          return store.Id === option;
                        })?.Code
                      }`;
                    }}
                    data-testid="store-select"
                    value={formValues.storeId?.value}
                    renderOption={(props, option, { selected }) => (
                      <li
                        {...props}
                        className={style.menuItem}
                        style={{ padding: "15px" }}
                      >
                        {`${
                          storeSelectOptions.find((store) => {
                            return store.Id === option;
                          })?.Code
                        }`}
                      </li>
                    )}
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
                        placeholder={RuleConstants.PLACEHOLDER.STORE}
                        error={formValues.storeId.error}
                      />
                    )}
                  />
                  {formValues.storeId.error && (
                    <FormHelperText className={style.errorHelperText}>
                      {formValues.storeId.errorMessage}
                    </FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12} className={style.formRow}>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="insuranceCarrier"
                  >
                    Insurance Carrier *
                  </InputLabel>
                  <Select
                    labelId="insuranceCarrier"
                    id="insuranceCarrier"
                    name="insuranceCarrierId"
                    value={
                      formValues.insuranceCarrierId?.value?.toString() || ""
                    }
                    onChange={handleSelectChange}
                    className={style.selectInput}
                    data-testid="insuranceCarrier"
                    error={formValues.insuranceCarrierId.error}
                    displayEmpty
                  >
                    <MenuItem value={""} disabled>
                      {RuleConstants.PLACEHOLDER.INSURANCE_CARRIER}
                    </MenuItem>
                    {insuranceCarrierSelectOptions.map((option) => (
                      <MenuItem
                        key={option.Id}
                        value={option.Id}
                        className={style.menuItem}
                      >
                        {option.Description}
                      </MenuItem>
                    ))}
                  </Select>
                  {formValues.insuranceCarrierId.error && (
                    <FormHelperText className={style.errorHelperText}>
                      {formValues.insuranceCarrierId.errorMessage}
                    </FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12} className={style.formRow}>
                  <InputLabel className={style.inputLabel} htmlFor="claimType">
                    Claim Type *
                  </InputLabel>
                  <Select
                    labelId="claimType"
                    id="claimType"
                    name="claimTypeId"
                    value={formValues.claimTypeId?.value?.toString() || ""}
                    onChange={handleSelectChange}
                    className={style.selectInput}
                    data-testid="claimType"
                    error={formValues.claimTypeId.error}
                    displayEmpty
                  >
                    <MenuItem value={""} disabled>
                      {RuleConstants.PLACEHOLDER.CLAIM_TYPE}
                    </MenuItem>
                    {claimTypeSelectOptions.map((option) => (
                      <MenuItem
                        key={option.Id}
                        value={option.Id}
                        className={style.menuItem}
                      >
                        {option.Description}
                      </MenuItem>
                    ))}
                  </Select>
                  {formValues.claimTypeId.error && (
                    <FormHelperText className={style.errorHelperText}>
                      {formValues.claimTypeId.errorMessage}
                    </FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12} className={style.formRow}>
                  <InputLabel className={style.inputLabel} htmlFor="ruleType">
                    Rule Type *
                  </InputLabel>
                  <Select
                    labelId="ruleType"
                    id="ruleType"
                    name="ruleTypeId"
                    value={formValues.ruleTypeId?.value?.toString() || ""}
                    onChange={handleSelectChange}
                    className={style.selectInput}
                    data-testid="ruleType"
                    error={formValues.ruleTypeId.error}
                    displayEmpty
                  >
                    <MenuItem value={""} disabled>
                      {RuleConstants.PLACEHOLDER.RULE_TYPE}
                    </MenuItem>
                    {ruleTypeSelectOptions.map((option) => (
                      <MenuItem
                        key={option.Id}
                        value={option.Id}
                        className={style.menuItem}
                      >
                        {option.Description}
                      </MenuItem>
                    ))}
                  </Select>
                  {formValues.ruleTypeId.error && (
                    <FormHelperText className={style.errorHelperText}>
                      {formValues.ruleTypeId.errorMessage}
                    </FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12} className={style.formRow}>
                  <InputLabel className={style.inputLabel} htmlFor="fromDate">
                    From Date*
                  </InputLabel>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DesktopDatePicker
                      className={`${style.textInput} ${style.datePicker}`}
                      value={formValues.fromDate.value}
                      maxDate={
                        formValues.toDate.value
                          ? dayjs(formValues.toDate.value)
                          : undefined
                      }
                      onChange={(newValue) =>
                        setFormValues({
                          ...formValues,
                          fromDate: {
                            value: newValue ? newValue : null,
                            error: false,
                            errorMessage: formValues.fromDate.errorMessage,
                          },
                        })
                      }
                      slotProps={{
                        textField: {
                          inputProps: {
                            "data-testid": "add-new-rule-from-date-input",
                          },
                          error: formValues.fromDate.error,
                          helperText:
                            formValues.fromDate.error &&
                            formValues.fromDate.errorMessage,
                        },
                      }}
                    />
                  </LocalizationProvider>
                </Grid>
                <Grid item xs={12} className={style.formRow}>
                  <InputLabel className={style.inputLabel} htmlFor="toDate">
                    To Date
                  </InputLabel>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DesktopDatePicker
                      className={`${style.textInput} ${style.datePicker}`}
                      value={formValues.toDate.value}
                      minDate={
                        formValues.fromDate.value
                          ? dayjs(formValues.fromDate.value)
                          : dayjs()
                      }
                      onChange={(newValue) =>
                        setFormValues({
                          ...formValues,
                          toDate: {
                            value: newValue ? newValue : null,
                            error: false,
                            errorMessage: formValues.toDate.errorMessage,
                          },
                        })
                      }
                      slotProps={{
                        textField: {
                          inputProps: {
                            "data-testid": "add-new-rule-to-date-input",
                          },
                          error: formValues.toDate.error,
                          helperText:
                            formValues.toDate.error &&
                            formValues.toDate.errorMessage,
                        },
                      }}
                    />
                  </LocalizationProvider>
                </Grid>
                <Grid item xs={12} className={style.formRow}>
                  <InputLabel className={style.inputLabel} htmlFor="ein">
                    EIN *
                  </InputLabel>
                  <TextField
                    margin="normal"
                    required
                    fullWidth
                    id="ein"
                    placeholder={RuleConstants.PLACEHOLDER.EIN}
                    name="ein"
                    type="text"
                    className={style.textInput}
                    value={formValues.ein.value}
                    onChange={handleChange}
                    data-testid="ein"
                    error={formValues.ein.error}
                    helperText={
                      formValues.ein.error && formValues.ein.errorMessage
                    }
                    inputProps={{
                      maxLength: EIN_MAX_LENGTH,
                    }}
                  />
                </Grid>
                <Grid item xs={12} className={style.formRow}>
                  <InputLabel className={style.inputLabel} htmlFor="npiNumber">
                    NPI *
                  </InputLabel>
                  <TextField
                    margin="normal"
                    required
                    type="text"
                    fullWidth
                    id="npiNumber"
                    placeholder={RuleConstants.PLACEHOLDER.NPI_NUMBER}
                    name="npiNumber"
                    inputProps={{
                      maxLength: 15,
                      pattern: "[0-9]*",
                    }}
                    onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                      e.target.value = e.target.value.replace(/\D/g, "");
                    }}
                    className={style.textInput}
                    value={formValues.npiNumber.value}
                    onChange={handleChange}
                    data-testid="npiNumber"
                    error={formValues.npiNumber.error}
                    helperText={
                      formValues.npiNumber.error &&
                      formValues.npiNumber.errorMessage
                    }
                  />
                </Grid>
              </Grid>
            </Box>
          </Box>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            className={`rightAlignedActionBtn ${style.addBtn}`}
            disabled={addButtonDisabled}
            data-testid="add-new-rule-modal-add-button"
          >
            {editMode ? "Update" : "Add"}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
export default RuleModal;
